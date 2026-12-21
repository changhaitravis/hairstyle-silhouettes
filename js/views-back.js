// Back View inline SVG builder for all 85 hairstyles (viewBox 0 0 200 216)
(function () {
  const BACK_HEAD = `
    <path class="sil-shoulders" d="M40 206 C46 184 68 175 84 168 L84 144 M160 206 C154 184 132 175 116 168 L116 144" />
    <path class="sil-head" d="M68 96 C68 62 82 48 100 48 C118 48 132 62 132 96 C132 126 118 146 100 146 C82 146 68 126 68 96 Z" />
  `;

  const BACK_EARS = `
    <path class="sil-ear" d="M68 93 C61 92 60 110 69 113" />
    <path class="sil-ear" d="M132 93 C139 92 140 110 131 113" />
  `;

  function wrapBackSvg(label, inner) {
    return `<svg viewBox="0 0 200 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label} back view silhouette">${inner}</svg>`;
  }

  function backViewBody(item) {
    const id = item.id;

    // --- BESPOKE SIGNATURE OVERRIDES ---
    if (id === "beehive") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M66 124 C56 106 54 68 64 38 C72 16 86 10 100 10 C114 10 128 16 136 38 C146 68 144 106 134 124 C122 132 78 132 66 124 Z" /><path class="sil-detail" d="M68 62 C86 56 114 56 132 62 M68 42 C86 36 114 36 132 42 M74 26 C88 22 112 22 126 26 M82 124 C86 114 114 114 118 124" />`;
    }
    if (id === "bouffant") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M58 138 C46 118 46 72 60 44 C72 26 86 24 100 24 C114 24 128 26 140 44 C154 72 154 118 142 138 C126 146 74 146 58 138 Z" /><path class="sil-detail" d="M60 72 C84 62 116 62 140 72 M66 118 C86 130 114 130 134 118" />`;
    }
    if (id === "victory-rolls") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M60 144 C50 124 52 78 64 52 C74 36 88 34 100 34 C112 34 126 36 136 52 C148 78 150 124 140 144 C126 154 74 154 60 144 Z" /><path class="sil-detail" d="M66 122 C74 142 90 148 100 144 C110 148 126 142 134 122 M84 44 C82 72 82 96 84 118 M116 44 C118 72 118 96 116 118" />`;
    }
    if (id === "shuangji-twin-buns") {
      return `${BACK_HEAD}${BACK_EARS}<circle class="sil-hair" cx="56" cy="54" r="19" /><circle class="sil-hair" cx="144" cy="54" r="19" /><path class="sil-hair" d="M66 122 C60 98 62 62 76 46 C86 38 114 38 124 46 C138 62 140 98 134 122 C118 128 82 128 66 122 Z" /><path class="sil-detail" d="M100 40 L100 126 M48 48 C54 42 64 44 64 52 M152 48 C146 42 136 44 136 52" />`;
    }
    if (id === "neo-chinese-hairpin") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M54 202 C48 164 50 112 56 76 C62 46 80 34 100 34 C120 34 138 46 144 76 C150 112 152 164 146 202 Z" /><circle class="sil-hair" cx="100" cy="86" r="17" /><path class="sil-detail-strong" d="M62 104 L138 66" /><circle class="sil-hair" cx="142" cy="64" r="4" /><path class="sil-detail" d="M72 118 C68 148 68 176 70 198 M100 106 L100 198 M128 118 C132 148 132 176 130 198" />`;
    }
    if (id === "chonmage-top-knot") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-shave" d="M70 128 L130 128 M74 136 L126 136" /><path class="sil-hair" d="M66 96 C64 64 78 40 100 40 C122 40 136 64 134 96 C122 104 78 104 66 96 Z" /><circle class="sil-hair" cx="100" cy="40" r="14" /><path class="sil-detail" d="M84 52 L100 84 L116 52 M88 40 C94 34 106 34 112 40" />`;
    }
    if (id === "half-up-top-knot") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M54 202 C48 164 50 110 56 76 C62 46 80 34 100 34 C120 34 138 46 144 76 C150 110 152 164 146 202 Z" /><circle class="sil-hair" cx="100" cy="52" r="14" /><path class="sil-detail" d="M76 60 L124 60 M72 106 C68 144 68 174 70 198 M100 92 L100 198 M128 106 C132 144 132 174 130 198" />`;
    }
    if (id === "french-braid") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M64 126 C56 100 58 58 74 42 C86 34 114 34 126 42 C142 58 144 100 136 126 Z" /><path class="sil-hair" d="M88 54 L112 54 L108 198 L100 208 L92 198 Z" /><path class="sil-detail" d="M90 66 L108 78 M110 66 L92 78 M90 88 L108 100 M110 88 L92 100 M91 112 L107 124 M109 112 L93 124 M92 136 L106 148 M108 136 L94 148 M93 160 L106 172 M107 160 L94 172 M94 182 L105 192" />`;
    }
    if (id === "stacked-inverted-bob") {
      return `${BACK_HEAD}<path class="sil-hair" d="M56 132 C46 104 48 56 72 38 C86 30 114 30 128 38 C152 56 154 104 144 132 C126 146 74 146 56 132 Z" /><path class="sil-fade" d="M80 144 L120 144 M84 150 L116 150" /><path class="sil-detail" d="M64 116 C82 126 118 126 136 116 M62 98 C82 106 118 106 138 98 M66 80 C84 86 116 86 134 80 M100 34 L100 126" />`;
    }
    if (id === "wedge-cut") {
      return `${BACK_HEAD}<path class="sil-hair" d="M56 118 C48 92 52 52 74 36 C88 30 112 30 126 36 C148 52 152 92 144 118 C130 132 70 132 56 118 Z" /><path class="sil-fade" d="M78 132 L122 132 M82 138 L118 138" /><path class="sil-detail" d="M64 98 C82 110 118 110 136 98 M68 80 C86 88 114 88 132 80" />`;
    }
    if (id === "a-line-bob") {
      return `${BACK_HEAD}<path class="sil-hair" d="M50 154 C46 122 48 64 68 42 C82 32 118 32 132 42 C152 64 154 122 150 154 C132 142 68 142 50 154 Z" /><path class="sil-detail" d="M68 62 C64 96 64 124 62 146 M100 36 L100 142 M132 62 C136 96 136 124 138 146" />`;
    }
    if (id === "hime-cut") {
      return `${BACK_HEAD}<path class="sil-hair" d="M52 202 C48 160 50 96 56 62 C62 40 80 32 100 32 C120 32 138 40 144 62 C150 96 152 160 148 202 Z" /><path class="sil-detail" d="M68 74 L68 198 M100 34 L100 200 M132 74 L132 198 M54 192 L146 192" />`;
    }
    if (id === "jellyfish-cut") {
      return `${BACK_HEAD}<path class="sil-hair" d="M60 202 C56 174 58 148 62 130 L138 130 C142 148 144 174 140 202 Z" /><path class="sil-hair" d="M46 136 C42 104 46 60 66 40 C80 30 120 30 134 40 C154 60 158 104 154 136 Z" /><path class="sil-detail" d="M74 62 L74 132 M100 34 L100 132 M126 62 L126 132 M82 142 L82 200 M118 142 L118 200" />`;
    }
    if (id === "mohawk") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-shave" d="M70 96 L84 96 M70 110 L84 110 M116 96 L130 96 M116 110 L130 110" /><path class="sil-hair" d="M84 136 L86 44 L94 24 L100 12 L106 24 L114 44 L116 136 Z" /><path class="sil-detail" d="M100 24 L100 132" />`;
    }
    if (id === "faux-hawk") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-fade" d="M70 114 L86 114 M72 124 L86 124 M114 114 L130 114 M114 124 L128 124" /><path class="sil-hair" d="M74 92 C74 58 84 30 100 26 C116 30 126 58 126 92 C116 116 110 132 100 134 C90 132 84 116 74 92 Z" /><path class="sil-detail" d="M100 30 L100 128 M86 58 L98 44 M114 58 L102 44" />`;
    }
    if (id === "mullet") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M62 198 C56 172 58 134 62 106 C64 76 68 48 84 36 C96 30 104 30 116 36 C132 48 136 76 138 106 C142 134 144 172 138 198 L122 190 L110 202 L100 192 L90 202 L78 190 Z" /><path class="sil-detail" d="M74 108 L72 184 M100 84 L100 188 M126 108 L128 184" />`;
    }
    if (id === "drop-fade" || id === "skin-fade") {
      const curve = id === "drop-fade" ? "M68 96 Q100 132 132 96" : "M68 98 L132 98";
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-fade" d="${curve} M72 114 Q100 138 128 114 M78 126 L122 126" /><path class="sil-hair" d="M68 96 C66 62 80 40 100 40 C120 40 134 62 132 96 Q100 ${id === "drop-fade" ? "118" : "98"} 68 96 Z" /><path class="sil-detail" d="M84 54 L84 94 M100 44 L100 96 M116 54 L116 94" />`;
    }
    if (id === "bantu-knots") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-detail" d="M70 76 L130 76 M74 104 L126 104 M100 44 L100 132" /><circle class="sil-hair" cx="80" cy="48" r="10" /><circle class="sil-hair" cx="120" cy="48" r="10" /><circle class="sil-hair" cx="68" cy="76" r="10" /><circle class="sil-hair" cx="100" cy="74" r="10.5" /><circle class="sil-hair" cx="132" cy="76" r="10" /><circle class="sil-hair" cx="76" cy="108" r="9.5" /><circle class="sil-hair" cx="100" cy="112" r="9.5" /><circle class="sil-hair" cx="124" cy="108" r="9.5" />`;
    }
    if (id === "cornrows" || id === "flat-twists") {
      const dash = id === "flat-twists" ? "stroke-dasharray: 4 3;" : "";
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M66 128 C60 96 64 56 82 42 C94 34 106 34 118 42 C136 56 140 96 134 128 Z" /><path class="sil-detail-strong" style="${dash}" d="M76 52 L74 128 M88 44 L88 130 M100 40 L100 130 M112 44 L112 130 M124 52 L126 128" />`;
    }
    if (id === "box-braids" || id === "locs-dreadlocks" || id === "faux-locs" || id === "two-strand-twists") {
      const count = id === "two-strand-twists" ? 9 : 11;
      const endY = id === "two-strand-twists" ? 168 : 204;
      const w = id === "locs-dreadlocks" ? 2.8 : (id === "faux-locs" ? 2.5 : 2.1);
      const strands = [];
      for (let i = 0; i < count; i++) {
        const x = 58 + (i * 84) / (count - 1);
        const topY = Math.abs(x - 100) > 30 ? 72 : 44;
        const dx = (i % 2 === 0 ? -2.5 : 2.5);
        strands.push(`<path class="sil-hair" style="stroke-width:${w};" d="M${x} ${topY} C${x + dx} 112 ${x - dx} 152 ${x + dx * 0.5} ${endY - (i % 3) * 4}" />`);
      }
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M62 110 C56 76 68 40 100 38 C132 40 144 76 138 110 Z" />${strands.join("")}`;
    }
    if (id === "full-afro") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M56 142 C24 134 18 88 30 56 C44 22 72 14 100 14 C128 14 156 22 170 56 C182 88 176 134 144 142 C126 148 74 148 56 142 Z" /><path class="sil-detail" d="M40 62 C36 74 40 88 46 96 M160 62 C164 74 160 88 154 96 M76 28 C88 22 112 22 124 28 M62 126 C82 134 118 134 138 126" />`;
    }
    if (id === "tapered-afro") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-fade" d="M74 128 L126 128 M78 136 L122 136" /><path class="sil-hair" d="M60 106 C42 84 44 46 66 30 C82 18 118 18 134 30 C156 46 158 84 140 106 C126 120 74 120 60 106 Z" /><path class="sil-detail" d="M64 56 C76 40 124 40 136 56" />`;
    }
    if (id === "curly-taper-fade") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-fade" d="M72 118 L128 118 M76 128 L124 128 M80 136 L120 136" /><path class="sil-hair" d="M62 96 C54 70 64 38 100 32 C136 38 146 70 138 96 C122 108 78 108 62 96 Z" /><path class="sil-detail" d="M74 56 C80 48 88 48 90 56 M102 48 C108 42 116 44 118 52 M84 78 C92 70 108 70 116 78" />`;
    }
    if (id === "short-curly-pixie") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-fade" d="M78 130 L122 130 M82 136 L118 136" /><path class="sil-hair" d="M60 112 C48 88 52 50 74 34 C88 26 112 26 126 34 C148 50 152 88 140 112 C126 124 74 124 60 112 Z" /><path class="sil-detail" d="M68 62 C74 54 82 54 86 62 M98 48 C104 42 112 44 114 52 M118 62 C124 56 130 60 128 68 M84 96 C92 88 108 88 116 96" />`;
    }
    if (id === "classic-bowl-crop" || id === "kinoko-mash") {
      const shv = id === "classic-bowl-crop" ? `<path class="sil-shave" d="M78 124 L122 124 M80 132 L120 132" />` : "";
      return `${BACK_HEAD}${shv}<path class="sil-hair" d="M54 112 C48 76 62 36 100 34 C138 36 152 76 146 112 Z" /><path class="sil-detail" d="M76 48 L74 108 M100 36 L100 110 M124 48 L126 108" />`;
    }
    if (id === "buzz-cut") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-fade" d="M70 100 C70 68 82 50 100 50 C118 50 130 68 130 100 M74 118 L126 118 M78 128 L122 128" /><path class="sil-detail" d="M68 96 C68 62 82 48 100 48 C118 48 132 62 132 96 L130 124 L70 124 Z" />`;
    }

    const isShort = item.lengthGroup === "Short";
    const isLong = item.lengthGroup === "Long";
    const isMen = item.category === "Men" || item.gender === "Men";
    const isCurly = item.category === "Curly & Textured" || (item.hairTypes || []).includes("Curly") || (item.hairTypes || []).includes("Coily / Protective");
    const isFade = item.sideStyle === "Skin Fade" || item.sideStyle === "Undercut";
    const isTaper = item.sideStyle === "Taper";

    if (isMen && isShort) {
      const fadeMark = isFade
        ? `<path class="sil-fade" d="M72 110 L128 110 M74 120 L126 120 M78 130 L122 130" />`
        : (isTaper ? `<path class="sil-fade" d="M76 122 L124 122 M80 130 L120 130" />` : "");
      return `${BACK_HEAD}${BACK_EARS}${fadeMark}<path class="sil-hair" d="M66 106 C64 70 76 40 100 38 C124 40 136 70 134 106 C122 114 78 114 66 106 Z" /><path class="sil-detail" d="M84 52 L84 106 M100 42 L100 108 M116 52 L116 106" />`;
    }
    if (isMen || id === "bro-flow" || id === "korean-leaf-cut" || id === "two-block-cut") {
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M58 148 C54 114 58 64 74 44 C86 34 114 34 126 44 C142 64 146 114 142 148 C124 142 76 142 58 148 Z" /><path class="sil-detail" d="M78 58 L76 140 M100 38 L100 140 M122 58 L124 140" />`;
    }

    if (isCurly) {
      const botY = isLong ? 202 : (isShort ? 132 : 168);
      return `${BACK_HEAD}${BACK_EARS}<path class="sil-hair" d="M50 ${botY} C32 ${botY - 30} 36 86 52 54 C66 32 84 28 100 28 C116 28 134 32 148 54 C164 86 168 ${botY - 30} 150 ${botY} C126 ${botY + 4} 74 ${botY + 4} 50 ${botY} Z" /><path class="sil-detail" d="M60 88 C52 104 54 120 64 128 M140 88 C148 104 146 120 136 128 M100 36 L100 ${botY - 12} ${isLong ? "M68 138 C58 156 62 178 72 192 M132 138 C142 156 138 178 128 192" : ""}" />`;
    }

    if (isShort) {
      const isPixie = id.includes("pixie") || id === "feathered-short-crop";
      if (isPixie) {
        return `${BACK_HEAD}${BACK_EARS}<path class="sil-fade" d="M78 128 L122 128 M82 135 L118 135" /><path class="sil-hair" d="M62 114 C56 86 60 50 78 36 C90 30 110 30 122 36 C140 50 144 86 138 114 C122 124 78 124 62 114 Z" /><path class="sil-detail" d="M80 62 L84 114 M100 36 L100 118 M120 62 L116 114" />`;
      }
      const botY = id === "short-layered-shag" ? 156 : 144;
      const vol = id === "italian-bob" ? 6 : 0;
      return `${BACK_HEAD}<path class="sil-hair" d="M${48 - vol} ${botY} C${42 - vol} 110 48 58 68 38 C82 30 118 30 132 38 C152 58 ${158 + vol} 110 ${152 + vol} ${botY} Z" /><path class="sil-detail" d="M70 62 C68 96 68 120 70 ${botY - 6} M100 34 L100 ${botY - 4} M130 62 C132 96 132 120 130 ${botY - 6}" />`;
    }

    const botY = isLong ? 202 : 164;
    const widthBoost = id.includes("wolf") || id.includes("shag") || id.includes("butterfly") || id.includes("feather") ? 6 : 0;
    const flip = id === "pageboy"
      ? `C128 ${botY + 6} 72 ${botY + 6} 52 ${botY - 4}`
      : (widthBoost > 0
        ? `C126 ${botY - 2} 74 ${botY - 2} ${46 - widthBoost} ${botY - 6}`
        : `L${48 - widthBoost} ${botY}`);
    const vLayers = id.includes("butterfly") || id.includes("long-layers") || id.includes("chinese-feather-cut")
      ? `M64 138 Q100 158 136 138 M58 164 Q100 184 142 164`
      : `M68 78 C66 122 66 158 68 ${botY - 6} M100 34 L100 ${botY - 4} M132 78 C134 122 134 158 132 ${botY - 6}`;
    return `${BACK_HEAD}<path class="sil-hair" d="M${48 - widthBoost} ${botY - 2} C${42 - widthBoost} 142 46 74 64 46 C78 32 122 32 136 46 C154 74 ${158 + widthBoost} 142 ${152 + widthBoost} ${botY - 2} ${flip} Z" /><path class="sil-detail" d="${vLayers}" />`;
  }

  window.getBackViewSvg = function (item) {
    return wrapBackSvg(item.name, backViewBody(item));
  };
})();
