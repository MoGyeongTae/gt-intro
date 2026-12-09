import type { Ref } from "react";

/*
  히어로 배경 효과 (정적, 마우스에 반응하지 않음)
  ─ 방사형 글로우: 가장 안쪽 궤도 꼭대기에서 위아래로 번지는 샴페인 실버 빛
  ─ 정밀 기하학 궤도 SVG (viewBox 1200×560, 하단 중앙 기준)
       · 동심원 궤도 4개 — 가장 안쪽(r=330)이 지평선 역할, 안쪽은 바탕색으로 가라앉음
       · 궤도 위 발광 노드, 여백의 별빛 도트, 중앙 축선 가이드, 좌우 상단 십자 틱
  ─ 스스로 움직이는 모션 (index.css, 움직임 줄이기 설정이면 모두 정지)
       · 노드 공전, 지평선 유성, 점선 궤도 회전, 글로우 호흡, 별빛 반짝임
  ─ 스크롤하면 Hero에서 이 묶음(horizonRef)을 아래 중앙 기준으로 천천히 키움
*/

const CX = 600;
const CY = 740;

// 안쪽(r=330)·중간(r=420) 궤도의 좌우 대칭 지점
const nodeAt = (r: number, deg: number) => {
  const rad = (deg * Math.PI) / 180;
  return { x: CX + r * Math.sin(rad), y: CY - r * Math.cos(rad) };
};
// 노드마다 공전 주기·방향을 달리해 서로 맞물리지 않게 (안쪽은 빠르게, 바깥은 느리게)
const NODES = [
  { ...nodeAt(330, -38), gold: true, dur: 32, reverse: false },
  { ...nodeAt(330, 38), gold: true, dur: 38, reverse: false },
  { ...nodeAt(420, -52), gold: false, dur: 48, reverse: true },
  { ...nodeAt(420, 52), gold: false, dur: 56, reverse: true },
];

// 지평선 유성이 흐르는 길: 화면에 보이는 안쪽 궤도 윗부분(-62° → 62°)
const METEOR_FROM = nodeAt(330, -62);
const METEOR_TO = nodeAt(330, 62);
const METEOR_PATH = `M${METEOR_FROM.x} ${METEOR_FROM.y}A330 330 0 0 1 ${METEOR_TO.x} ${METEOR_TO.y}`;

// 반짝이는 별빛: STARS 인덱스 → [주기(s), 지연(s)]
const TWINKLE: Record<number, [number, number]> = {
  0: [4.2, 0],
  3: [5.4, 1.3],
  5: [3.6, 2.1],
  7: [4.8, 0.7],
  9: [6, 2.8],
  11: [3.9, 1.8],
};

// 상단·좌우 여백의 별빛 (텍스트가 놓이는 가운데 영역은 비움)
const STARS: [number, number, number, number][] = [
  [72, 46, 1.2, 0.28],
  [188, 118, 1, 0.25],
  [96, 214, 1.4, 0.3],
  [372, 236, 1.2, 0.28], // 모바일에서도 보이는 안쪽 별빛
  [52, 330, 1.1, 0.25],
  [292, 38, 1.5, 0.28],
  [1128, 58, 1.3, 0.28],
  [1004, 126, 1, 0.25],
  [1112, 196, 1.5, 0.3],
  [842, 212, 1.1, 0.27], // 모바일에서도 보이는 안쪽 별빛
  [1150, 318, 1, 0.25],
  [906, 30, 1.2, 0.27],
];

const CROSSES = [
  [150, 84],
  [1050, 84],
];

export default function HeroBackdrop({ horizonRef }: { horizonRef?: Ref<HTMLDivElement> }) {
  return (
    <div aria-hidden className="hero-bg pointer-events-none absolute inset-0">
      <div ref={horizonRef} className="hero-horizon absolute inset-0">
        <div className="hero-horizon-glow absolute" />
        <svg
          className="hero-geo absolute"
          viewBox="0 0 1200 560"
          preserveAspectRatio="xMidYMax meet"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            {/* 안쪽 궤도: 꼭대기에서 아래로 갈수록 사라지는 샴페인 실버-골드 */}
            <linearGradient
              id="hero-orbit-inner"
              gradientUnits="userSpaceOnUse"
              x1={CX}
              y1={CY - 330}
              x2={CX}
              y2={560}
            >
              <stop offset="0" stopColor="#FBE6B4" stopOpacity="0.72" />
              <stop offset="0.5" stopColor="#DCC59E" stopOpacity="0.22" />
              <stop offset="1" stopColor="#DCC59E" stopOpacity="0" />
            </linearGradient>
            {/* 지평선 안쪽: 위는 반투명, 아래로 갈수록 바탕색으로 가라앉음 */}
            <linearGradient
              id="hero-orbit-disk"
              gradientUnits="userSpaceOnUse"
              x1={CX}
              y1={CY - 330}
              x2={CX}
              y2={CY - 330 + 70}
            >
              <stop offset="0" stopColor="#141416" stopOpacity="0.5" />
              <stop offset="1" stopColor="#141416" stopOpacity="1" />
            </linearGradient>
            <radialGradient id="hero-node-halo">
              <stop offset="0" stopColor="#F5D487" stopOpacity="0.35" />
              <stop offset="1" stopColor="#F5D487" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* 중앙 좌표 축선 */}
          <g stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" strokeDasharray="3 5">
            <line x1={CX} y1="0" x2={CX} y2="560" />
            <line x1="0" y1="280" x2="1200" y2="280" />
          </g>

          {/* 바깥 궤도들 */}
          <g fill="none">
            <circle cx={CX} cy={CY} r="630" stroke="rgba(255, 255, 255, 0.04)" strokeWidth="1" />
            <circle cx={CX} cy={CY} r="520" stroke="rgba(255, 255, 255, 0.075)" strokeWidth="1" />
            <circle
              className="hero-orbit-dashed"
              cx={CX}
              cy={CY}
              r="420"
              stroke="rgba(242, 222, 180, 0.16)"
              strokeWidth="1.2"
              strokeDasharray="2 6"
              strokeLinecap="round"
            />
          </g>

          {/* 가장 안쪽 궤도 = 지평선 */}
          <circle cx={CX} cy={CY} r="330" fill="url(#hero-orbit-disk)" />
          <circle
            cx={CX}
            cy={CY}
            r="330"
            fill="none"
            stroke="url(#hero-orbit-inner)"
            strokeWidth="1.6"
          />

          {/* 지평선 유성: 원호를 따라 짧고 밝은 하이라이트가 천천히 흐름 (pathLength 100 기준) */}
          <g className="hero-meteor" fill="none" strokeLinecap="round">
            <path d={METEOR_PATH} pathLength={100} stroke="rgba(251, 230, 180, 0.22)" strokeWidth="5" />
            <path d={METEOR_PATH} pathLength={100} stroke="#FFF6DE" strokeWidth="1.8" />
          </g>

          {/* 발광 노드 */}
          {NODES.map(({ x, y, gold, dur, reverse }, i) => (
            <g
              key={i}
              className="hero-orbit-node"
              style={{ animationDuration: `${dur}s`, animationDirection: reverse ? "reverse" : "normal" }}
            >
              <circle cx={x} cy={y} r={gold ? 10 : 7} fill="url(#hero-node-halo)" />
              <circle
                cx={x}
                cy={y}
                r={gold ? 3 : 2.2}
                fill={gold ? "#F5D487" : "#FFFFFF"}
                opacity={gold ? 0.75 : 0.45}
              />
            </g>
          ))}

          {/* 별빛 도트 */}
          <g fill="#F5E6C4">
            {STARS.map(([x, y, r, o], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={r}
                opacity={o}
                className={TWINKLE[i] ? "hero-twinkle" : undefined}
                style={
                  TWINKLE[i]
                    ? { animationDuration: `${TWINKLE[i][0]}s`, animationDelay: `${TWINKLE[i][1]}s` }
                    : undefined
                }
              />
            ))}
          </g>

          {/* 십자 틱 마크 (12×12) */}
          <g stroke="rgba(245, 212, 135, 0.35)" strokeWidth="1" strokeLinecap="round">
            {CROSSES.map(([x, y]) => (
              <path key={x} d={`M${x - 6} ${y}H${x + 6}M${x} ${y - 6}V${y + 6}`} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
