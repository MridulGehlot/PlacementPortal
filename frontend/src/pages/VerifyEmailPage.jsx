import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api/client";

export default function VerifyEmailPage() {
  const [search] = useSearchParams();
  const initialCode = search.get("code") || search.get("token") || "";
  const [status, setStatus] = useState("Verifying...");
  const [code, setCode] = useState(initialCode);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!initialCode) {
      setStatus("Enter the verification code from your email.");
      return;
    }

    setLoading(true);
    api
      .get("/auth/verify-email", { params: { code: initialCode } })
      .then(() => setStatus("Email verified successfully. You can login now."))
      .catch(() => setStatus("Verification failed or code expired."))
      .finally(() => setLoading(false));
  }, [initialCode]);

  const submitCode = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Verifying...");
    try {
      await api.get("/auth/verify-email", { params: { code } });
      setStatus("Email verified successfully. You can login now.");
    } catch {
      setStatus("Verification failed or code expired.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card max-w-xl mx-auto">
      <h1 className="font-display text-3xl font-bold mb-3">Email Verification</h1>
      <p className="text-gray-700 mb-4">{status}</p>
      <form onSubmit={submitCode} className="space-y-3 mb-4">
        <input className="input" placeholder="Enter verification code" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn-primary w-full" disabled={loading}>{loading ? "Verifying..." : "Verify Email"}</button>
      </form>
      <Link className="btn-primary" to="/login">Go to Login</Link>
    </div>
  );
}
