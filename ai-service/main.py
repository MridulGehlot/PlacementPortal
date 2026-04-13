import os
import tempfile
from typing import Any

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from services.analysis import analyze_files

app = FastAPI(title="Placement Portal AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/analyze")
async def analyze(
    audio: UploadFile = File(...),
    video: UploadFile = File(...),
) -> dict[str, Any]:
    temp_dir = os.getenv("TEMP_DIR", tempfile.gettempdir())
    os.makedirs(temp_dir, exist_ok=True)

    try:
        audio_path = os.path.join(temp_dir, audio.filename or "audio.webm")
        video_path = os.path.join(temp_dir, video.filename or "video.webm")

        with open(audio_path, "wb") as audio_out:
            audio_out.write(await audio.read())

        with open(video_path, "wb") as video_out:
            video_out.write(await video.read())

        return analyze_files(audio_path, video_path)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {exc}") from exc
    finally:
        for path in [locals().get("audio_path"), locals().get("video_path")]:
            if path and os.path.exists(path):
                try:
                    os.remove(path)
                except OSError:
                    pass
