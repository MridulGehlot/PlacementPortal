import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";

export default function SignupPage() {
  useEffect(() => {
    document.body.classList.add("bg-abstract", "min-h-screen", "flex", "items-center", "justify-center", "p-4", "md:p-8", "overflow-x-hidden");
    return () => {
      document.body.classList.remove("bg-abstract", "min-h-screen", "flex", "items-center", "justify-center", "p-4", "md:p-8", "overflow-x-hidden");
    };
  }, []);

  const [form, setForm] = useState({ name: "", email: "", password: "", role: "STUDENT" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/signup", form);
      setMessage(data.message);
      if (data.verificationRequired) {
        const codeParam = data.verificationCode ? `&code=${encodeURIComponent(data.verificationCode)}` : "";
        window.location.href = `/verify-email?email=${encodeURIComponent(form.email)}${codeParam}`;
      }
    } catch (err) {
      const payload = err.response?.data;
      if (payload?.error) {
        setError(payload.error);
      } else if (typeof payload === "object" && payload !== null) {
        const firstValidation = Object.values(payload)[0];
        setError(typeof firstValidation === "string" ? firstValidation : "Signup failed");
      } else {
        setError("Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary-container/30 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-container/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      
      <main className="w-full max-w-[1100px] grid grid-cols-1 md:grid-cols-2 bg-surface-container-low/50 glass-card rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(99,102,241,0.1)] relative z-10 border border-white/40 min-h-[600px] my-auto">
        {/* Left Side */}
        <section className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-primary to-primary-dim text-on-primary">
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>school</span>
              <h1 className="text-2xl font-bold tracking-tight">PrepPortal</h1>
            </div>
            <div className="space-y-4">
              <h2 className="text-4xl font-extrabold leading-tight">Elevate your career journey.</h2>
              <p className="text-on-primary/80 text-lg max-w-sm leading-relaxed">
                 Start practicing interview rounds with video intelligence and get real-world quiz assessments.
              </p>
            </div>
          </div>
          <div className="relative group">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
               <div className="flex items-center gap-4 mb-4">
                 <div className="w-12 h-12 bg-primary-container text-white flex items-center justify-center rounded-full border-2 border-white/20">
                     <span className="material-symbols-outlined">stars</span>
                 </div>
                 <div>
                    <span className="font-semibold text-white">Join 10,000+ candidates</span>
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* Right Side */}
        <section className="p-8 md:p-16 flex flex-col justify-center bg-white/50">
          <div className="w-full max-w-md mx-auto">
            <div className="mb-8 space-y-2">
              <div className="md:hidden flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>school</span>
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-container bg-clip-text text-transparent">PrepPortal</span>
              </div>
              <h3 className="text-3xl font-bold text-on-surface tracking-tight">Create Account</h3>
              <p className="text-on-surface-variant font-medium">Please enter your details to register.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-on-surface ml-1">Full Name</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">person</span>
                  <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/60" placeholder="Alex Prep" required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-on-surface ml-1">Email Address</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">mail</span>
                  <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/60" placeholder="alex@prepportal.com" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-on-surface ml-1">Password</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">lock</span>
                  <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/60" placeholder="••••••••" required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}/>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-on-surface ml-1">Role</label>
                <select
                  className="w-full px-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="STUDENT">Student</option>
                  <option value="TEACHER">Teacher</option>
                </select>
              </div>
              
              {error && <p className="text-error font-medium text-sm ml-1">{error}</p>}
              {message && <p className="text-green-600 font-bold text-sm ml-1">{message}</p>}

              <div className="pt-2">
                <button type="submit" disabled={loading} className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(74,75,215,0.2)] hover:shadow-[0_15px_30px_rgba(74,75,215,0.3)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2">
                  <span>{loading ? "Signing Up..." : "Sign Up"}</span>
                  {!loading && <span className="material-symbols-outlined text-lg">arrow_forward</span>}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-on-surface-variant font-medium">
                Already have an account? <Link to="/login" className="text-primary font-bold hover:underline underline-offset-4 decoration-2 decoration-primary-container/30 transition-all">Log in</Link>
            </p>
          </div>
        </section>
      </main>
      
      <footer className="fixed bottom-6 left-0 text-center w-full px-4 pointer-events-none z-0">
        <p className="text-on-surface-variant/40 text-xs font-medium tracking-wide uppercase">
            © 2024 PrepPortal Ecosystem • Professional Placement Solutions
        </p>
      </footer>
    </>
  );
}
