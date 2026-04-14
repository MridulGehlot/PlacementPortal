export default function QuizPage() {
  const quizTopics = [
    "Data Structures",
    "Algorithms",
    "System Design",
    "Behavioral Prep",
  ];

  const startButtonClass =
    "inline-flex w-full items-center justify-center rounded-2xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(79,70,229,0.24)] transition-all hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0";

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_16px_50px_rgba(15,23,42,0.06)] animate-rise">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-indigo-700">Quiz Section</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Sharpen your skills</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Take role-aware quizzes to practice technical concepts and interview readiness before your next session.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {quizTopics.map((topic) => (
          <div key={topic} className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.05)] transition-transform hover:-translate-y-1">
            <h2 className="text-lg font-black text-slate-950">{topic}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Timed practice and instant feedback coming next.</p>
            <button className={`${startButtonClass} mt-5`}>Start Quiz</button>
          </div>
        ))}
      </section>
    </div>
  );
}
