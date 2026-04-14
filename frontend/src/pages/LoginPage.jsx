import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../state/AuthContext";

export default function LoginPage() {
  useEffect(() => {
    document.body.classList.add("bg-abstract", "min-h-screen", "flex", "items-center", "justify-center", "p-4", "md:p-8", "overflow-x-hidden");
    return () => {
      document.body.classList.remove("bg-abstract", "min-h-screen", "flex", "items-center", "justify-center", "p-4", "md:p-8", "overflow-x-hidden");
    };
  }, []);

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", form);
      login(data);
      navigate(data.role === "ADMIN" ? "/admin" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || "Login failed");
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
                  Access exclusive interview materials, practice real-world quizzes, and track your placement progress all in one ethereal workspace.
              </p>
            </div>
          </div>
          <div className="relative group">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white/20">
                  <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnNL9tdW57vq0QDvu27i4Va0Dnc2ovVAX3yZGQ16Ocv243-cAxLSa6gJVW5tXn75pnQOsCHcUb0LtuE9eM7JPpIbUDKaCTTFp7PXtvvZJQXs_e8iSl7WaKMXGhemstLB2pWeAi09gZngAEjzYRMszB8Y-5v22lO71NaZGo2iQgqHo1nndeK3t8X_cve3j1ZKJa-6eRzDUo9vdHj6AwTY7dbQeIfUzrbc7JfBvo-HvpvFyPN4FXfVHHZ0bGaS1pnU2YE1OGjMB4n2Pm" alt="Mentor" />
                </div>
                <div>
                  <p className="font-semibold text-white">Alex Prep</p>
                  <p className="text-xs text-white/60">Candidate ID: 4920</p>
                </div>
              </div>
              <p className="text-sm italic text-white/90 leading-relaxed">
                  "PrepPortal was the key to my Google internship. The simulated interview flows are incredibly realistic."
              </p>
            </div>
          </div>
        </section>

        {/* Right Side */}
        <section className="p-8 md:p-16 flex flex-col justify-center bg-white/50">
          <div className="w-full max-w-md mx-auto">
            <div className="mb-10 space-y-2">
              <div className="md:hidden flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>school</span>
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary-container bg-clip-text text-transparent">PrepPortal</span>
              </div>
              <h3 className="text-3xl font-bold text-on-surface tracking-tight">Welcome back</h3>
              <p className="text-on-surface-variant font-medium">Please enter your details to continue.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-on-surface ml-1">Email Address</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">mail</span>
                  <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/60" placeholder="alex@prepportal.com" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-sm font-semibold text-on-surface">Password</label>
                  <a className="text-xs font-bold text-primary hover:text-primary-dim transition-colors" href="#">Forgot password?</a>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">lock</span>
                  <input className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all duration-300 text-on-surface placeholder:text-outline/60" placeholder="••••••••" required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}/>
                </div>
              </div>
              
              {error && <p className="text-error font-medium text-sm ml-1">{error}</p>}

              <div className="pt-4 space-y-4">
                <button type="submit" disabled={loading} className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-2xl shadow-[0_10px_20px_rgba(74,75,215,0.2)] hover:shadow-[0_15px_30px_rgba(74,75,215,0.3)] hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2">
                  <span>{loading ? "Signing In..." : "Sign In"}</span>
                  {!loading && <span className="material-symbols-outlined text-lg">arrow_forward</span>}
                </button>
              </div>
            </form>

            <p className="mt-10 text-center text-on-surface-variant font-medium">
                Don't have an account? <Link to="/signup" className="text-primary font-bold hover:underline underline-offset-4 decoration-2 decoration-primary-container/30 transition-all">Create account</Link>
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
