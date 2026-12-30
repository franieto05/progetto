import { useState } from "react";
import FaceDetector from "./FaceDetector";

type Props = {
  onDetected: () => void;
};

export default function Surveillance({ onDetected }: Props) {
  const [presence, setPresence] = useState(false);
  console.log("STATO PRESENZA:", presence);

  return (
    <div className="surveillance-panel">
      <h2>SISTEMA DI SORVEGLIANZA</h2>

      <FaceDetector onPresenceChange={setPresence} />

      <h2>
        {presence ? "SOGGETTO RILEVATO" : "NESSUN SOGGETTO"}
      </h2>

      {presence && (
        <button onClick={onDetected}>
          ENTRA NELL'ARCHIVIO
        </button>
      )}
    </div>
  );
}
