// Load the local Yohaku theme before the application becomes visible.
(() => {
  const themeId = "yohaku-theme";

  if (document.getElementById(themeId)) {
    return;
  }

  const themeLink = document.createElement("link");
  themeLink.id = themeId;
  themeLink.rel = "stylesheet";
  themeLink.href = "static/css/yohaku.css";
  document.head.appendChild(themeLink);
  document.documentElement.dataset.designSystem = "yohaku";
  document.documentElement.dataset.startupAnimation = "off";
  document.documentElement.dataset.backgroundOnly = "true";

  const mountHeroTitle = () => {
    const appRoot = document.getElementById("__next");
    if (!appRoot || document.querySelector("body > .ccu-hero-title")) {
      return;
    }

    const heroTitle = document.createElement("h1");
    heroTitle.className = "ccu-hero-title";
    const universityLine = document.createElement("span");
    universityLine.className = "ccu-hero-title__university";
    const universityPrefix = document.createTextNode("长");
    const springCharacter = document.createElement("span");
    springCharacter.className = "ccu-hero-title__spring-character";
    springCharacter.textContent = "春";
    const universitySuffix = document.createTextNode("大学");
    universityLine.append(
      universityPrefix,
      springCharacter,
      universitySuffix
    );

    const associationLine = document.createElement("span");
    associationLine.className = "ccu-hero-title__association";
    associationLine.textContent = "机器人协会";

    heroTitle.append(universityLine, associationLine);
    // Keep custom markup outside Next.js' hydration boundary. React owns
    // everything inside #__next and must receive the untouched server DOM.
    appRoot.insertAdjacentElement("afterend", heroTitle);

    const svgNamespace = "http://www.w3.org/2000/svg";
    const backgroundDiamond = document.createElementNS(svgNamespace, "svg");
    backgroundDiamond.setAttribute("class", "ccu-background-diamond");
    backgroundDiamond.setAttribute("viewBox", "0 0 1000 1000");
    backgroundDiamond.setAttribute("preserveAspectRatio", "none");
    backgroundDiamond.setAttribute("aria-hidden", "true");
    backgroundDiamond.setAttribute("focusable", "false");

    const squareDefinitions = document.createElementNS(svgNamespace, "defs");
    const squareFillGradient = document.createElementNS(
      svgNamespace,
      "linearGradient"
    );
    squareFillGradient.id = "ccu-square-fill";
    squareFillGradient.setAttribute("gradientUnits", "userSpaceOnUse");
    squareFillGradient.setAttribute("x1", "0");
    squareFillGradient.setAttribute("y1", "115.385");
    squareFillGradient.setAttribute("x2", "0");
    squareFillGradient.setAttribute("y2", "884.615");

    [
      ["0%", "0.7"],
      ["100%", "0"],
    ].forEach(([offset, opacity]) => {
      const fillStop = document.createElementNS(svgNamespace, "stop");
      fillStop.setAttribute("offset", offset);
      fillStop.setAttribute("stop-color", "#ffffff");
      fillStop.setAttribute("stop-opacity", opacity);
      squareFillGradient.appendChild(fillStop);
    });

    squareDefinitions.appendChild(squareFillGradient);
    backgroundDiamond.appendChild(squareDefinitions);

    const squareBandFill = document.createElementNS(svgNamespace, "path");
    squareBandFill.setAttribute("class", "ccu-background-square-band");
    squareBandFill.setAttribute("fill", "url(#ccu-square-fill)");
    squareBandFill.setAttribute("fill-rule", "evenodd");
    squareBandFill.setAttribute("stroke", "none");
    backgroundDiamond.appendChild(squareBandFill);

    const updateGuideDiamond = () => {
      const horizontalRadius = (window.innerHeight / window.innerWidth) * 500;
      const leftPoint = (500 - horizontalRadius).toFixed(3);
      const rightPoint = (500 + horizontalRadius).toFixed(3);
      const outerLeftPoint = 130;
      const outerRightPoint = 870;
      const outerHorizontalRadius = (outerRightPoint - outerLeftPoint) / 2;
      const outerVerticalRadius =
        outerHorizontalRadius * (window.innerWidth / window.innerHeight);
      const outerTopPoint = (500 - outerVerticalRadius).toFixed(3);
      const outerBottomPoint = (500 + outerVerticalRadius).toFixed(3);
      squareBandFill.setAttribute(
        "d",
        `M ${outerLeftPoint},500 L 500,${outerTopPoint} L ${outerRightPoint},500 L 500,${outerBottomPoint} Z ` +
          `M ${leftPoint},500 L 500,0 L ${rightPoint},500 L 500,1000 Z`
      );
    };

    updateGuideDiamond();
    window.addEventListener("resize", updateGuideDiamond, { passive: true });
    appRoot.insertAdjacentElement("afterend", backgroundDiamond);

    const accentAxis = document.createElement("div");
    accentAxis.className = "ccu-accent-axis";
    accentAxis.setAttribute("aria-hidden", "true");
    heroTitle.insertAdjacentElement("afterend", accentAxis);

    const axisArtworkLayer = document.createElement("div");
    axisArtworkLayer.className = "ccu-axis-artworks";

    const memberArtwork = document.createElement("div");
    memberArtwork.className =
      "ccu-axis-artwork ccu-axis-artwork--members";
    const memberImage = document.createElement("img");
    memberImage.src = "static/img/club-member-silhouettes.png";
    memberImage.alt = "机器人协会成员群像剪影";
    memberImage.decoding = "async";
    memberArtwork.appendChild(memberImage);

    const gateArtwork = document.createElement("div");
    gateArtwork.className = "ccu-axis-artwork ccu-axis-artwork--gate";
    const gateImage = document.createElement("img");
    gateImage.src = "static/img/changchun-university-gate.png";
    gateImage.alt = "长春大学校门";
    gateImage.decoding = "async";
    gateArtwork.appendChild(gateImage);

    const reflectionFilterSvg = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg"
    );
    reflectionFilterSvg.classList.add("ccu-reflection-filters");
    reflectionFilterSvg.setAttribute("aria-hidden", "true");

    const reflectionFilterDefs = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "defs"
    );
    [
      ["ccu-reflection-filter-warm", "var(--color-accent-warm)", "2.5"],
      ["ccu-reflection-filter-cool", "var(--color-accent-cool)", "2.5"],
      [
        "ccu-reflection-filter-members-warm",
        "var(--color-accent-warm)",
        "1.2",
      ],
      [
        "ccu-reflection-filter-members-cool",
        "var(--color-accent-cool)",
        "1.2",
      ],
    ].forEach(([filterId, color, blurAmount]) => {
      const filter = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "filter"
      );
      filter.id = filterId;
      filter.setAttribute("x", "-20%");
      filter.setAttribute("y", "-20%");
      filter.setAttribute("width", "140%");
      filter.setAttribute("height", "140%");
      filter.setAttribute("color-interpolation-filters", "sRGB");

      const flood = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "feFlood"
      );
      flood.style.floodColor = color;
      flood.setAttribute("result", "reflection-color");

      const colorMask = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "feComposite"
      );
      colorMask.setAttribute("in", "reflection-color");
      colorMask.setAttribute("in2", "SourceAlpha");
      colorMask.setAttribute("operator", "in");
      colorMask.setAttribute("result", "tinted-reflection");

      const blur = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "feGaussianBlur"
      );
      blur.setAttribute("in", "tinted-reflection");
      blur.setAttribute("stdDeviation", blurAmount);

      filter.append(flood, colorMask, blur);
      reflectionFilterDefs.appendChild(filter);
    });
    reflectionFilterSvg.appendChild(reflectionFilterDefs);

    const createArtworkReflection = (sourceImage, modifierClass) => {
      const reflection = document.createElement("div");
      reflection.className = `ccu-axis-reflection ${modifierClass}`;
      reflection.setAttribute("aria-hidden", "true");

      ["warm", "cool"].forEach((tone) => {
        const mirror = document.createElement("div");
        mirror.className =
          `ccu-axis-reflection__mirror ccu-axis-reflection__mirror--${tone}`;
        const reflectedImage = sourceImage.cloneNode(false);
        reflectedImage.alt = "";
        mirror.appendChild(reflectedImage);
        reflection.appendChild(mirror);
      });
      return reflection;
    };

    const memberReflection = createArtworkReflection(
      memberImage,
      "ccu-axis-reflection--members"
    );
    const gateReflection = createArtworkReflection(
      gateImage,
      "ccu-axis-reflection--gate"
    );

    axisArtworkLayer.append(
      reflectionFilterSvg,
      memberReflection,
      gateReflection,
      memberArtwork,
      gateArtwork
    );
    accentAxis.insertAdjacentElement("afterend", axisArtworkLayer);

    const associationLogo = document.createElement("img");
    associationLogo.className = "ccu-hero-logo";
    associationLogo.src = "static/img/cra-logo-transparent.png";
    associationLogo.alt = "长春大学机器人协会标志";
    associationLogo.decoding = "async";
    accentAxis.insertAdjacentElement("afterend", associationLogo);

    const geometryCircle = document.createElement("div");
    geometryCircle.className = "ccu-geometry-circle";
    geometryCircle.setAttribute("aria-hidden", "true");
    associationLogo.insertAdjacentElement("afterend", geometryCircle);

    const updateGeometryCircle = () => {
      const springBounds = springCharacter.getBoundingClientRect();
      const logoBounds = associationLogo.getBoundingClientRect();
      const centerY = springBounds.top;
      const radius = Math.max(0, logoBounds.bottom - centerY);

      geometryCircle.style.top = `${centerY}px`;
      geometryCircle.style.width = `${radius * 2}px`;
      geometryCircle.style.height = `${radius * 2}px`;
    };

    window.requestAnimationFrame(updateGeometryCircle);
    window.addEventListener("resize", updateGeometryCircle, { passive: true });
    associationLogo.addEventListener("load", updateGeometryCircle, {
      once: true,
    });
    document.fonts?.ready.then(updateGeometryCircle);
  };

  if (document.readyState === "complete") {
    window.setTimeout(mountHeroTitle, 0);
  } else {
    window.addEventListener("load", mountHeroTitle, { once: true });
  }

  // Next.js injects its component styles at runtime. Moving the theme link to
  // the end after hydration keeps this intentional override last in the cascade.
  document.addEventListener(
    "DOMContentLoaded",
    () => document.head.appendChild(themeLink),
    { once: true }
  );
})();
