import { useId, useState, type CSSProperties } from "react";
import { profile, type Experience as ExperienceItem, type Work } from "../data/profile";
import Panel from "../components/Panel";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import ExternalLink from "../components/ExternalLink";

/** 회사마다 처음에 보여 줄 프로젝트 수 (대표·링크 있는 프로젝트는 이 수와 관계없이 항상 보임) */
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

/**
 * 맡은 프로젝트 카드
 *  ─ 항상 보임: 대표 표시 · 프로젝트명 · 기간 · 인원/기여도 · 핵심 성과 칩 · 링크 버튼 · 사용 기술
 *  ─ "상세 보기"를 누르면: 자세한 설명 목록
 * 링크가 있는 카드는 앰버 테두리 + 링크 버튼으로 눈에 띄게.
 */
function WorkCard({ work }: { work: Work }) {
  const {
    name,
    period,
    description,
    stack,
    link,
    linkLabel,
    highlights,
    contribution,
    members,
    featured,
  } = work;
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const details = Array.isArray(description) ? description : description ? [description] : [];
  const meta = [members && `${members}인 참여`, contribution && `기여도 ${contribution}`].filter(
    Boolean,
  );

  return (
    <Reveal
      as="article"
      className={`rounded-2xl p-5 transition-shadow sm:p-6 ${
        link
          ? "bg-white shadow-[0_10px_30px_-18px_rgb(180_83_9/0.45)] ring-1 ring-accent/30"
          : "bg-soft/60"
      }`}
    >
      {/* 넓은 화면: 프로젝트명 왼쪽 · 기간 오른쪽 / 좁은 화면: 기간이 프로젝트명 아래로 */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h4 className="font-bold">
          {featured && (
            <span className="mr-2 inline-block -translate-y-px rounded-md bg-fg px-1.5 py-0.5 align-middle text-[11px] leading-none font-bold text-white">
              대표
            </span>
          )}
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
        <p className="shrink-0 text-sm text-muted tabular-nums">
          {period}
          {meta.length > 0 && (
            <span className="text-muted/80">
              {period ? " · " : ""}
              {meta.join(" · ")}
            </span>
          )}
        </p>
      </div>

      {/* 핵심 성과·키워드 */}
      {highlights && highlights.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="핵심 성과">
          {highlights.map((h) => (
            <li
              key={h}
              className="rounded-lg bg-accent/[0.08] px-2.5 py-1 text-sm font-semibold text-accent"
            >
              {h}
            </li>
          ))}
        </ul>
      )}

      {/* 자세한 설명: 접었다 폈다 (높이 애니메이션은 grid 0fr ↔ 1fr) */}
      {details.length > 0 && (
        <div
          id={detailId}
          className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden" inert={!open}>
            <ul className="space-y-1.5 pt-4 text-muted">
              {details.map((d, i) => (
                // 같은 문장이 두 번 나와도 되도록 순번을 key로
                <li key={i} className="flex gap-2.5 leading-relaxed">
                  {/* 첫 줄 가운데에 맞춘 둥근 점 */}
                  <span
                    aria-hidden
                    className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* 사용 기술(왼쪽) · 링크/상세 버튼(오른쪽) — 좁은 화면에선 버튼이 아랫줄로 */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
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

        {(details.length > 0 || link) && (
          <div className="flex flex-wrap items-center gap-1">
            {link && (
              <ExternalLink
                href={link}
                className="group inline-flex min-h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-semibold text-white transition-colors hover:bg-[#92400e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {linkLabel ?? "관련 링크"}
                <ArrowIcon />
              </ExternalLink>
            )}
            {details.length > 0 && (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={detailId}
                onClick={() => setOpen((v) => !v)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted transition-colors hover:bg-fg/5 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {open ? "접기" : "상세 보기"}
                <Chevron open={open} />
              </button>
            )}
          </div>
        )}
      </div>
    </Reveal>
  );
}

/** 회사 하나: 로고(회사명) → 기간 · 역할 → 요약 → 프로젝트 카드들 (많으면 더 보기) */
function Company({ e }: { e: ExperienceItem }) {
  const [expanded, setExpanded] = useState(false);
  const works = e.works ?? [];
  // 처음에 보여 줄 것: 앞에서부터 VISIBLE_PER_COMPANY개 + 대표 프로젝트 + 링크 있는 프로젝트
  const pinned = (w: Work, i: number) => i < VISIBLE_PER_COMPANY || !!w.featured || !!w.link;
  const shown = (w: Work, i: number) => expanded || pinned(w, i);
  const hiddenCount = works.filter((w, i) => !pinned(w, i)).length;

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
          <div className="mt-6 space-y-3">
            {works.map((w, i) =>
              shown(w, i) ? (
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
