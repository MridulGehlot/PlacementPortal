import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api/client";

export default function VerifyEmailPage() {
  const [search] = useSearchParams();
  const token = search.get("token");
  const [status, setStatus] = useState("Verifying...");

  useEffect(() => {
    if (!token) {
      setStatus("Missing verification token.");
      return;
    }

    api
      .get("/auth/verify-email", { params: { token } })
      .then(() => setStatus("Email verified successfully. You can login now."))
      .catch(() => setStatus("Verification failed or token expired."));
  }, [token]);

  return (
    <div className="card max-w-xl mx-auto">
      <h1 className="font-display text-3xl font-bold mb-3">Email Verification</h1>
      <p className="text-gray-700 mb-4">{status}</p>
      <Link className="btn-primary" to="/login">Go to Login</Link>
    </div>
  );
}
