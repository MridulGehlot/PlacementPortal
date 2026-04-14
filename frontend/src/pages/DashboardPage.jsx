import { Link } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

export default function DashboardPage() {
  const { user } = useAuth();
  const roleLabel = user?.role || "STUDENT";
  const displayName = user?.name || user?.email || "User";

  const stats = [
    { label: "Learning Activity", value: "18.4h", note: "This month" },
    { label: "Quiz Progress", value: "12/20", note: "Topics completed" },
    { label: "Interview Prep", value: "8", note: "Sessions recorded" },
  ];

  const quickActions = [
    {
      to: "/dashboard/quiz",
      title: "Quiz Section",
      subtitle: "Practice by topic with role-based questions.",
      accent: "from-indigo-600 to-violet-600",
      icon: "quiz",
      cta: "Open Quiz",
    },
    {
      to: "/dashboard/interview",
      title: "Interview Section",
      subtitle: "Record mock interviews and review feedback.",
      accent: "from-pink-500 to-rose-500",
      icon: "videocam",
      cta: "Start Interview",
    },
  ];

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.9fr)_minmax(300px,0.9fr)]">
        <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_16px_50px_rgba(15,23,42,0.06)]">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute -bottom-12 left-1/2 h-40 w-40 rounded-full bg-pink-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.35em] text-indigo-700">Dashboard</p>
              <h1 className="mt-3 text-4xl md:text-5xl font-black tracking-tight text-slate-950">
                Welcome back, {displayName}
              </h1>
              <p className="mt-4 max-w-xl text-base md:text-lg leading-7 text-slate-600">
                Your workspace is role-aware. Use the main actions below to jump into practice, review, and progress tracking.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm">
                  Current role: {roleLabel}
                </span>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                  Placement readiness: 84%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:w-[320px]">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-2xl font-black tracking-tight text-slate-950">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-500">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="rounded-[28px] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_16px_50px_rgba(15,23,42,0.16)]">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-indigo-200">Next Focus</p>
          <h2 className="mt-3 text-2xl font-black tracking-tight">Stay on track today</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Use the buttons below to continue your preparation. Each action is styled to read as a button from a distance.
          </p>

          <div className="mt-6 space-y-3">
            <Link
              to="/dashboard/quiz"
              className="flex items-center justify-between rounded-2xl bg-white px-4 py-4 font-semibold text-slate-950 shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <span>Open Quiz</span>
              <span className="material-symbols-outlined text-slate-500">arrow_forward</span>
            </Link>
            <Link
              to="/dashboard/interview"
              className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/5 px-4 py-4 font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>Start Interview</span>
              <span className="material-symbols-outlined text-slate-300">arrow_forward</span>
            </Link>
          </div>
        </aside>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        {quickActions.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-6 md:p-7 shadow-[0_12px_36px_rgba(15,23,42,0.06)] transition-transform hover:-translate-y-1"
          >
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.accent}`} />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.35em] text-slate-500">Recommended for you</p>
                <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950">{item.title}</h2>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} text-white shadow-lg shadow-slate-200`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">{item.subtitle}</p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
              {item.cta}
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.05)]">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-slate-500">Students</p>
          <h3 className="mt-3 text-xl font-black text-slate-950">Practice and review</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">Access quiz practice and interview review tools in one place.</p>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.05)]">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-slate-500">Teachers</p>
          <h3 className="mt-3 text-xl font-black text-slate-950">Track progress</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">Monitor learning progress and feedback workflows.</p>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_36px_rgba(15,23,42,0.05)]">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-slate-500">Admins</p>
          <h3 className="mt-3 text-xl font-black text-slate-950">Manage the platform</h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">Control users and verification settings from the admin dashboard.</p>
        </div>
      </section>
    </div>
  );
}
