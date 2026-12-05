import { useState, type CSSProperties } from "react";
import { profile, type Experience as ExperienceItem, type Work } from "../data/profile";
import Panel from "../components/Panel";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import ExternalLink from "../components/ExternalLink";

/** 회사마다 처음에 보여 줄 프로젝트 수 (최신순으로 앞에서부터) */
const VISIBLE_PER_COMPANY = 3;

/** 바깥으로 나가는 화살표 ↗ — 마우스를 올리면 오른쪽 위로 살짝 튀어나감 (group-hover) */
function ArrowIcon({ className = "" }: { className?: string }) {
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

/** 아래로 열리는 화살표 ⌄ (열리면 위로 뒤집힘) */
function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-3.5 w-3.5 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
    >
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}

/** 기간 문자열의 시작 연월 → 정렬용 숫자 (예: "2023.02 - 2023.05" → 202302) */
function startOf(period?: string) {
  const m = period?.match(/(\d{4})\.(\d{1,2})/);
  return m ? Number(m[1]) * 100 + Number(m[2]) : 0;
}

/** 제목 아래 메타 칩 (기여도·참여 인원) — 기술 칩과 구분되도록 각진 모양 + 진한 글자 */
function MetaChip({ label, value }: { label: string; value: string }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-md bg-fg/[0.045] px-2 py-1 text-xs leading-none ring-1 ring-fg/10">
      <span className="text-muted">{label}</span>
      <span className="font-bold text-fg tabular-nums">{value}</span>
    </li>
  );
}

/**
 * 맡은 프로젝트 카드 — 접지 않고 바로 읽히게
 *  ─ 제목(왼쪽) · 기간(오른쪽 위)
 *  ─ 메타 칩: 기여도 · 참여 인원
 *  ─ 한 줄 개요 → 굵은 키워드 + 짧은 설명 목록
 *  ─ 아래: 사용 기술 칩 · 링크 버튼
 * 링크가 있는 카드는 앰버 테두리 + 링크 버튼으로 눈에 띄게.
 */
function WorkCard({ work }: { work: Work }) {
  const { name, period, overview, points, stack, link, linkLabel, contribution, members } = work;

  return (
    <Reveal
      as="article"
      className={`rounded-2xl p-5 transition-shadow sm:p-7 ${
        link
          ? "bg-white shadow-[0_10px_30px_-18px_rgb(180_83_9/0.45)] ring-1 ring-accent/30"
          : "bg-soft/60"
      }`}
    >
      {/* 넓은 화면: 프로젝트명 왼쪽 · 기간 오른쪽 위 / 좁은 화면: 기간이 프로젝트명 위로 */}
      <div className="flex flex-col-reverse gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <h4 className="text-[17px] leading-snug font-bold">
          {link ? (
            <ExternalLink
              href={link}
              className="group rounded-sm underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {name}
              <ArrowIcon className="ml-1 -translate-y-px align-middle text-accent" />
            </ExternalLink>
          ) : (
            name
          )}
        </h4>
        {period && (
          <p className="shrink-0 text-sm font-medium text-muted tabular-nums sm:pt-0.5">{period}</p>
        )}
      </div>

      {/* 기여도 · 참여 인원 */}
      {(contribution || members) && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="참여 정보">
          {contribution && <MetaChip label="기여도" value={contribution} />}
          {members && <MetaChip label="참여" value={`${members}명`} />}
        </ul>
      )}

      {/* 한 줄 개요 */}
      {overview && <p className="mt-4 leading-relaxed font-medium text-fg">{overview}</p>}

      {/* 핵심 업무·성과: 굵은 키워드 + 설명 (넓은 화면은 2단) */}
      {points && points.length > 0 && (
        <dl className="mt-3 space-y-3 text-[15px] sm:space-y-2">
          {points.map((pt, i) => (
            // 키워드가 겹쳐도 되도록 순번을 key로
            <div key={i} className="leading-relaxed sm:grid sm:grid-cols-[6.5rem_1fr] sm:gap-4">
              <dt className="font-semibold text-fg">{pt.label}</dt>
              <dd className="text-fg/70">{pt.text}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* 사용 기술(왼쪽) · 링크 버튼(오른쪽) — 좁은 화면에선 버튼이 아랫줄로 */}
      {((stack && stack.length > 0) || link) && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-line/80 pt-4">
          {stack && stack.length > 0 && (
            <ul className="flex flex-wrap gap-1.5" aria-label="사용 기술">
              {stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-muted ring-1 ring-line"
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
          {link && (
            <ExternalLink
              href={link}
              className="group inline-flex min-h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-[#92400e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {linkLabel ?? "관련 링크"}
              <ArrowIcon />
            </ExternalLink>
          )}
        </div>
      )}
    </Reveal>
  );
}

/** 회사 하나: 로고(회사명) → 기간 · 역할 → 요약 → 프로젝트 카드들 (많으면 더 보기) */
function Company({ e }: { e: ExperienceItem }) {
  const [expanded, setExpanded] = useState(false);
  // 회사 안에서는 최신순 (시작 연월 기준, 같으면 적은 순서 그대로)
  const works = [...(e.works ?? [])].sort((a, b) => startOf(b.period) - startOf(a.period));
  // 하나만 숨겨지는 경우엔 접지 않고 다 보여 줌
  const limit = works.length > VISIBLE_PER_COMPANY + 1 ? VISIBLE_PER_COMPANY : works.length;
  const shown = (i: number) => expanded || i < limit;
  const hiddenCount = works.length - limit;

  return (
    <li className="relative">
      <span
        aria-hidden
        className="absolute top-1.5 -left-[29px] h-4 w-4 rounded-full border-4 border-white bg-accent sm:-left-[49px]"
      />
      {/* 회사 정보 */}
      <Reveal>
        {/*
          로고에 회사명이 이미 적혀 있으므로 로고 자체를 회사명(h3)으로 씀 → 글자로 한 번 더 쓰지 않음.
          로고가 없으면 회사명을 글자로.
          가로로 긴 로고라 높이 기준으로 맞추고 폭은 비율대로. 기본 28px (모바일 24px), logoHeight로 보정.
        */}
        <h3 className="text-xl font-bold">
          {e.logo ? (
            <img
              src={e.logo}
              alt={e.company}
              decoding="async"
              className="h-[calc(var(--logo-h)*6/7)] w-auto max-w-full object-contain object-left sm:h-(--logo-h)"
              style={{ "--logo-h": `${e.logoHeight ?? 28}px` } as CSSProperties}
            />
          ) : (
            e.company
          )}
        </h3>
        <p className="mt-3 text-sm font-semibold">
          <span className="text-accent tabular-nums">{e.period}</span>
          <span className="text-muted"> · {e.role}</span>
        </p>
        <p className="mt-2 leading-relaxed">{e.summary}</p>
      </Reveal>

      {/* 맡은 프로젝트 */}
      {works.length > 0 && (
        <>
          <div className="mt-6 space-y-4">
            {works.map((w, i) =>
              shown(i) ? (
                // 프로젝트명이 겹쳐도 되도록 순번을 같이 씀
                <WorkCard key={`${i}-${w.name}`} work={w} />
              ) : null,
            )}
          </div>
          {hiddenCount > 0 && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-line text-sm font-semibold text-muted transition-colors hover:border-accent/40 hover:bg-soft/60 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {expanded
                ? `${e.company} 프로젝트 접기`
                : `${e.company} 프로젝트 ${hiddenCount}개 더 보기`}
              <Chevron open={expanded} />
            </button>
          )}
        </>
      )}
    </li>
  );
}

export default function Experience() {
  return (
    <Panel id="experience" tone="light">
      <SectionTitle eyebrow="Experience">경력</SectionTitle>
      {/* 모바일은 들여쓰기를 줄여 카드 폭 확보 */}
      <ol className="relative space-y-16 border-l-2 border-line pl-5 sm:pl-10">
        {(profile.experience as ExperienceItem[]).map((e) => (
          <Company key={`${e.company}-${e.period}`} e={e} />
        ))}
      </ol>
    </Panel>
  );
}
