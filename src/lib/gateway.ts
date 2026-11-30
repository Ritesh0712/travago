import crypto from "crypto";

function getGatewaySecret(): string {
  return (
    process.env.PAYMENT_GATEWAY_SECRET?.trim() ||
    "travago-pay-dev-hmac-secret-india"
  );
}

export function generateOrderId(bookingId: string): string {
  const shortId = bookingId.replace(/[^a-zA-Z0-9]/g, "").slice(-6).toUpperCase();
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `TVO-${shortId}-${rand}`;
}

export function generateTransactionRef(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const rand = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `TVP-${datePart}-${rand}`;
}

export function signGatewayOrder(
  orderId: string,
  bookingId: string,
  amount: number
): string {
  return crypto
    .createHmac("sha256", getGatewaySecret())
    .update(`${orderId}|${bookingId}|${amount.toFixed(2)}|INR`)
    .digest("hex");
}

export function verifyGatewayOrderSignature(
  orderId: string,
  bookingId: string,
  amount: number,
  signature: string
): boolean {
  const expected = signGatewayOrder(orderId, bookingId, amount);
  const sigBuf = Buffer.from(signature, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

function luhnCheck(digits: string): boolean {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

export type PaymentMethodType = "UPI" | "Card" | "NetBanking" | "Wallet";

export interface PaymentValidationResult {
  valid: boolean;
  error?: string;
  payerDetail?: string;
}

export function validatePaymentInput(
  method: PaymentMethodType,
  payload: Record<string, unknown>
): PaymentValidationResult {
  if (method === "UPI") {
    const mode = String(payload.upiMode ?? "id");
    if (mode === "qr") {
      return { valid: true, payerDetail: "UPI QR Scan & Pay" };
    }
    const upiId = String(payload.upiId ?? "").trim().toLowerCase();
    if (!/^[a-z0-9._-]{2,}@[a-z0-9]{2,}$/i.test(upiId)) {
      return {
        valid: false,
        error: "Enter a valid UPI ID (e.g., rohan@okicici or 9876543210@ybl).",
      };
    }
    return { valid: true, payerDetail: upiId };
  }

  if (method === "Card") {
    const rawNum = String(payload.cardNumber ?? "").replace(/[\s-]/g, "");
    const expiry = String(payload.cardExpiry ?? "").trim();
    const cvv = String(payload.cardCvv ?? "").trim();
    const holder = String(payload.cardHolder ?? "").trim();

    if (!holder) {
      return { valid: false, error: "Cardholder name is required." };
    }
    if (!/^\d{13,19}$/.test(rawNum) || !luhnCheck(rawNum)) {
      return { valid: false, error: "Enter a valid 16-digit RuPay / Visa / Mastercard number." };
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) {
      return { valid: false, error: "Enter card expiry in MM/YY format." };
    }
    if (!/^\d{3,4}$/.test(cvv)) {
      return { valid: false, error: "Enter a valid 3 or 4 digit CVV." };
    }
    const last4 = rawNum.slice(-4);
    return { valid: true, payerDetail: `Card ending •••• ${last4}` };
  }

  if (method === "NetBanking") {
    const bank = String(payload.bankCode ?? "").trim();
    if (!bank) {
      return { valid: false, error: "Select your bank to proceed with NetBanking." };
    }
    return { valid: true, payerDetail: `${bank} NetBanking` };
  }

  if (method === "Wallet") {
    const wallet = String(payload.walletName ?? "").trim();
    const phone = String(payload.walletPhone ?? "").trim();
    if (!wallet) {
      return { valid: false, error: "Select a digital wallet provider." };
    }
    if (phone && !/^\d{10}$/.test(phone)) {
      return { valid: false, error: "Enter a valid 10-digit Indian mobile number." };
    }
    return {
      valid: true,
      payerDetail: phone ? `${wallet} (•••${phone.slice(-4)})` : wallet,
    };
  }

  return { valid: false, error: "Unsupported payment method." };
}
