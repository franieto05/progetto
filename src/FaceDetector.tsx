
import { useEffect, useRef, useState } from "react";
import {
  FilesetResolver,
  FaceDetector as MediaPipeFaceDetector,
} from "@mediapipe/tasks-vision";
type Props = {
  onPresenceChange: (found: boolean) => void;
};
export default function FaceDetector({ onPresenceChange }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState("IN ATTESA");
  useEffect(() => {
    let active = true;
    let detector: MediaPipeFaceDetector | null = null;
    let stream: MediaStream | null = null;
    let animationId = 0;
    let lastPresence = false;
    async function start() {
      try {
        setStatus("AVVIO SISTEMA...");
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
        if (!active || !videoRef.current) return;
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        const vision = await FilesetResolver.forVisionTasks(
          "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
        );
        detector = await MediaPipeFaceDetector.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
          },
          runningMode: "VIDEO",
        });
        if (!active) return;
        setStatus("SORVEGLIANZA ATTIVA");
        console.log("MEDIAPIPE AVVIATO");
        function detect() {
          if (!active || !videoRef.current || !detector) return;
          const result = detector.detectForVideo(
            videoRef.current,
            performance.now()
          );
          const found = result.detections.length > 0;
          if (found !== lastPresence) {
            console.log("CAMBIO PRESENZA:", found);
            lastPresence = found;
            onPresenceChange(found);
          }
          setStatus(found ? "PRESENZA RILEVATA" : "NESSUN SOGGETTO");
          animationId = requestAnimationFrame(detect);
        }
        detect();
      } catch (error) {
        console.error(error);
        setStatus("ERRORE VIDEOCAMERA");
      }
    }
    start();
    return () => {
      active = false;
      cancelAnimationFrame(animationId);
      detector?.close();
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [onPresenceChange]);
  return (
    <div className="face-detector">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        style={{ transform: "scaleX(-1)" }}
      />
      <p>{status}</p>
    </div>
  );
}
