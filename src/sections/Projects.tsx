import { profile, type Project } from "../data/profile";
import Panel from "../components/Panel";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";
import { Badge, BulletList, CardFooter, CardNote, LinkButton, cardClass } from "../components/Card";

/** "진행중" 배지: 경력 카드의 기여도 배지와 같은 웜 톤 + 은은하게 퍼지는 점 */
function OngoingBadge() {
  return (
    <Badge>
      <span aria-hidden className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      진행중
    </Badge>
  );
}

/** 진행 중이면 기간 끝을 "현재"로 채워서 보여줌 ("2026.10" → "2026.10 - 현재") */
function formatPeriod(period: string, ongoing?: boolean) {
  return ongoing && !period.includes("-") ? `${period} - 현재` : period;
}

export default function Projects() {
  // profile.ts에 적은 순서 그대로 보여줌 (정렬 없음)
  // Project[]로 명시: ongoing·links를 아무 프로젝트에도 안 적어도 타입 에러가 안 나게
  const projects = profile.projects as Project[];

  return (
    <Panel id="projects" tone="soft">
      <SectionTitle eyebrow="Projects">그 외 프로젝트</SectionTitle>
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            as="article"
            key={p.title}
            delay={(i % 2) * 80}
            className={`flex flex-col ${cardClass}`}
          >
            {/* 카드 폭이 좁아서 기간은 제목 위에 작게 */}
            {p.period && (
              <p className="mb-1.5 text-sm font-medium text-muted tabular-nums">
                {formatPeriod(p.period, p.ongoing)}
              </p>
            )}
            <h3 className="text-[17px] leading-snug font-bold">{p.title}</h3>
            {/* 메타 배지: 경력 카드의 기여도·참여 인원과 같은 자리 */}
            {p.ongoing && (
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="진행 상태">
                <OngoingBadge />
              </ul>
            )}
            <CardNote note={p.note} />
            <div className="mt-4">
              {Array.isArray(p.description) ? (
                <BulletList items={p.description} />
              ) : (
                <p className="text-[15px] leading-[1.7] text-body">{p.description}</p>
              )}
            </div>
            {/* 구분선 + 기술 칩 · 링크 버튼: 카드 맨 아래에 붙음 */}
            <div className="mt-auto">
              <CardFooter stack={p.stack}>
                {p.links?.map((l, j) => (
                  <LinkButton key={`${j}-${l.href}`} href={l.href} label={l.label} />
                ))}
              </CardFooter>
            </div>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}
