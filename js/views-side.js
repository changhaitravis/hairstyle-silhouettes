// Side Profile inline SVG builder for all 85 hairstyles (viewBox 0 0 200 216)
(function () {
  const SIDE_HEAD = `
    <path class="sil-shoulders" d="M46 206 C50 184 62 175 72 168 L72 132 M154 206 C148 186 130 176 112 168 L110 144" />
    <path class="sil-head" d="M68 128 C58 118 55 96 58 76 C62 56 78 48 98 48 C114 48 124 58 127 72 C129 81 130 88 131 92 C135 97 140 101 139 105 C138 108 133 109 131 111 C132 114 133 117 131 119 C132 121 131 124 129 125 C128 134 124 143 115 145 C106 146 95 142 89 134 L72 132 Z" />
  `;

  const SIDE_EAR = `
    <path class="sil-ear" d="M88 94 C81 92 78 100 81 109 C83 114 89 114 91 108" />
    <path class="sil-detail" d="M86 98 C83 100 83 106 86 109" />
  `;

  // Cuts with notable left/right asymmetry get a Left / Right profile flip control
  window.ASYMMETRIC_SIDE_NOTES = {
    "asymmetric-pixie": {
      right: "Longer swooping side shown",
      left: "Shorter undercut side shown"
    },
    "soft-side-swept-pixie": {
      right: "Swept fringe side shown",
      left: "Shorter tucked side shown"
    },
    "undercut-pixie": {
      right: "Longer swept-over side shown",
      left: "Exposed undercut side shown"
    },
    "pixie-cut": {
      right: "Side-swept fringe profile",
      left: "Mirrored opposite side"
    },
    "tapered-pixie": {
      right: "Side-swept crown profile",
      left: "Mirrored opposite side"
    },
    "wedge-cut": {
      right: "Side-swept feathered profile",
      left: "Mirrored opposite side"
    },
    "feathered-short-crop": {
      right: "Swept side-fringe profile",
      left: "Mirrored opposite side"
    },
    "long-layers": {
      right: "Side-swept front layers",
      left: "Mirrored opposite side"
    },
    "side-part": {
      right: "Heavy swept side shown",
      left: "Deep part line side shown"
    },
    "chinese-business-crop": {
      right: "Swept volume side shown",
      left: "Clean part side shown"
    },
    "korean-dandy-cut": {
      right: "Swept fringe side shown",
      left: "Lighter tucked side shown"
    },
    "comma-hair": {
      right: "Signature curved comma strand",
      left: "Opposite swept side"
    },
    "two-block-cut": {
      right: "Full top overhang shown",
      left: "Mirrored opposite side"
    },
    "beehive": {
      right: "Side-swept retro fringe",
      left: "Mirrored opposite side"
    },
    "bouffant": {
      right: "Side-swept crown silhouette",
      left: "Mirrored opposite side"
    },
    "finger-waves": {
      right: "Deep side-parted S-waves",
      left: "Mirrored opposite side"
    }
  };

  function wrapSideSvg(label, inner, flipLeft) {
    const body = flipLeft ? `<g transform="translate(200,0) scale(-1,1)">${inner}</g>` : inner;
    return `<svg viewBox="0 0 200 216" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label} side profile silhouette">${body}</svg>`;
  }

  function sideProfileBody(item, flipLeft) {
    const id = item.id;
    const isAsymLeft = flipLeft && (id === "asymmetric-pixie" || id === "undercut-pixie" || id === "side-part" || id === "chinese-business-crop");

    // --- BESPOKE SIGNATURE OVERRIDES ---
    if (id === "beehive") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M62 118 C46 106 42 74 52 46 C60 22 78 14 96 16 C114 18 124 38 126 62 C128 70 131 74 126 78 C118 72 104 68 92 78 C84 86 84 96 86 102 C78 106 70 112 62 118 Z" /><path class="sil-detail" d="M56 64 C74 58 104 58 122 66 M58 46 C76 40 100 40 116 48 M68 30 C82 26 98 28 108 34 M72 100 C70 114 68 126 64 134" />`;
    }
    if (id === "bouffant") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M56 132 C42 122 38 92 48 64 C56 40 78 28 102 30 C122 32 132 50 132 68 C124 64 108 64 96 74 C86 82 84 96 85 112 C86 124 88 134 78 138 C68 142 60 138 56 132 Z" /><path class="sil-detail" d="M50 76 C68 62 104 54 128 62 M54 108 C64 120 76 124 82 118" />`;
    }
    if (id === "victory-rolls") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M58 134 C46 120 44 92 54 70 C62 50 80 42 102 42 C116 42 128 48 126 58 C118 58 104 62 96 74 C88 86 86 106 86 124 C86 136 74 146 64 144 C58 142 58 138 58 134 Z" /><path class="sil-hair" d="M108 42 C116 28 132 28 136 42 C139 54 130 66 118 62 C110 59 104 50 108 42 Z" /><path class="sil-detail" d="M118 40 C126 38 131 46 126 54 C122 58 116 55 116 49 M62 118 C64 130 72 136 80 132" />`;
    }
    if (id === "shuangji-twin-buns") {
      return `${SIDE_HEAD}${SIDE_EAR}<circle class="sil-hair" cx="68" cy="48" r="18" /><path class="sil-hair" d="M62 124 C50 112 46 86 52 64 C58 46 78 38 100 38 C118 38 130 50 132 68 C133 75 130 82 124 84 C118 74 106 66 94 74 C86 80 84 94 84 106 C76 112 68 118 62 124 Z" /><path class="sil-detail" d="M58 42 C66 48 76 48 80 42 M122 56 C125 66 126 74 125 82 M80 60 C72 68 68 78 66 92" />`;
    }
    if (id === "neo-chinese-hairpin") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M54 198 C46 172 44 138 48 104 C50 68 64 40 96 38 C118 38 130 52 131 70 C126 68 118 68 110 72 C100 78 96 92 94 114 C92 142 94 176 92 198 Z" /><circle class="sil-hair" cx="56" cy="82" r="14" /><path class="sil-detail-strong" d="M36 62 L78 102" /><circle class="sil-hair" cx="34" cy="60" r="3.5" /><path class="sil-detail" d="M72 90 C68 126 66 164 68 194 M84 98 C82 132 82 166 84 194" />`;
    }
    if (id === "chonmage-top-knot") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-shave" d="M62 118 C64 104 68 92 76 84 M68 124 C72 112 76 102 82 94" /><path class="sil-hair" d="M60 72 C62 50 78 38 100 40 C116 42 126 54 126 68 C114 66 96 68 82 78 C72 84 64 84 60 72 Z" /><path class="sil-hair" d="M58 56 C44 50 38 40 44 30 C52 22 68 30 74 44 C78 52 72 60 58 56 Z" /><path class="sil-detail" d="M76 48 C90 46 108 50 120 60" />`;
    }
    if (id === "half-up-top-knot") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M52 196 C46 168 46 134 50 102 C54 66 68 40 98 38 C118 38 128 50 128 66 C118 64 104 68 96 80 C90 90 88 108 88 134 C88 162 88 182 86 196 Z" /><circle class="sil-hair" cx="56" cy="54" r="14" /><path class="sil-detail" d="M68 62 C78 60 94 60 112 64 M70 116 C68 148 68 176 70 194" />`;
    }
    if (id === "hime-cut") {
      return `${SIDE_HEAD}<path class="sil-hair" d="M50 202 C46 164 46 116 50 82 C54 50 74 36 98 36 C118 36 130 50 132 72 L120 74 C116 74 112 74 108 76 L108 138 L92 138 L92 106 L88 198 Z" /><path class="sil-detail" d="M100 76 L100 136 M66 86 C62 126 62 168 64 198 M78 138 C76 162 76 184 76 198" />`;
    }
    if (id === "jellyfish-cut") {
      return `${SIDE_HEAD}<path class="sil-hair" d="M52 202 C48 172 48 142 54 118 L86 122 L88 202 Z" /><path class="sil-hair" d="M46 132 C42 104 44 68 58 48 C72 34 94 32 112 38 C126 44 132 58 133 74 L118 76 C108 78 102 88 102 104 L102 134 C82 138 62 136 46 132 Z" /><path class="sil-detail" d="M68 78 C66 98 66 118 68 132 M64 142 C64 166 64 186 66 200 M78 142 C78 166 78 186 80 200" />`;
    }
    if (id === "stacked-inverted-bob") {
      return `${SIDE_HEAD}<path class="sil-hair" d="M52 112 C42 94 44 64 58 48 C72 36 98 34 116 42 C126 48 130 62 128 74 C118 72 108 78 106 94 C105 114 106 136 108 152 C92 146 72 134 52 112 Z" /><path class="sil-detail" d="M50 96 C66 102 86 112 104 126 M52 80 C68 84 86 92 102 106 M58 64 C74 66 90 72 104 82" />`;
    }
    if (id === "wedge-cut") {
      return `${SIDE_HEAD}<path class="sil-hair" d="M54 118 C46 100 44 68 58 48 C72 34 96 34 114 42 C126 48 132 62 130 74 C122 70 110 74 102 84 C94 94 92 108 86 114 C74 120 62 124 54 118 Z" /><path class="sil-fade" d="M64 124 L74 126 M66 130 L74 131" /><path class="sil-detail" d="M56 88 C68 88 82 88 94 84 M60 72 C74 70 92 70 112 68" />`;
    }
    if (id === "a-line-bob") {
      return `${SIDE_HEAD}<path class="sil-hair" d="M52 128 C44 104 46 66 62 46 C78 32 104 34 120 46 C128 54 132 66 128 74 C118 74 110 82 110 100 C110 124 112 146 114 162 C92 152 70 142 52 128 Z" /><path class="sil-detail" d="M68 62 C64 88 64 114 66 132 M96 72 C96 102 98 132 100 152" />`;
    }
    if (id === "french-braid") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M54 126 C46 108 46 76 56 54 C68 38 92 34 112 42 C124 48 128 60 124 72 C110 66 96 68 86 78 C78 88 74 106 70 124 Z" /><path class="sil-hair" d="M54 118 L66 122 L62 198 L54 206 L48 196 Z" /><path class="sil-detail" d="M52 134 L62 142 M52 148 L62 156 M51 162 L61 170 M50 176 L60 184 M60 132 L50 140 M60 146 L50 154 M59 160 L49 168 M58 174 L48 182" />`;
    }
    if (id === "pompadour" || id === "japanese-regent") {
      const extrude = id === "japanese-regent" ? 16 : 8;
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M64 118 C66 104 70 94 78 86 M68 124 C70 112 74 102 82 94" /><path class="sil-hair" d="M58 84 C52 60 64 36 90 28 C114 20 ${136 + extrude} 26 ${138 + extrude} 44 C${140 + extrude} 58 130 68 118 68 C104 68 92 66 80 74 C70 80 62 88 58 84 Z" /><path class="sil-detail" d="M74 52 C92 40 116 36 ${130 + extrude} 44 M80 62 C98 52 118 50 128 56" />`;
    }
    if (id === "quiff") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M66 116 C68 104 72 94 80 86" /><path class="sil-hair" d="M60 84 C54 64 64 42 86 36 C106 30 128 24 134 40 C138 52 128 66 118 68 C104 70 92 68 80 76 C70 82 64 88 60 84 Z" /><path class="sil-detail" d="M76 58 C92 46 112 42 126 48 M84 44 C98 38 114 34 124 38" />`;
    }
    if (id === "mohawk") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-shave" d="M66 116 C68 98 76 80 90 70 M72 122 C74 104 82 88 94 78" /><path class="sil-hair" d="M56 124 L42 106 L52 88 L36 70 L56 54 L52 32 L74 36 L82 14 L98 28 L114 14 L120 38 L138 40 L126 58 L122 72 C108 62 88 62 74 74 C64 84 62 104 64 124 Z" /><path class="sil-detail" d="M68 48 L78 66 M92 34 L94 60 M112 36 L108 60" />`;
    }
    if (id === "faux-hawk") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M64 118 C68 100 76 86 88 76 M70 124 C74 108 82 94 92 84" /><path class="sil-hair" d="M58 84 C52 68 58 48 76 38 C94 28 116 24 128 38 C134 46 130 60 124 66 C110 64 94 66 82 74 C72 80 64 88 58 84 Z" /><path class="sil-detail" d="M76 52 L88 38 M94 46 L108 32 M112 46 L122 36" />`;
    }
    if (id === "mullet") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M58 192 C48 170 46 134 50 100 C54 64 68 42 96 38 C116 36 128 48 130 64 C132 70 130 74 124 76 L112 72 C104 70 96 72 88 78 C82 82 78 90 78 100 C78 124 80 156 82 186 L68 196 Z" /><path class="sil-detail" d="M66 116 C64 146 64 170 66 188 M72 132 C72 156 72 174 74 186 M80 56 C96 52 112 56 124 64" />`;
    }
    if (id === "asymmetric-pixie") {
      if (isAsymLeft) {
        return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M64 120 C66 102 72 86 84 78 M70 124 C72 108 78 94 88 86" /><path class="sil-hair" d="M58 86 C54 66 64 46 88 40 C108 36 126 48 128 66 C116 64 102 66 92 72 C78 78 66 86 58 86 Z" /><path class="sil-detail" d="M74 58 C92 50 110 52 122 58" />`;
      }
      return `${SIDE_HEAD}<path class="sil-hair" d="M54 118 C46 98 48 64 66 46 C84 32 112 36 128 54 C136 66 134 86 128 104 C122 118 112 126 100 124 C102 108 102 92 96 80 C86 88 78 102 72 118 Z" /><path class="sil-detail" d="M72 58 C94 60 114 74 124 98 M62 72 C78 76 92 86 100 102" />`;
    }
    if (id === "undercut-pixie") {
      if (isAsymLeft) {
        return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-shave" d="M64 120 C68 100 76 84 88 76 M70 124 C74 106 82 92 92 84" /><path class="sil-hair" d="M56 78 C56 54 74 38 100 38 C118 38 130 50 132 66 C118 62 100 62 84 70 C72 76 62 82 56 78 Z" /><path class="sil-detail" d="M72 56 C90 48 112 48 126 56" />`;
      }
      return `${SIDE_HEAD}<path class="sil-shave" d="M66 122 C68 110 72 100 78 92" /><path class="sil-hair" d="M54 102 C48 76 58 46 86 38 C112 32 132 48 134 72 C130 88 122 98 108 104 C98 92 86 86 72 96 C64 102 58 108 54 102 Z" /><path class="sil-detail" d="M70 60 C92 52 116 58 128 74 M62 76 C80 72 98 76 112 86" />`;
    }
    if (id === "classic-bowl-crop" || id === "kinoko-mash") {
      const shv = id === "classic-bowl-crop" ? `<path class="sil-shave" d="M66 120 L74 120 M68 126 L75 126" />` : "";
      return `${SIDE_HEAD}${shv}<path class="sil-hair" d="M48 104 C44 68 62 38 96 36 C122 36 134 52 134 76 L132 82 C110 82 88 84 72 96 C64 102 56 106 48 104 Z" /><path class="sil-detail" d="M74 44 C70 60 70 76 72 90 M98 40 C98 56 98 70 100 80 M118 46 C122 58 124 70 124 80" />`;
    }
    if (id === "bantu-knots") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-detail" d="M68 74 L96 72 M78 52 L92 106 M108 54 L112 84" /><circle class="sil-hair" cx="80" cy="46" r="10" /><circle class="sil-hair" cx="106" cy="44" r="10" /><circle class="sil-hair" cx="62" cy="70" r="10" /><circle class="sil-hair" cx="88" cy="74" r="10" /><circle class="sil-hair" cx="116" cy="68" r="9.5" /><circle class="sil-hair" cx="64" cy="100" r="9.5" /><circle class="sil-hair" cx="108" cy="96" r="8" />`;
    }
    if (id === "cornrows" || id === "flat-twists") {
      const styleLine = id === "flat-twists" ? "stroke-dasharray: 4 3;" : "";
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M60 120 C54 96 56 64 72 50 C88 38 112 40 124 54 C126 62 126 68 122 72 C108 66 94 68 84 78 C76 88 74 106 72 124 Z" /><path class="sil-detail-strong" style="${styleLine}" d="M70 54 C88 46 108 48 122 58 M62 68 C82 58 104 58 120 68 M58 84 C74 74 92 70 108 72 M58 100 C68 90 78 84 86 82 M58 114 C64 108 68 102 74 98" />`;
    }
    if (id === "box-braids" || id === "locs-dreadlocks" || id === "faux-locs") {
      const w = id === "locs-dreadlocks" ? 5.2 : (id === "faux-locs" ? 4.8 : 3.8);
      const strands = [];
      for (let i = 0; i < 8; i++) {
        const x = 52 + i * 8.5;
        const topY = i < 2 ? 78 : (i < 5 ? 48 : 54);
        const endY = 198 + (i % 3) * 4;
        const curve = i < 4 ? -6 : 6;
        strands.push(`<path class="sil-hair" style="stroke-width:${w * 0.45};" d="M${x} ${topY} C${x + curve} 110 ${x - curve} 156 ${x + curve * 0.4} ${endY}" />`);
      }
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M52 108 C48 76 58 44 92 38 C116 36 128 50 130 68 C122 66 112 68 104 74 C92 84 86 102 84 126 Z" />${strands.join("")}`;
    }
    if (id === "full-afro") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M56 138 C32 132 22 102 28 72 C34 38 64 14 98 16 C128 18 144 40 138 64 C132 68 124 66 116 70 C102 76 94 94 90 116 C86 134 72 142 56 138 Z" /><path class="sil-detail" d="M40 62 C36 74 38 88 44 98 M62 32 C72 26 84 26 94 30 M112 28 C122 32 128 40 130 50 M42 110 C48 120 58 126 68 126" />`;
    }
    if (id === "tapered-afro") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M64 122 C66 108 70 96 78 88 M70 126 C72 114 76 104 82 96" /><path class="sil-hair" d="M58 96 C44 82 44 52 62 36 C78 22 106 20 124 34 C134 42 136 56 130 66 C116 64 100 66 86 76 C74 84 64 96 58 96 Z" /><path class="sil-detail" d="M58 58 C62 46 72 38 84 36 M100 32 C112 32 120 38 124 46" />`;
    }
    if (id === "curly-taper-fade") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M64 120 C68 104 74 92 84 84 M70 124 C74 110 80 98 88 90" /><path class="sil-hair" d="M58 84 C52 66 60 44 80 36 C98 28 120 32 128 48 C132 56 128 66 122 68 C108 64 92 66 78 76 C68 82 62 88 58 84 Z" /><path class="sil-detail" d="M68 58 C72 52 78 52 80 58 M88 46 C94 40 100 42 102 48 M110 44 C116 40 122 44 122 50" />`;
    }
    if (id === "short-curly-pixie") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M66 122 C68 110 72 100 78 94" /><path class="sil-hair" d="M56 106 C44 92 46 62 62 44 C78 28 106 28 124 42 C134 50 136 66 128 74 C116 68 102 70 92 78 C82 86 78 98 72 108 Z" /><path class="sil-detail" d="M56 76 C58 68 64 66 68 72 M72 52 C78 44 86 44 88 52 M98 44 C104 38 112 40 114 48 M118 54 C124 52 128 58 124 64" />`;
    }

    // --- ARCHETYPE FALLBACKS BY ATTRIBUTES ---
    const isShort = item.lengthGroup === "Short";
    const isLong = item.lengthGroup === "Long";
    const isMen = item.category === "Men" || item.gender === "Men";
    const isCurly = item.category === "Curly & Textured" || (item.hairTypes || []).includes("Curly") || (item.hairTypes || []).includes("Coily / Protective");
    const isFade = item.sideStyle === "Skin Fade" || item.sideStyle === "Undercut";
    const isTaper = item.sideStyle === "Taper";
    const hasBluntBangs = item.bangs === "Blunt";
    const hasCurtain = item.bangs === "Curtain" || item.bangs === "Wispy/See-through" || item.bangs === "Side-swept";

    if (id === "buzz-cut") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M62 118 C58 96 60 66 76 54 C92 42 116 44 126 60 M66 106 C64 88 68 68 82 58 C96 48 114 50 122 64" /><path class="sil-detail" d="M62 120 C56 96 58 66 74 52 C92 38 118 44 127 64 C116 62 104 64 96 72 C88 80 86 92 84 102 C78 106 70 114 62 120 Z" />`;
    }
    if (id === "skin-fade" || id === "drop-fade") {
      const dropCurve = id === "drop-fade" ? "M60 114 C64 92 72 78 88 70" : "M62 96 C78 82 98 76 122 72";
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="${dropCurve} M68 118 C74 104 82 94 94 86" /><path class="sil-hair" d="M60 88 C58 64 72 44 98 42 C118 40 130 50 130 64 C116 62 100 62 86 70 C74 78 66 88 60 88 Z" /><path class="sil-detail" d="M74 56 C92 50 110 50 124 58" />`;
    }
    if (id === "french-crop" || id === "textured-crop" || id === "caesar-cut") {
      const tex = id === "textured-crop" ? "M82 54 L94 46 M100 50 L114 44 M116 54 L128 52" : "M76 54 C96 48 116 52 132 62";
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-fade" d="M64 118 C68 100 76 86 88 78 M70 122 C74 106 82 94 92 86" /><path class="sil-hair" d="M60 88 C56 64 70 42 98 40 C120 38 134 52 134 72 L120 72 C106 68 90 68 78 78 C68 86 64 92 60 88 Z" /><path class="sil-detail" d="${tex}" />`;
    }
    if (id === "slick-back") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-shave" d="M64 118 C68 100 76 86 86 78" /><path class="sil-hair" d="M52 100 C46 74 58 44 88 38 C112 34 126 44 128 58 C112 56 96 58 84 68 C72 78 64 92 52 100 Z" /><path class="sil-detail" d="M56 76 C74 58 98 48 122 50 M54 88 C72 70 96 60 120 58" />`;
    }
    if (isMen && isShort) {
      const sideMark = isFade
        ? `<path class="sil-fade" d="M64 118 C68 100 76 86 88 78" />`
        : (isTaper ? `<path class="sil-fade" d="M66 122 C68 112 72 104 78 96" />` : "");
      const fringe = id === "comma-hair"
        ? `C134 58 138 78 128 90 C126 80 122 72 114 70`
        : (hasBluntBangs ? `L134 74 L120 74` : `C132 58 130 70 122 72`);
      return `${SIDE_HEAD}${SIDE_EAR}${sideMark}<path class="sil-hair" d="M60 96 C54 68 68 42 98 40 C118 38 130 48 ${fringe} C106 64 90 66 78 78 C68 88 64 98 60 96 Z" /><path class="sil-detail" d="M74 56 C92 50 112 52 124 62 M68 72 C82 64 98 64 114 68" />`;
    }
    if (isMen || id === "bro-flow" || id === "korean-leaf-cut" || id === "two-block-cut") {
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M50 144 C44 118 46 78 60 54 C74 36 98 34 118 44 C128 50 134 62 132 76 C122 72 110 74 102 84 C94 94 90 112 88 134 C76 142 62 146 50 144 Z" /><path class="sil-detail" d="M62 84 C58 106 58 126 62 138 M78 62 C94 58 112 62 124 72 M76 100 C74 118 76 132 80 140" />`;
    }

    if (isCurly) {
      const botY = isLong ? 200 : (isShort ? 124 : 162);
      return `${SIDE_HEAD}${SIDE_EAR}<path class="sil-hair" d="M48 ${botY} C30 ${botY - 26} 30 96 44 66 C56 40 80 30 106 34 C124 38 134 52 132 72 C122 68 110 70 102 80 C94 90 92 114 92 ${botY - 6} Z" /><path class="sil-detail" d="M48 76 C40 86 42 98 50 104 M44 112 C38 122 40 134 48 140 ${isLong ? "M46 148 C40 160 42 174 52 180 M66 146 C60 160 64 176 74 182" : ""} M66 56 C74 48 86 48 92 56" />`;
    }

    if (isShort) {
      const isPixie = id.includes("pixie") || id === "feathered-short-crop";
      if (isPixie) {
        const taper = `<path class="sil-fade" d="M64 122 C66 112 70 102 76 96" />`;
        const bang = hasCurtain
          ? `C132 58 136 74 128 88 C122 80 116 74 108 74`
          : `C130 56 128 68 120 72`;
        return `${SIDE_HEAD}${SIDE_EAR}${taper}<path class="sil-hair" d="M56 108 C48 88 52 58 68 44 C84 32 110 34 124 48 ${bang} C98 68 88 76 82 94 C76 108 66 114 56 108 Z" /><path class="sil-detail" d="M68 62 C82 56 98 56 114 64 M64 78 C74 74 84 74 92 78 M58 92 L70 90" />`;
      }
      const backLen = id === "short-layered-shag" ? 156 : (id === "bixie" ? 148 : 142);
      const frontLen = id === "short-box-bob" || id === "chin-length-blunt-bob" || id === "italian-bob" ? 146 : 138;
      const bangPath = hasBluntBangs ? `L134 76 L118 76` : (hasCurtain ? `C132 62 132 76 124 88 C118 82 114 78 108 82` : `C128 62 122 72 114 78`);
      const waveDetail = id === "finger-waves"
        ? `M66 64 C78 72 78 86 68 94 C58 102 60 118 72 126 M96 66 C106 74 104 88 96 98`
        : `M64 74 C60 98 60 118 64 134 M88 72 C88 98 90 120 94 136`;
      const extraVolume = id === "italian-bob" ? 6 : 0;
      return `${SIDE_HEAD}<path class="sil-hair" d="M${48 - extraVolume} ${backLen} C42 114 44 68 62 46 C78 32 106 34 122 46 C128 52 132 60 ${bangPath} C106 94 106 122 ${108 + extraVolume * 0.4} ${frontLen} C88 144 66 144 ${48 - extraVolume} ${backLen} Z" /><path class="sil-detail" d="${waveDetail}" />`;
    }

    const bottomY = isLong ? 200 : 162;
    const widthBoost = id.includes("wolf") || id.includes("shag") || id.includes("butterfly") || id.includes("feather") ? 6 : 0;
    const bangStr = hasBluntBangs
      ? `L134 76 L118 76`
      : (hasCurtain ? `C132 60 132 76 124 90 C116 84 110 80 104 86` : `C128 60 122 70 114 76`);
    const flipOut = id === "pageboy"
      ? `C96 ${bottomY + 4} 68 ${bottomY + 2} 58 ${bottomY - 6}`
      : (id.includes("wolf") || id.includes("shag") || id.includes("butterfly")
        ? `C88 ${bottomY - 2} 62 ${bottomY + 2} 42 ${bottomY - 8}`
        : `C82 ${bottomY} 62 ${bottomY} 48 ${bottomY - 2}`);
    const layerLines = widthBoost > 0
      ? `M58 84 C48 112 46 138 42 162 M68 96 C62 128 58 158 56 184 M92 92 C92 124 94 152 98 178`
      : `M66 78 C62 118 62 154 64 ${bottomY - 8} M88 86 C88 122 90 156 92 ${bottomY - 8}`;

    return `${SIDE_HEAD}<path class="sil-hair" d="M${48 - widthBoost} ${bottomY - 2} C${42 - widthBoost * 0.5} 144 44 82 58 52 C72 34 102 34 120 46 C128 52 132 60 ${bangStr} C104 102 104 146 106 ${bottomY - 4} ${flipOut} Z" /><path class="sil-detail" d="${layerLines}" />`;
  }

  window.getSideViewSvg = function (item, direction) {
    const flipLeft = direction === "left";
    return wrapSideSvg(item.name, sideProfileBody(item, flipLeft), flipLeft);
  };
})();
