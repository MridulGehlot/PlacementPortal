import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

export default function DashboardPage() {
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  const [recording, setRecording] = useState(false);
  const [status, setStatus] = useState("Idle");
  const [lastId, setLastId] = useState(null);
  const navigate = useNavigate();

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;

      const mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });
      chunksRef.current = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      mediaRecorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: "video/webm" });
        await uploadRecording(blob);
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start(1000);
      setRecording(true);
      setStatus("Recording...");
    } catch {
      setStatus("Camera/microphone access denied.");
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;
    mediaRecorderRef.current.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    setRecording(false);
    setStatus("Processing upload...");
  };

  const uploadRecording = async (blob) => {
    const formData = new FormData();
    formData.append("video", blob, "interview.webm");
    formData.append("audio", blob, "interview.webm");

    try {
      const { data } = await api.post("/interview/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus("Interview uploaded and analyzed.");
      setLastId(data.id);
    } catch {
      setStatus("Upload failed.");
    }
  };

  return (
    <div className="space-y-5">
      <section className="card animate-rise">
        <h1 className="font-display text-4xl font-extrabold mb-2">Interview Studio</h1>
        <p className="text-gray-700 mb-6">Record your answer, upload it, and review filler words and eye contact markers.</p>
        <div className="flex gap-3 flex-wrap">
          {!recording ? (
            <button className="btn-accent" onClick={startRecording}>Start Interview</button>
          ) : (
            <button className="btn-primary" onClick={stopRecording}>Stop Interview</button>
          )}
          {lastId && (
            <button className="btn" onClick={() => navigate(`/review/${lastId}`)}>Open Latest Review</button>
          )}
        </div>
        <p className="mt-4 text-sm text-gray-700">Status: {status}</p>
      </section>
    </div>
  );
}
