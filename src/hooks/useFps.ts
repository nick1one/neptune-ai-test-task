import { useState, useEffect, useRef } from 'react';

export function useFps(): number {
  const [fps, setFps] = useState<number>(0);
  const lastFrameTimeRef = useRef<number>(performance.now());
  const rafIdRef = useRef<number>(0);

  useEffect(() => {
    let frameCount = 0;

    const measureFps = (): void => {
      frameCount++;
      const now = performance.now();
      if (now - lastFrameTimeRef.current >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastFrameTimeRef.current = now;
      }
      rafIdRef.current = requestAnimationFrame(measureFps);
    };

    rafIdRef.current = requestAnimationFrame(measureFps);
    return () => cancelAnimationFrame(rafIdRef.current);
  }, []);

  return fps;
}
