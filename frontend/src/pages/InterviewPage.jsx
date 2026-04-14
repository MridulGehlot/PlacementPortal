import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";

export default function InterviewPage() {
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const videoRef = useRef(null);
  const chunksRef = useRef([]);

  const [recording, setRecording] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);
  const [status, setStatus] = useState("Ready");
  const [errorMessage, setErrorMessage] = useState("");
  const [lastId, setLastId] = useState(null);
  const navigate = useNavigate();

  const ensurePreview = async () => {
    if (streamRef.current) return streamRef.current;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setPreviewReady(true);
      setErrorMessage("");
      setStatus("Preview ready. Check camera and microphone, then start recording.");
      return stream;
    } catch {
      setErrorMessage("Camera and microphone access is required. Please allow permissions in your browser.");
      setStatus("Waiting for permissions...");
      return null;
    }
  };

  const startRecording = async () => {
    const stream = await ensurePreview();
    if (!stream) return;

    if (recording) return;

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
    setLastId(null);
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) return;
    mediaRecorderRef.current.stop();
    setRecording(false);
    setStatus("Processing upload...");
  };

  const resetPreview = () => {
    mediaRecorderRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setPreviewReady(false);
    setRecording(false);
    setStatus("Ready");
    setErrorMessage("");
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
    <div className="grid gap-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 md:p-8 shadow-[0_16px_50px_rgba(15,23,42,0.06)] animate-rise">
        <p className="text-xs font-black uppercase tracking-[0.35em] text-indigo-700">Interview Section</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Record your mock interview</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Capture video and audio, upload it for analysis, and review filler words and eye contact markers.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-slate-950 shadow-[0_16px_36px_rgba(15,23,42,0.16)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-sm text-white/80">
              <span>Camera preview</span>
              <span>{previewReady ? "Ready" : "Not connected"}</span>
            </div>
            <div className="relative aspect-video bg-black">
              <video ref={videoRef} className="h-full w-full object-cover" muted playsInline autoPlay />
              {!previewReady && (
                <div className="absolute inset-0 flex items-center justify-center text-center text-white/70">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em]">Preview not started</p>
                    <p className="mt-2 text-sm">Click Start Interview to request camera and microphone access.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-xl font-black text-slate-950">Controls</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              First click opens permission and preview. Once you can see yourself, click start to record.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {!recording ? (
                <button
                  className="inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(79,70,229,0.24)] transition-all hover:bg-indigo-700 hover:-translate-y-0.5"
                  onClick={startRecording}
                >
                  {previewReady ? "Start Recording" : "Start Interview"}
                </button>
              ) : (
                <button
                  className="inline-flex items-center justify-center rounded-2xl bg-rose-600 px-5 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(244,63,94,0.22)] transition-all hover:bg-rose-700 hover:-translate-y-0.5"
                  onClick={stopRecording}
                >
                  Stop Interview
                </button>
              )}
              {lastId && (
                <button
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-sm transition-all hover:bg-slate-100"
                  onClick={() => navigate(`/review/${lastId}`)}
                >
                  Open Latest Review
                </button>
              )}
              {previewReady && !recording && (
                <button
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-sm transition-all hover:bg-slate-100"
                  onClick={resetPreview}
                >
                  Reset Preview
                </button>
              )}
            </div>

            <p className="mt-4 text-sm font-medium text-slate-700">Status: {status}</p>
            {errorMessage && <p className="mt-2 text-sm font-semibold text-rose-600">{errorMessage}</p>}
          </div>
        </div>

        <div className="mt-6 flex gap-3 flex-wrap">
          {recording ? null : null}
        </div>
      </section>

      <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.05)]">
        <h2 className="text-xl font-black text-slate-950">How it works</h2>
        <ol className="mt-4 space-y-2 text-sm leading-6 text-slate-600 list-decimal list-inside">
          <li>Start the recorder and answer the prompt.</li>
          <li>Stop the session to upload video and audio.</li>
          <li>Open the review screen to jump to feedback moments.</li>
        </ol>
      </section>
    </div>
  );
}
