import { useEffect, useRef, type Ref } from "react";

/*
  히어로 배경 효과
  ─ 지평선 원호: 화면 하단 중앙에 넓게 걸친 샴페인 실버 원호 + 아래에서 번지는 방사형 빛
       · 스크롤하면 바로 아래 소개 패널(둥근 모서리)이 이 지평선 위로 덮으며 올라옴
  ─ 도트 매트릭스 + 스포트라이트: 28px 간격의 옅은 점이 커서 주변(약 320px 원)에서만 드러나고,
    커서를 따라 약한 샴페인 빛이 따라옴
       · 커서 위치를 CSS 변수(--mx, --my)로 넘기고, 목표 위치를 부드럽게 쫓아감(lerp)
       · 움직일 때만 rAF를 돌리고, 따라잡으면 멈춤

  성능·접근성
  ─ 캔버스 없이 그라디언트 + 마스크 + CSS 변수만 사용
  ─ 터치 기기·"움직임 줄이기" 설정에서는 가운데 고정 (기본값 그대로)
*/

export default function HeroBackdrop({ horizonRef }: { horizonRef?: Ref<HTMLDivElement> }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // 마우스처럼 정확히 가리키는 입력이 없으면(터치) 가운데 고정
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let cur: { x: number; y: number } | null = null;
    let target: { x: number; y: number } | null = null;
    let frame = 0;

    const apply = (p: { x: number; y: number }) => {
      root.style.setProperty("--mx", `${p.x.toFixed(1)}px`);
      root.style.setProperty("--my", `${p.y.toFixed(1)}px`);
    };

    const tick = () => {
      frame = 0;
      if (!target) return;
      if (!cur) cur = { ...target };
      // 남은 거리의 18%씩 다가감 → 부드럽게 쫓아오는 느낌
      cur = { x: cur.x + (target.x - cur.x) * 0.18, y: cur.y + (target.y - cur.y) * 0.18 };
      apply(cur);
      if (Math.abs(target.x - cur.x) > 0.5 || Math.abs(target.y - cur.y) > 0.5) {
        frame = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      // 히어로가 화면에서 완전히 가려졌으면 계산하지 않음
      if (r.bottom <= 0) return;
      if (!cur) {
        // 처음에는 화면 가운데에서 출발해 커서 쪽으로 미끄러짐
        cur = { x: r.width / 2, y: r.height / 2 };
      }
      target = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden className="hero-bg pointer-events-none absolute inset-0">
      {/* 도트 매트릭스: 커서 주변 원 안에서만 보임 */}
      <div className="hero-dots absolute inset-0" />
      {/* 커서를 따라오는 약한 샴페인 빛 */}
      <div className="hero-spot absolute inset-0" />

      {/* 지평선: 스크롤하면 Hero에서 이 묶음을 천천히 키웁니다 (horizonRef) */}
      <div ref={horizonRef} className="hero-horizon absolute inset-0">
        <div className="hero-horizon-glow absolute" />
        <div className="hero-horizon-arc absolute" />
      </div>
    </div>
  );
}
