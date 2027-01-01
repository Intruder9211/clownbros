"use client";
import * as React from "react";

const { sin, cos, PI } = Math;
function ease(t: number, a: number, b: number) {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

function animate(root: SVGSVGElement) {
  const part = (name: string) =>
    root.querySelector<SVGElement>('[data-part="' + name + '"]')!;
  const phone = part("phone"),
    arm = part("arm"),
    tap = part("tap"),
    face = part("face"),
    eyes = part("eyes"),
    gaze = part("gaze"),
    mouth = part("mouth"),
    bubble = part("bubble"),
    tail = part("tail"),
    wave = part("wave"),
    torso = part("torso");
  const move = (el: SVGElement, value: string) =>
    el.setAttribute("transform", value);
  function draw(t: number) {
    const lift = ease(t, 2.6, 3.72) - ease(t, 8.6, 9.88);
    const looking = ease(t, 2.35, 3.35) - ease(t, 8.42, 9.48);
    const talking = ease(t, 4.35, 4.6) - ease(t, 8, 8.35);
    const breath = sin(t * PI * 0.4),
      nod = sin(5 * t) * talking;
    const dip = breath * 1.25 + nod * 0.75;
    move(torso, "translate(0 " + breath * 1.3 + ")");
    move(
      face,
      `translate(0 ${dip + 4 * (1 - looking)}) rotate(${-5 * looking + nod} 140 117)`,
    );
    move(tail, `rotate(${4 * breath + 3 * looking} 179 71)`);
    const blink = Math.max(
      ...[1.26, 2.95, 5.67, 7.96, 9.28].map((s) =>
        Math.exp(-(((t - s) / 0.065) ** 2)),
      ),
    );
    move(
      eyes,
      `translate(0 106) scale(1 ${1 - 0.97 * blink}) translate(0 -106)`,
    );
    move(
      gaze,
      `translate(${-1.5 + looking * (2 + sin(t * 2))} ${1.8 - 1.75 * looking})`,
    );
    const speech =
      talking *
      (0.5 + 0.5 * sin(t * 17 + sin(t * 7))) *
      (0.55 + 0.45 * cos(t * 4));
    mouth.setAttribute(
      "d",
      `M129 134 Q140 139 151 133 Q141 ${141 + 14 * speech} 129 134`,
    );

    // One rigid handset and grip travel along an arc. The forearm ends at the wrist.
    const x = 125 - 40 * lift - 23 * sin(PI * lift),
      y = 197 - 88 * lift + dip * lift;
    const angle = -6 - 10 * lift - 11 * sin(PI * lift);
    move(phone, `translate(${x} ${y}) rotate(${angle})`);
    const a = (angle * PI) / 180,
      wx = x - 13 * cos(a) - 30 * sin(a),
      wy = y - 13 * sin(a) + 30 * cos(a);
    arm.setAttribute(
      "d",
      `M53 265 Q${56 + 20 * (1 - lift)} ${wy + 42} ${wx - 10} ${wy - 5} l21 3 Q${wx - 4} ${wy + 43} 91 265Z`,
    );
    const rest = ease(t, 2.19, 2.98) - ease(t, 9.38, 10);
    const press = Math.max(
      ...[0.26, 0.68, 1.08, 1.64, 2.06].map((s) =>
        Math.exp(-(((t - s) / 0.105) ** 2)),
      ),
    );
    move(
      tap,
      `translate(${rest * 35 - press * 8} ${rest * 87 + press * 3 + sin(t * 6) * 3})`,
    );
    const call = ease(t, 3.45, 3.95) - ease(t, 8.21, 8.64);
    bubble.style.opacity = String(call);
    move(bubble, `translate(0 ${(1 - call) * 8})`);
    wave.style.opacity = String(call * (0.55 + 0.4 * sin(t * 6)));
    move(wave, `translate(${sin(t * 6) * 2} 0)`);
  }
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    visible = true,
    elapsed = 0,
    last = 0;
  function tick(now: number) {
    if (last) elapsed += Math.min(100, now - last);
    last = now;
    draw((elapsed % 10000) / 1000);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (motion.matches) draw(5);
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(root);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  draw(0);
  sync();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    motion.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
  };
}

export function GirlOnPhone({ className = "" }: { className?: string }) {
  const ref = React.useRef<SVGSVGElement>(null);
  const id = "girl" + React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const paint = (name: string) => "url(#" + id + name + ")";
  React.useEffect(() => {
    if (ref.current) return animate(ref.current);
  }, []);
  const skin = paint("skin"),
    hair = paint("hair"),
    blue = paint("blue");
  return (
    <svg
      ref={ref}
      className={className}
      viewBox="0 0 280 250"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        {Object.entries({
          skin: ["#ffe0bd", "#f5b48c", "#c26a55"],
          hair: ["#59362c", "#321e23", "#170f1a"],
          blue: ["#718fff", "#355be0", "#182c93"],
          metal: ["#75819a", "#353d55", "#121726"],
          gold: ["#fff2b9", "#f5ba58", "#c67028"],
        }).map(([key, colors]) => (
          <linearGradient key={key} id={id + key} x2=".85" y2=".65">
            {colors.map((color, i) => (
              <stop key={i} offset={i / 2} stopColor={color} />
            ))}
          </linearGradient>
        ))}
        <radialGradient id={id + "face"} cx=".4" cy=".39" r=".63">
          <stop stopColor="#ffe1c2" />
          <stop offset=".72" stopColor="#fac19c" />
          <stop offset="1" stopColor="#d88167" />
        </radialGradient>
        <radialGradient id={id + "blush"}>
          <stop stopColor="#ef7163" stopOpacity=".54" />
          <stop offset="1" stopColor="#ef7163" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g data-part="tail">
        <path
          fill={hair}
          d="M169 65C216 25 239 74 222 122S248 177 239 200Q233 218 195 215C224 189 163 180 182 123Q201 73 169 65"
        />
        <path
          stroke="#a36243"
          opacity=".55"
          strokeWidth="2"
          d="M193 60Q223 57 211 105T223 179M201 64Q215 77 202 108"
        />
        <path
          stroke="#291821"
          strokeWidth="2"
          d="M203 49C266 78 188 143 247 171"
        />
        <path stroke="#f66340" strokeWidth="10" d="M177 56l15 23" />
      </g>
      <g data-part="torso">
        <path
          fill={blue}
          d="M32 260Q36 199 60 189L116 167H163L216 187Q245 201 250 260Z"
        />
        <path fill={skin} d="M123 135L120 168Q140 204 162 168L157 135Z" />
        <path
          fill="#913c36"
          opacity=".35"
          d="M121 143L159 144L160 161Q140 176 121 163Z"
        />
        <path fill="#f6f8ff" d="M114 166Q139 196 166 166L142 225Z" />
        <path
          fill="#18368e"
          opacity=".6"
          d="M74 199L87 253H68ZM211 202L205 253H225ZM95 192L139 244L183 190L135 215Z"
        />
        <path
          fill={blue}
          stroke="#93afff"
          strokeWidth="1.3"
          d="M119 162L96 174L85 195L106 192L98 205L143 246ZM162 162L187 174L195 195L175 192L184 205L143 246Z"
        />
      </g>
      <g data-part="face">
        <path
          fill={hair}
          d="M99 129C67 84 93 33 137 33C195 27 215 90 179 133Z"
        />
        {[96, 184].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="112" rx="9" ry="14" fill={skin} />
            <ellipse cx={x} cy="113" rx="4" ry="7" fill="#c1715e" />
            <circle cx={x} cy="126" r="5" fill={paint("gold")} />
          </g>
        ))}
        <path
          fill={paint("face")}
          d="M96 95Q95 51 140 50Q187 52 184 95L181 118C178 140 152 157 140 157S102 140 99 118Z"
        />
        <path
          fill="#a14939"
          opacity=".20"
          d="M97 104Q119 97 135 66Q154 93 184 97V56H96Z"
        />
        <path
          fill={hair}
          d="M94 114Q74 43 130 35Q195 23 188 109Q180 86 160 79Q144 72 134 60Q124 84 105 92Q99 96 94 114"
        />
        <path
          stroke="#925c43"
          opacity=".55"
          strokeWidth="2"
          d="M96 80Q102 53 128 46M142 44Q164 42 177 65M141 52Q148 63 167 71"
        />
        <path
          stroke="#372127"
          strokeWidth="2"
          d="M128 53C115 94 84 74 98 132M162 74Q197 88 180 135"
        />
        {[115, 165].map((x) => (
          <ellipse
            key={x}
            cx={x}
            cy="122"
            rx="15"
            ry="10"
            fill={paint("blush")}
          />
        ))}
        <path
          fill="#432528"
          d="M107 97Q115 87 130 94L130 97Q117 92 107 97M150 94Q163 87 173 97Q162 92 150 97Z"
        />
        <g data-part="eyes">
          {[121, 159].map((x) => (
            <path
              key={x}
              fill="#fff8f2"
              d={`M${x - 10} 106q10 -11 20 0q-9 10 -20 0`}
            />
          ))}
          <g data-part="gaze">
            {[121, 159].map((x) => (
              <g key={x}>
                <circle cx={x} cy="106" r="4.8" fill="#663d2b" />
                <circle cx={x} cy="105.6" r="3.5" fill="#23161d" />
                <circle cx={x - 1.4} cy="104" r="1.45" fill="white" />
              </g>
            ))}
          </g>
          <path
            stroke="#321e23"
            strokeWidth="2"
            d="M108 103L111 106Q120 96 131 106M149 106Q160 96 169 106L172 103"
          />
        </g>
        <path
          stroke="#b46352"
          strokeWidth="1.5"
          d="M139 114Q138 119 136 121Q140 124 144 121"
        />
        <path
          fill="#d96861"
          d="M128 134Q135 130 140 132Q144 129 152 133Q141 148 128 134"
        />
        <path
          data-part="mouth"
          d="M129 134Q140 139 151 133Q141 141 129 134"
          fill="#6f2b32"
          stroke="#7c3434"
          strokeWidth="1.3"
        />
      </g>
      <g data-part="tap">
        <path
          fill={skin}
          stroke="#b56452"
          d="M207 260Q195 226 179 205L144 182Q135 178 134 185L154 205Q144 208 150 219L179 260Z"
        />
        <path
          stroke="#b56452"
          strokeWidth="1.5"
          d="M154 205l10 8M150 212l10 8"
        />
        <path fill={blue} d="M165 246L199 230L222 262H170Z" />
      </g>
      <path
        data-part="arm"
        fill={skin}
        stroke="#bc7159"
        d="M53 265L103 222L124 225L91 265Z"
      />
      <g data-part="phone" transform="translate(125 197) rotate(-6)">
        <path fill={skin} d="M-24 32Q-34 1 -20 -8L7 -7Q19 22 -4 36Z" />
        <rect
          x="-18"
          y="-34"
          width="36"
          height="68"
          rx="7"
          fill={paint("metal")}
          stroke="#141621"
          strokeWidth="2"
        />
        <path stroke="#c9d3eb" d="M-16 18V-26Q-16 -32 -10 -32H10" />
        <rect x="-14" y="-30" width="17" height="20" rx="5" fill="#171c29" />
        {[-25, -16].map((y) => (
          <g key={y}>
            <circle cx="-9" cy={y} r="4" fill="#050911" stroke="#687791" />
            <circle cx="-10" cy={y - 1} r="1.4" fill="#647cad" />
          </g>
        ))}
        <circle cx="-1" cy="-21" r="1.8" fill="#ffefd1" />
        <circle cy="6" r="5" fill="#98a7c7" opacity=".32" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(-26 ${-7 + i * 8}) rotate(-10)`}>
            <rect
              width={19 - i}
              height="8.5"
              rx="4.2"
              fill={skin}
              stroke="#ba6b54"
              strokeWidth=".8"
            />
            <rect
              x={11 - i}
              y="1.5"
              width="6"
              height="5"
              rx="2.4"
              fill="#ffdfd4"
            />
          </g>
        ))}
      </g>
      <g data-part="wave" opacity="0" stroke="#f15a3b" strokeWidth="3">
        <path d="M49 91Q38 105 49 119M39 83Q23 105 39 127" />
      </g>
      <g data-part="bubble" opacity="0">
        <rect
          x="181"
          y="9"
          width="91"
          height="30"
          rx="15"
          fill="#fff"
          stroke="#282334"
          strokeWidth="1.5"
        />
        <circle cx="196" cy="24" r="4" fill="#22bc86" />
        <text
          x="206"
          y="28.5"
          fill="#211d28"
          fontFamily="Arial,sans-serif"
          fontWeight="700"
          fontSize="13"
        >
          Calling…
        </text>
      </g>
    </svg>
  );
}
export default GirlOnPhone;
