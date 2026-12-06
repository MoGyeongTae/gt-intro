import type { ReactNode } from "react";
import ExternalLink from "./ExternalLink";

/*
  경력(Experience) 카드와 그 외 프로젝트(Projects) 카드가 같이 쓰는 조각들.
  카드 겉모양·배지·점 목록·기술 칩·링크 버튼을 한곳에서 정해 두 섹션의 디자인을 맞춥니다.
*/

/** 카드 겉면: 흰 바탕 + 옅은 웜 테두리 + 둥근 모서리 (링크 유무와 상관없이 같음) */
export const cardClass =
  "rounded-2xl bg-white p-6 ring-1 ring-line shadow-[0_1px_2px_rgb(120_90_40/0.05),0_12px_32px_-24px_rgb(120_90_40/0.35)] sm:p-7";

/** 바깥으로 나가는 화살표 ↗ — 마우스를 올리면 오른쪽 위로 살짝 튀어나감 (group-hover) */
export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none ${className}`}
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

/** GitHub 로고 (글자 색을 따라감) — 연락처(Contact)에서도 같이 씀 */
export function GitHubIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4 shrink-0">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/** 메타 배지 (기여도·참여 인원·진행중) — 웜 크림 배경 + 다크 브라운 글자 */
export function Badge({ children }: { children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-badge px-2.5 py-1 text-xs leading-none font-medium text-badge-fg">
      {children}
    </li>
  );
}

/**
 * 프로젝트 한마디 — 배지와 점 목록 사이에 들어가는 짧은 글.
 * 박스 없이 왼쪽에 얇은 앰버 세로선만 두고, 데이터의 줄바꿈(\n)은 그대로 보여 줌.
 * 값이 없거나 공백뿐이면 아무것도 그리지 않음 (여백·세로선도 없음).
 */
export function CardNote({ note }: { note?: string }) {
  const text = note?.trim();
  if (!text) return null;
  return (
    <p className="mt-4 border-l-2 border-accent/70 pl-3.5 text-sm leading-[1.65] font-medium whitespace-pre-line text-note">
      {text}
    </p>
  );
}

/** 한 줄씩 읽히는 점 목록 — 앰버 점 + 차콜 본문 */
export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-[15px] leading-[1.7] text-body">
      {items.map((d, i) => (
        <li key={i} className="flex gap-2.5">
          <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
          <span>{d}</span>
        </li>
      ))}
    </ul>
  );
}

/** 사용 기술 칩 */
export function StackChips({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="사용 기술">
      {stack.map((s) => (
        <li
          key={s}
          className="rounded-full bg-chip px-2.5 py-1 text-xs leading-none font-medium text-chip-fg"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

/**
 * 외부 링크 버튼 — 모든 카드에서 같은 모양 (흰 바탕 + 앰버 테두리·글자).
 * github.com 주소면 GitHub 아이콘, 아니면 ↗
 */
export function LinkButton({ href, label }: { href: string; label: string }) {
  const isGitHub = href.includes("github.com");
  return (
    <ExternalLink
      href={href}
      className="group inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-sm font-semibold text-accent ring-1 ring-accent/35 transition-colors hover:bg-badge hover:ring-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {isGitHub && <GitHubIcon />}
      {label}
      {!isGitHub && <ArrowIcon />}
    </ExternalLink>
  );
}

/** 카드 아래: 얇은 구분선 + 기술 칩(왼쪽) · 링크 버튼(오른쪽, 좁으면 아랫줄) */
export function CardFooter({ stack, children }: { stack?: string[]; children?: ReactNode }) {
  const hasStack = stack && stack.length > 0;
  if (!hasStack && !children) return null;
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line pt-4">
      {hasStack && <StackChips stack={stack} />}
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
