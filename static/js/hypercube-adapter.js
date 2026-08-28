(() => {
  const syncHypercubeCanvas = () => {
    const canvas = document.getElementById("draw");
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    if (typeof cubeSize === "number") {
      cubeSize = Math.min(
        66,
        window.innerWidth * 0.125,
        window.innerHeight * 0.125
      ) * pixelRatio;
    }

    if (typeof faceBg === "string") {
      faceBg = "rgba(0, 0, 0, 0)";
    }

    if (canvas) {
      canvas.width = Math.round(canvas.clientWidth * pixelRatio);
      canvas.height = Math.round(canvas.clientHeight * pixelRatio);
    }
  };

  syncHypercubeCanvas();
  window.addEventListener("resize", syncHypercubeCanvas, {
    passive: true,
  });

  const theme = document.getElementById("cra-theme");
  theme?.addEventListener("load", syncHypercubeCanvas, { once: true });

  if (document.readyState === "complete") {
    window.requestAnimationFrame(syncHypercubeCanvas);
  } else {
    window.addEventListener("load", syncHypercubeCanvas, { once: true });
  }
})();
