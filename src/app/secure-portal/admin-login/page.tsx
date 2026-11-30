import { notFound } from "next/navigation";

// Returns 404 Not Found to prevent discovery of internal portal.
export default function SecurePortalNotFound() {
  notFound();
}
