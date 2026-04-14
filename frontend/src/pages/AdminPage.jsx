import { useEffect, useState } from "react";
import api from "../api/client";

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [verificationEnabled, setVerificationEnabled] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.get("/admin/users").then((res) => setUsers(res.data));
    api.get("/admin/interviews").then((res) => setInterviews(res.data));
    api.get("/admin/settings/email-verification").then((res) => setVerificationEnabled(res.data.enabled));
  };

  useEffect(() => {
    load();
  }, []);

  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    load();
  };

  const toggleVerification = async () => {
    setSaving(true);
    try {
      const nextEnabled = !verificationEnabled;
      const { data } = await api.put("/admin/settings/email-verification", { enabled: nextEnabled });
      setVerificationEnabled(data.enabled);
    } finally {
      setSaving(false);
    }
  };

  const toggleButtonClass = verificationEnabled
    ? "inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-rose-600 text-white font-semibold shadow-sm hover:bg-rose-700 active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed"
    : "inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold shadow-sm hover:bg-emerald-700 active:scale-[0.99] transition disabled:opacity-60 disabled:cursor-not-allowed";

  const deleteButtonClass =
    "inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-red-100 text-red-700 border border-red-300 font-semibold hover:bg-red-200 active:scale-[0.99] transition";

  return (
    <div className="space-y-5">
      <section className="card">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-2">Platform Control</p>
            <h1 className="font-display text-3xl font-bold mb-2">Email Verification</h1>
            <p className="text-gray-700">Turn verification on to require an email code for new Student and Teacher accounts.</p>
          </div>
          <button className={toggleButtonClass} onClick={toggleVerification} disabled={saving}>
            {saving ? "Saving..." : verificationEnabled ? "Disable Verification" : "Enable Verification"}
          </button>
        </div>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold bg-black text-white">
          Status: {verificationEnabled ? "Enabled" : "Disabled"}
        </div>
      </section>

      <section className="card">
        <h1 className="font-display text-3xl font-bold mb-4">Admin Users</h1>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Verified</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b">
                  <td className="py-2">{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>{String(u.isVerified)}</td>
                  <td>
                    {u.role !== "ADMIN" && (
                      <button className={deleteButtonClass} onClick={() => deleteUser(u.id)}>Delete</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <h2 className="font-display text-2xl font-bold mb-4">All Interview Sessions</h2>
        <ul className="space-y-2">
          {interviews.map((i) => (
            <li key={i.id} className="p-3 border rounded-lg">
              Session #{i.id} | User #{i.userId} | {new Date(i.createdAt).toLocaleString()}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
