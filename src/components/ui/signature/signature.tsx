"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { HEIGHT, startSignatureAnimation, WIDTH } from "./signature-animation";

export function Signature() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const source = imageRef.current;
    const canvas = canvasRef.current;
    if (!container || !source || !canvas) return;

    return startSignatureAnimation(container, source, canvas);
  }, []);

  return (
    <div className="signature" ref={containerRef}>
      <Image
        ref={imageRef}
        className="signature-art"
        src="/lester-signature.svg"
        alt="Lester Andig's signature"
        width={650}
        height={200}
        preload
      />
      <canvas ref={canvasRef} className="signature-particles" width={WIDTH} height={HEIGHT} aria-hidden="true" />
    </div>
  );
}
