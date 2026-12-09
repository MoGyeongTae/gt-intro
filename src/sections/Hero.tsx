import { useEffect, useRef } from "react";
import { profile } from "../data/profile";
import HeroBackdrop from "../components/HeroBackdrop";
import { scrollToSection } from "../utils/scrollToSection";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const horizonRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);

  // 스크롤할수록 히어로 글자는 위로 밀리며 흐려지고, 지평선 빛은 천천히 커집니다.
  // 히어로 자체는 제자리에 멈춰 있고, 아래 패널이 지평선 위를 덮으며 올라옵니다.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const h = sectionRef.current?.offsetHeight ?? 1;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      if (contentRef.current) {
        contentRef.current.style.opacity = String(1 - p);
        contentRef.current.style.transform = `translateY(${-p * 80}px) scale(${1 - p * 0.06})`;
      }
      if (horizonRef.current) {
        horizonRef.current.style.transform = `scale(${1 + p * 0.25})`;
      }
      // 소개 패널이 덮어 올수록 히어로 전체가 어두워집니다.
      if (shadeRef.current) {
        shadeRef.current.style.opacity = String(p ** 2 * 0.55);
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      data-tone="dark"
      className="hero sticky top-0 flex min-h-svh items-center overflow-hidden text-on-dark"
    >
      {/* 배경: 하단 지평선 원호. 처음 들어올 때 살짝 줌아웃됩니다. */}
      <HeroBackdrop horizonRef={horizonRef} />

      {/* 지평선 위 빈 공간을 남기려고 아래 여백을 더 크게 */}
      <div
        ref={contentRef}
        className="relative mx-auto w-full max-w-5xl px-6 pt-20 pb-[22svh] text-center sm:px-10"
      >
        <p className="hero-intro text-base font-medium text-[#B7B1A6]">{profile.tagline}</p>
        <h1
          className="hero-intro hero-title mt-5 font-extrabold text-[#FAF7F0]"
          style={{ animationDelay: "120ms" }}
        >
          <span className="hero-name">{profile.name}</span>입니다.
        </h1>
        <div className="hero-intro mt-10 flex justify-center" style={{ animationDelay: "240ms" }}>
          <a
            href="#experience-projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("experience-projects");
              history.replaceState(null, "", "#experience-projects");
            }}
            className="hero-cta inline-flex items-center gap-1.5 rounded-full bg-[#F5F1E8] px-6 py-3 text-sm font-bold text-[#141413] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E2D2B5]"
          >
            프로젝트 보기 <span aria-hidden>↓</span>
          </a>
        </div>
      </div>

      {/* 덮일 때 깔리는 어두운 막 */}
      <div
        ref={shadeRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-black opacity-0"
      />
    </section>
  );
}
