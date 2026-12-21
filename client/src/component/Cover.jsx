import { useState } from "react";

export default function Cover({ src, lazy }) {
  const [failed, setFailed] = useState(false);
  return (
    <img src={failed || !src ? "/reading.svg" : src} alt=""
      className={failed || !src ? "cover fallback" : "cover"}
      onError={() => setFailed(true)} loading={lazy ? "lazy" : "eager"} />
  );
}
