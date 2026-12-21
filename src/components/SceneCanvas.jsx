import { useEffect, useRef } from "react";

const webglCapability = (() => {
  if (typeof window === "undefined") {
    return { supported: false, software: false };
  }
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return { supported: false, software: false };
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const rendererName = info
      ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) ?? "")
      : "";
    const software = /swiftshader|llvmpipe|software|mesa offscreen/i.test(
      rendererName,
    );
    const lose = gl.getExtension("WEBGL_lose_context");
    if (lose) lose.loseContext();
    return { supported: true, software };
  } catch {
    return { supported: false, software: false };
  }
})();

const canRender3d = webglCapability.supported && !webglCapability.software;

function FallbackInstrument() {
  return (
    <div className="scene-fallback">
      <svg viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <g stroke="#b4925e" strokeWidth="0.8" opacity="0.55">
          <circle cx="300" cy="300" r="210" />
          <ellipse cx="300" cy="300" rx="210" ry="72" transform="rotate(-28 300 300)" />
          <ellipse cx="300" cy="300" rx="210" ry="72" transform="rotate(54 300 300)" />
          <ellipse cx="300" cy="300" rx="150" ry="52" transform="rotate(12 300 300)" />
          <circle cx="300" cy="300" r="120" opacity="0.7" />
          <circle cx="300" cy="300" r="54" opacity="0.5" />
        </g>
        <g stroke="#eae5d9" strokeWidth="0.6" opacity="0.35">
          <path d="M300 40v34M300 526v34M40 300h34M526 300h34" />
          <circle cx="300" cy="300" r="96" strokeDasharray="2 8" />
        </g>
        <circle cx="300" cy="300" r="10" fill="#ffb877" opacity="0.75" />
        <circle cx="300" cy="300" r="4" fill="#eae5d9" />
      </svg>
    </div>
  );
}

export function SceneCanvas({ activeId, reducedMotion, focusedProject = -1 }) {
  const canvasRef = useRef(null);
  const stageRef = useRef(null);
  const latest = useRef({ activeId, reducedMotion, focusedProject });

  useEffect(() => {
    latest.current = { activeId, reducedMotion, focusedProject };
    const stage = stageRef.current;
    if (!stage) return;
    stage.setPose(activeId);
    stage.setReducedMotion(reducedMotion);
    stage.setFocusedProject(focusedProject);
  }, [activeId, reducedMotion, focusedProject]);

  useEffect(() => {
    if (!canRender3d) return undefined;

    let cancelled = false;
    let stage = null;
    let idleHandle;
    let timeoutHandle;

    const start = () => {
      import("@/scene/stage")
        .then(({ createStage }) => {
          if (cancelled || !canvasRef.current) return;
          try {
            stage = createStage(canvasRef.current, {
              reducedMotion: latest.current.reducedMotion,
            });
            stage.setPose(latest.current.activeId);
            stage.setFocusedProject(latest.current.focusedProject);
            stageRef.current = stage;
          } catch (error) {
            console.warn("3D scene unavailable, using static fallback.", error);
          }
        })
        .catch((error) => {
          console.warn("3D scene failed to load, using static fallback.", error);
        });
    };

    // Start the scene only once the page is idle so it never competes with
    // first paint or the initial content work.
    if ("requestIdleCallback" in window) {
      idleHandle = window.requestIdleCallback(start, { timeout: 2000 });
    } else {
      timeoutHandle = window.setTimeout(start, 700);
    }

    return () => {
      cancelled = true;
      if (idleHandle !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle) window.clearTimeout(timeoutHandle);
      stage?.dispose();
      stageRef.current = null;
    };
  }, []);

  if (!canRender3d) return <FallbackInstrument />;

  return <canvas ref={canvasRef} className="scene-canvas" aria-hidden="true" />;
}
