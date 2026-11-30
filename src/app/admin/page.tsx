import { notFound } from "next/navigation";

// The admin console has been moved to an unguessable private operations path.
// Standard /admin returns 404 Not Found to prevent probing and brute-force attacks.
export default function AdminNotFound() {
  notFound();
}
