import { useEffect, useState } from "react";
import api from "../api/client";

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [interviews, setInterviews] = useState([]);

  const load = () => {
    api.get("/admin/users").then((res) => setUsers(res.data));
    api.get("/admin/interviews").then((res) => setInterviews(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const deleteUser = async (id) => {
    await api.delete(`/admin/users/${id}`);
    load();
  };

  return (
    <div className="space-y-5">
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
                      <button className="btn" onClick={() => deleteUser(u.id)}>Delete</button>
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
