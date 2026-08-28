(() => {
  const themeId = "cra-theme";

  if (document.getElementById(themeId)) {
    return;
  }

  const themeLink = document.createElement("link");
  themeLink.id = themeId;
  themeLink.rel = "stylesheet";
  themeLink.href = "static/css/cra.css";
  document.head.appendChild(themeLink);
  document.documentElement.dataset.designSystem = "cra";
  document.documentElement.dataset.startupAnimation = "off";
  document.documentElement.dataset.backgroundOnly = "true";

  const mountHeroTitle = () => {
    const appRoot = document.getElementById("__next");
    if (!appRoot || document.querySelector("body > .ccu-hero-title")) {
      return;
    }

    const heroTitle = document.createElement("h1");
    heroTitle.className = "ccu-hero-title";
    const englishEyebrow = document.createElement("span");
    englishEyebrow.className = "ccu-hero-title__eyebrow";
    ["CCU", "ROBOTICS", "ASSOCIATION"].forEach((word) => {
      const wordElement = document.createElement("span");
      wordElement.className = "ccu-hero-title__eyebrow-word";
      wordElement.textContent = word;
      englishEyebrow.appendChild(wordElement);
    });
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
    associationLine.setAttribute("aria-label", "机器人协会");
    Array.from("机器人协会").forEach((character) => {
      const characterElement = document.createElement("span");
      characterElement.className =
        "ccu-hero-title__association-character";
      characterElement.setAttribute("aria-hidden", "true");
      characterElement.textContent = character;
      associationLine.appendChild(characterElement);
    });

    heroTitle.append(universityLine, associationLine);
    appRoot.insertAdjacentElement("afterend", heroTitle);
    heroTitle.insertAdjacentElement("beforebegin", englishEyebrow);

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

    const backgroundTriangle = document.createElementNS(
      svgNamespace,
      "svg"
    );
    backgroundTriangle.setAttribute("class", "ccu-background-triangle");
    backgroundTriangle.setAttribute("preserveAspectRatio", "none");
    backgroundTriangle.setAttribute("aria-hidden", "true");
    backgroundTriangle.setAttribute("focusable", "false");

    const backgroundShadowBand = document.createElement("div");
    backgroundShadowBand.className = "ccu-background-shadow-band";
    backgroundShadowBand.setAttribute("aria-hidden", "true");

    const triangleDefinitions = document.createElementNS(
      svgNamespace,
      "defs"
    );
    const triangleFillGradient = document.createElementNS(
      svgNamespace,
      "linearGradient"
    );
    triangleFillGradient.id = "ccu-triangle-fill";
    triangleFillGradient.setAttribute("gradientUnits", "userSpaceOnUse");
    triangleFillGradient.setAttribute("x1", "0");
    triangleFillGradient.setAttribute("y1", "0");
    triangleFillGradient.setAttribute("x2", "0");
    triangleFillGradient.setAttribute("y2", "1000");

    [
      ["0%", "0.35"],
      ["100%", "0"],
    ].forEach(([offset, opacity]) => {
      const fillStop = document.createElementNS(svgNamespace, "stop");
      fillStop.setAttribute("offset", offset);
      fillStop.setAttribute("stop-color", "#ffffff");
      fillStop.setAttribute("stop-opacity", opacity);
      triangleFillGradient.appendChild(fillStop);
    });

    const triangleBandFill = document.createElementNS(svgNamespace, "path");
    triangleBandFill.setAttribute("class", "ccu-background-triangle-band");
    triangleBandFill.setAttribute("fill", "none");
    triangleBandFill.setAttribute("stroke", "url(#ccu-triangle-fill)");
    triangleBandFill.setAttribute("stroke-linecap", "butt");
    triangleBandFill.setAttribute("stroke-linejoin", "miter");
    triangleDefinitions.appendChild(triangleFillGradient);
    backgroundTriangle.append(triangleDefinitions, triangleBandFill);
    associationLogo.insertAdjacentElement("afterend", backgroundShadowBand);
    backgroundShadowBand.insertAdjacentElement("afterend", backgroundTriangle);

    const updateBackgroundTriangle = () => {
      const firstWord = englishEyebrow.firstElementChild;
      const lastWord = englishEyebrow.lastElementChild;
      if (!firstWord || !lastWord) {
        return;
      }

      const firstWordBounds = firstWord.getBoundingClientRect();
      const lastWordBounds = lastWord.getBoundingClientRect();
      const eyebrowBounds = englishEyebrow.getBoundingClientRect();
      const logoBounds = associationLogo.getBoundingClientRect();
      const width = window.innerWidth;
      const height = window.innerHeight;
      const guideY = eyebrowBounds.top + eyebrowBounds.height / 2;
      const apex = [logoBounds.left + logoBounds.width / 2, logoBounds.bottom];
      const extendToTop = (guideX) => [
        apex[0] + ((guideX - apex[0]) * -apex[1]) / (guideY - apex[1]),
        0,
      ];
      const leftTop = extendToTop(firstWordBounds.left);
      const rightTop = extendToTop(lastWordBounds.right);
      const bandWidth = Math.max(72, Math.min(width * 0.075, 170));

      const lineXAtY = (start, end, y) =>
        start[0] +
        ((end[0] - start[0]) * (y - start[1])) /
          (end[1] - start[1]);
      const diamondBounds = backgroundDiamond.getBoundingClientRect();
      const diamondCenter = [
        diamondBounds.left + diamondBounds.width / 2,
        diamondBounds.top + diamondBounds.height / 2,
      ];
      const innerDiamondOffset =
        (window.innerHeight / window.innerWidth) *
        (diamondBounds.width / 2);
      const innerDiamond = {
        top: [diamondCenter[0], diamondBounds.top],
        left: [diamondCenter[0] - innerDiamondOffset, diamondCenter[1]],
        right: [diamondCenter[0] + innerDiamondOffset, diamondCenter[1]],
        bottom: [diamondCenter[0], diamondBounds.bottom],
      };
      const boundsAtY = (y) => {
        const upperHalf = y <= diamondCenter[1];
        const squareLeft = lineXAtY(
          upperHalf ? innerDiamond.top : innerDiamond.left,
          upperHalf ? innerDiamond.left : innerDiamond.bottom,
          y
        );
        const squareRight = lineXAtY(
          upperHalf ? innerDiamond.top : innerDiamond.right,
          upperHalf ? innerDiamond.right : innerDiamond.bottom,
          y
        );
        const triangleLeft = lineXAtY(leftTop, apex, y);
        const triangleRight = lineXAtY(rightTop, apex, y);
        const left = Math.max(0, squareLeft, triangleLeft);
        const right = Math.min(width, squareRight, triangleRight);
        return left <= right
          ? [left, right]
          : [width / 2, width / 2];
      };
      const shadowBounds = backgroundShadowBand.getBoundingClientRect();
      const topShadowDepth = Math.max(28, Math.min(height * 0.04, 52));
      const bottomShadowDepth = Math.max(36, Math.min(height * 0.05, 64));
      const toPercent = (value) => `${((value / width) * 100).toFixed(3)}%`;
      const clipBetween = (startY, endY) => {
        const startBounds = boundsAtY(startY);
        const endBounds = boundsAtY(endY);
        return (
          `polygon(${toPercent(startBounds[0])} 0%, ` +
          `${toPercent(startBounds[1])} 0%, ` +
          `${toPercent(endBounds[1])} 100%, ` +
          `${toPercent(endBounds[0])} 100%)`
        );
      };

      backgroundShadowBand.style.setProperty(
        "--ccu-shadow-top-clip",
        clipBetween(shadowBounds.top - topShadowDepth, shadowBounds.top)
      );
      backgroundShadowBand.style.setProperty(
        "--ccu-shadow-bottom-clip",
        clipBetween(
          shadowBounds.bottom,
          shadowBounds.bottom + bottomShadowDepth
        )
      );

      backgroundTriangle.setAttribute("viewBox", `0 0 ${width} ${height}`);
      triangleFillGradient.setAttribute("y2", apex[1].toFixed(2));
      triangleBandFill.setAttribute("stroke-width", bandWidth.toFixed(2));
      triangleBandFill.setAttribute(
        "d",
        `M ${leftTop[0].toFixed(2)},0 ` +
          `L ${apex[0].toFixed(2)},${apex[1].toFixed(2)} ` +
          `L ${rightTop[0].toFixed(2)},0`
      );
    };

    window.requestAnimationFrame(updateBackgroundTriangle);
    window.addEventListener("resize", updateBackgroundTriangle, {
      passive: true,
    });
    associationLogo.addEventListener("load", updateBackgroundTriangle);
    document.fonts?.ready.then(updateBackgroundTriangle);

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
  document.addEventListener(
    "DOMContentLoaded",
    () => document.head.appendChild(themeLink),
    { once: true }
  );
})();
