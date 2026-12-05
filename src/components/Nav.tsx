import { useEffect, useState, type MouseEvent } from "react";
import { profile } from "../data/profile";

/** 헤더에서 바로 갈 수 있는 섹션 (id는 각 Panel의 id) */
const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

/** 헤더 필의 세로 가운데쯤 — 이 높이에 보이는 섹션의 색(data-tone)을 따라감 */
const PROBE_Y = 36;

/**
 * 지금 화면의 y 위치에 "맨 위에 보이는" 섹션.
 * 패널이 서로 겹쳐 쌓이므로(뒤 패널이 앞 패널을 덮음) 문서 순서상 가장 뒤의 것이 보이는 것.
 */
function sectionAt(y: number) {
  const all = document.querySelectorAll<HTMLElement>("[data-tone]");
  let hit: HTMLElement | null = null;
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) hit = el;
  }
  return hit;
}

/**
 * 패널은 sticky라 위로 지나간 패널의 "지금 위치"는 원래 자리와 다름.
 * 잠깐 sticky와 덮일 때의 축소(transform)를 풀고 원래 자리를 재서 그곳(위 여백 포함)으로 스크롤합니다.
 */
function scrollToSection(id: string) {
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

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<"dark" | "light">("dark");
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const under = sectionAt(PROBE_Y);
      setTone(under && under.dataset.tone !== "dark" ? "light" : "dark");
      // 현재 섹션: 화면 위쪽 40% 지점에 보이는 섹션
      // (페이지 맨 끝이면 짧은 마지막 섹션(연락처)이 40% 지점까지 못 올라오므로 마지막 링크로)
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const cur = sectionAt(window.innerHeight * 0.4);
      setActive(
        atEnd
          ? LINKS[LINKS.length - 1].id
          : cur && LINKS.some((l) => l.id === cur.id)
            ? cur.id
            : null,
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // 모바일 메뉴: Esc로 닫기
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    scrollToSection(id);
    history.replaceState(null, "", `#${id}`);
  };

  const light = tone === "light";
  // 맨 위(히어로)에서는 투명, 내려가면 아래 섹션 색에 맞춘 유리 필
  const pill =
    !scrolled && !open
      ? "bg-transparent ring-transparent"
      : light
        ? `${open ? "bg-white/95" : "bg-white/70"} ring-black/[0.06] shadow-[0_8px_30px_-12px_rgb(31_32_35/0.25)] backdrop-blur-xl backdrop-saturate-150`
        : `${open ? "bg-panel-dark/95" : "bg-panel-dark/70"} ring-white/[0.08] shadow-[0_8px_30px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl`;
  const text = light ? "text-fg" : "text-on-dark";
  const linkIdle = light ? "text-muted hover:text-fg" : "text-on-dark-muted hover:text-on-dark";
  const linkActive = light ? "bg-fg/[0.06] text-fg" : "bg-white/10 text-on-dark";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto max-w-5xl rounded-[22px] ring-1 transition-[background-color,box-shadow,color] duration-300 ${pill} ${text}`}
      >
        <nav
          aria-label="주요 메뉴"
          className="flex h-12 items-center justify-between gap-4 pr-2 pl-5 sm:h-14 sm:pl-6"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
              history.replaceState(null, "", " ");
            }}
            className="shrink-0 font-bold"
          >
            <span className={light ? "text-accent" : "text-accent-light"}>프론트엔드</span>{" "}
            {profile.name}
          </a>

          {/* 넓은 화면: 링크 나열 */}
          <ul className="hidden items-center gap-1 text-sm font-medium md:flex">
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`rounded-full px-3.5 py-2 transition-colors ${active === l.id ? linkActive : linkIdle}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* 좁은 화면: 메뉴 버튼 */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setOpen((v) => !v)}
            className={`grid h-10 w-10 place-items-center rounded-full transition-colors md:hidden ${
              light ? "hover:bg-fg/[0.06]" : "hover:bg-white/10"
            }`}
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </nav>

        {/* 좁은 화면 메뉴: 필 아래로 펼쳐짐 */}
        <div
          id="mobile-menu"
          className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        >
          <ul className="overflow-hidden px-2 text-base font-medium" inert={!open}>
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`flex items-center justify-between rounded-2xl px-3 py-3 transition-colors ${active === l.id ? linkActive : linkIdle}`}
                >
                  {l.label}
                  {active === l.id && (
                    <span
                      aria-hidden
                      className={`h-1.5 w-1.5 rounded-full ${light ? "bg-accent" : "bg-accent-light"}`}
                    />
                  )}
                </a>
              </li>
            ))}
            <li aria-hidden className="h-2" />
          </ul>
        </div>
      </div>
    </header>
  );
}
