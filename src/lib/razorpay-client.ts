"use client";

export interface RazorpayCheckoutOptions {
  bookingType: "trip" | "marketplace";
  bookingId: string;
  couponCode?: string;
  onSuccess: (data: any) => void;
  onError: (error: string) => void;
  onDismiss?: () => void;
}

export async function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if ((window as any).Razorpay) return true;

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function initiateRazorpayPayment(
  options: RazorpayCheckoutOptions
): Promise<void> {
  try {
    // 1. Create order on backend
    const res = await fetch("/api/razorpay/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingType: options.bookingType,
        bookingId: options.bookingId,
        couponCode: options.couponCode,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      options.onError(data.error || "Failed to initiate Razorpay order.");
      return;
    }

    const { order, user, booking } = data;

    // 2. Load script if not already loaded
    await loadRazorpayScript();

    // 3. Check if simulated or live
    if (order.isSimulated || typeof (window as any).Razorpay === "undefined") {
      // In development / demo simulated environment:
      const simulatedPaymentId = `pay_rzp_${Date.now().toString(36).toUpperCase()}`;
      const simRes = await fetch("/api/razorpay/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.id,
          razorpayPaymentId: simulatedPaymentId,
          razorpaySignature: "simulated_success_sig",
          bookingType: options.bookingType,
          bookingId: options.bookingId,
        }),
      });

      const simData = await simRes.json();
      if (!simRes.ok) {
        options.onError(simData.error || "Simulated payment verification failed.");
        return;
      }

      options.onSuccess(simData);
      return;
    }

    // 4. Real Razorpay Modal
    const rzp = new (window as any).Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency || "INR",
      name: "Travago India",
      description: booking?.description || "Travago Checkout Payment",
      image: "/favicon.ico",
      order_id: order.id,
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
        contact: user?.phone || "",
      },
      theme: {
        color: "#00AA6C",
      },
      modal: {
        ondismiss: () => {
          if (options.onDismiss) options.onDismiss();
        },
      },
      handler: async (response: any) => {
        try {
          const verifyRes = await fetch("/api/razorpay/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: response.razorpay_order_id || order.id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              bookingType: options.bookingType,
              bookingId: options.bookingId,
            }),
          });

          const verifyData = await verifyRes.json();
          if (!verifyRes.ok) {
            options.onError(verifyData.error || "Payment verification failed.");
            return;
          }

          options.onSuccess(verifyData);
        } catch (err: any) {
          options.onError(err?.message || "Failed to complete payment verification.");
        }
      },
    });

    rzp.on("payment.failed", (response: any) => {
      options.onError(
        response.error?.description || "Payment failed. Please try again."
      );
    });

    rzp.open();
  } catch (err: any) {
    console.error("Razorpay initiation error:", err);
    options.onError(err?.message || "An unexpected error occurred during payment.");
  }
}
