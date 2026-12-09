import type { Ref } from "react";

/*
  히어로 배경 효과
  ─ 지평선 원호: 화면 하단 중앙에 넓게 걸친 샴페인 실버 원호 + 아래에서 번지는 방사형 빛
       · 스크롤하면 바로 아래 소개 패널(둥근 모서리)이 이 지평선 위로 덮으며 올라옴
  ─ 캔버스 없이 그라디언트만 사용하는 정적 배경 (마우스에 반응하지 않음)
*/

export default function HeroBackdrop({ horizonRef }: { horizonRef?: Ref<HTMLDivElement> }) {
  return (
    <div aria-hidden className="hero-bg pointer-events-none absolute inset-0">
      {/* 지평선: 스크롤하면 Hero에서 이 묶음을 천천히 키웁니다 (horizonRef) */}
      <div ref={horizonRef} className="hero-horizon absolute inset-0">
        <div className="hero-horizon-glow absolute" />
        <div className="hero-horizon-arc absolute" />
      </div>
    </div>
  );
}
