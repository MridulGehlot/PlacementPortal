import os
from typing import Any

FILLER_WORDS = {"um", "uh", "like", "you know", "basically"}


def _load_whisper_model():
    import whisper  # type: ignore

    model_name = os.getenv("WHISPER_MODEL", "base")
    return whisper.load_model(model_name)


def transcribe_with_timestamps(audio_path: str) -> tuple[str, list[dict[str, Any]]]:
    try:
        model = _load_whisper_model()
        result = model.transcribe(audio_path, word_timestamps=True)

        transcript = result.get("text", "").strip()
        words: list[dict[str, Any]] = []

        for segment in result.get("segments", []):
            for word in segment.get("words", []):
                words.append(
                    {
                        "word": str(word.get("word", "")).strip().lower(),
                        "start": float(word.get("start", 0.0)),
                    }
                )

        return transcript, words
    except Exception:
        # Fallback transcript keeps API functional in constrained environments.
        return "", []


def detect_filler_events(words: list[dict[str, Any]]) -> list[dict[str, Any]]:
    events: list[dict[str, Any]] = []
    for w in words:
        token = w.get("word", "").strip().lower()
        if token in FILLER_WORDS:
            events.append({"word": token, "time": float(w.get("start", 0.0))})
    return events


def detect_eye_contact(video_path: str, sampling_rate: int = 5) -> list[dict[str, Any]]:
    try:
        import cv2  # type: ignore
        import mediapipe as mp  # type: ignore

        cap = cv2.VideoCapture(video_path)
        fps = cap.get(cv2.CAP_PROP_FPS) or 30.0

        face_mesh = mp.solutions.face_mesh.FaceMesh(
            static_image_mode=False,
            max_num_faces=1,
            refine_landmarks=True,
            min_detection_confidence=0.5,
            min_tracking_confidence=0.5,
        )

        events: list[dict[str, Any]] = []
        frame_index = 0

        while cap.isOpened():
            ok, frame = cap.read()
            if not ok:
                break

            if frame_index % sampling_rate == 0:
                rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                result = face_mesh.process(rgb)
                eye_contact = bool(result.multi_face_landmarks)
                timestamp = frame_index / fps
                events.append({"time": round(timestamp, 2), "eye_contact": eye_contact})

            frame_index += 1

        cap.release()
        face_mesh.close()
        return events
    except Exception:
        return []


def analyze_files(audio_path: str, video_path: str) -> dict[str, Any]:
    transcript, words = transcribe_with_timestamps(audio_path)
    filler_events = detect_filler_events(words)
    eye_contact_events = detect_eye_contact(video_path)

    return {
        "transcript": transcript,
        "fillerEvents": filler_events,
        "eyeContactEvents": eye_contact_events,
    }
