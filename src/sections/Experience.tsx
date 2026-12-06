import { useState, type CSSProperties } from "react";
import { profile, type Experience as ExperienceItem, type Work } from "../data/profile";
import Panel from "../components/Panel";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import ExternalLink from "../components/ExternalLink";
import {
  ArrowIcon,
  Badge,
  BulletList,
  CardFooter,
  CardNote,
  LinkButton,
  cardClass,
} from "../components/Card";

/** 회사마다 처음에 보여 줄 프로젝트 수 (최신순으로 앞에서부터) */
const VISIBLE_PER_COMPANY = 3;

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

/**
 * 맡은 프로젝트 카드 — 그 외 프로젝트 카드와 같은 디자인 (components/Card.tsx)
 *  ─ 제목(왼쪽) · 기간(오른쪽 위)
 *  ─ 메타 배지: 기여도 · 참여 인원
 *  ─ 프로젝트 한마디 (note, 있을 때만)
 *  ─ 한 줄씩 점 목록 설명
 *  ─ 구분선 아래: 사용 기술 칩 · 링크 버튼
 */
function WorkCard({ work }: { work: Work }) {
  const { name, period, note, description, stack, link, linkLabel, contribution, members } = work;

  return (
    <Reveal as="article" className={cardClass}>
      {/* 넓은 화면: 프로젝트명 왼쪽 · 기간 오른쪽 위 / 좁은 화면: 기간이 프로젝트명 위로 */}
      <div className="flex flex-col-reverse gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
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
          {contribution && (
            <Badge>
              기여도 <b className="font-bold tabular-nums">{contribution}</b>
            </Badge>
          )}
          {members && (
            <Badge>
              참여 인원 <b className="font-bold tabular-nums">{members}명</b>
            </Badge>
          )}
        </ul>
      )}

      {/* 프로젝트 한마디: 값이 있을 때만 */}
      <CardNote note={note} />

      {/* 설명: 한 줄씩 점 목록 */}
      {description && description.length > 0 && (
        <div className="mt-4">
          <BulletList items={description} />
        </div>
      )}

      <CardFooter stack={stack}>
        {link && <LinkButton href={link} label={linkLabel ?? "관련 링크"} />}
      </CardFooter>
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
