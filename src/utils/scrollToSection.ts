/**
 * 패널은 sticky라 위로 지나간 패널의 "지금 위치"는 원래 자리와 다름.
 * 잠깐 sticky와 덮일 때의 축소(transform)를 풀고 원래 자리를 재서 그곳(위 여백 포함)으로 스크롤합니다.
 * (헤더 링크와 히어로 CTA가 함께 씀)
 */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const { position, transform } = el.style;
  el.style.position = "static"; // static은 top 값을 무시하므로 원래 자리 그대로
  el.style.transform = "none";
  const y = el.getBoundingClientRect().top + window.scrollY;
  el.style.position = position;
  el.style.transform = transform;
  // 섹션 위 여백 (index.css의 scroll-margin-top) 만큼 덜 내려가서 라벨이 헤더에 가리지 않게
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  window.scrollTo({ top: Math.max(0, Math.round(y - margin)), behavior: "smooth" });
}
