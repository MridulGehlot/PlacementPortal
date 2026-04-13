import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";

export default function ReviewPage() {
  const { id } = useParams();
  const [session, setSession] = useState(null);
  const [error, setError] = useState("");
  const videoRef = useRef(null);

  useEffect(() => {
    api
      .get(`/interview/${id}`)
      .then(({ data }) => setSession(data))
      .catch(() => setError("Unable to load review"));
  }, [id]);

  const events = useMemo(() => {
    if (!session) return [];
    const filler = JSON.parse(session.fillerEvents || "[]").map((e) => ({ ...e, type: "filler" }));
    const eye = JSON.parse(session.eyeContactEvents || "[]")
      .filter((e) => !e.eye_contact)
      .map((e) => ({ ...e, type: "eye" }));
    return [...filler, ...eye].sort((a, b) => (a.time || 0) - (b.time || 0));
  }, [session]);

  const seek = (time) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = Number(time) || 0;
    videoRef.current.play();
  };

  if (error) return <div className="card text-red-600">{error}</div>;
  if (!session) return <div className="card">Loading review...</div>;

  return (
    <div className="grid lg:grid-cols-[2fr_1fr] gap-5">
      <section className="card">
        <h1 className="font-display text-3xl font-bold mb-4">Interview Review #{session.id}</h1>
        <video
          ref={videoRef}
          controls
          className="w-full rounded-xl bg-black"
          src={`${import.meta.env.VITE_VIDEO_BASE_URL || "http://localhost:8080"}/${session.videoUrl}`}
        />
        <div className="mt-4">
          <h2 className="font-semibold mb-2">Transcript</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{session.transcript || "No transcript available"}</p>
        </div>
      </section>

      <aside className="card">
        <h2 className="font-semibold text-xl mb-3">Timeline Feedback</h2>
        <div className="space-y-2 max-h-[480px] overflow-auto">
          {events.length === 0 && <p className="text-sm text-gray-600">No events found.</p>}
          {events.map((event, index) => (
            <button
              key={`${event.type}-${index}`}
              className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50"
              onClick={() => seek(event.time)}
            >
              <p className="font-semibold">
                {event.type === "filler" ? `Filler: ${event.word}` : "Eye contact lost"}
              </p>
              <p className="text-sm text-gray-600">t = {Number(event.time || 0).toFixed(2)}s</p>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
