import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const { data } = await api.post("/auth/signup", form);
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="card animate-rise max-w-xl mx-auto">
      <h1 className="font-display text-4xl font-bold mb-2">Create Account</h1>
      <p className="text-gray-600 mb-6">Start practicing interview rounds with video intelligence.</p>
      <form className="space-y-4" onSubmit={onSubmit}>
        <input className="input" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="input" type="password" placeholder="Password (min 8 chars)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {message && <p className="text-green-700 text-sm break-words">{message}</p>}
        <button className="btn-accent w-full">Signup</button>
      </form>
      <p className="mt-4 text-sm text-gray-700">Already have an account? <Link to="/login" className="underline">Login</Link></p>
    </div>
  );
}
