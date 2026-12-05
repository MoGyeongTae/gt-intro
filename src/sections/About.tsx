import { profile } from "../data/profile";
import Panel from "../components/Panel";
import Reveal from "../components/Reveal";
import SectionTitle from "../components/SectionTitle";

export default function About() {
  const { lead, keywords, points, closing } = profile.about;
  return (
    <Panel id="about" tone="dark">
      <SectionTitle eyebrow="About" dark>
        소개
      </SectionTitle>
      {/* 모바일: 사진 → 글 (세로), 데스크톱: 글 | 사진 (사진은 스크롤해도 옆에 붙어 있음) */}
      <div className="flex flex-col-reverse gap-12 md:flex-row md:items-start md:gap-14">
        <div className="max-w-3xl flex-1">
          {/* 첫 문장 크게 */}
          <Reveal
            as="p"
            className="text-xl leading-relaxed font-semibold text-on-dark sm:text-2xl sm:leading-snug"
          >
            {lead}
          </Reveal>

          {/* 핵심 키워드 */}
          <Reveal as="ul" className="mt-6 flex flex-wrap gap-2" aria-label="핵심 키워드">
            {keywords.map((k) => (
              <li
                key={k}
                className="rounded-full bg-accent-light/10 px-3.5 py-1.5 text-sm font-semibold text-accent-light ring-1 ring-accent-light/25"
              >
                {k}
              </li>
            ))}
          </Reveal>

          {/* 제목 + 짧은 본문 */}
          <dl className="mt-10 divide-y divide-line-dark border-y border-line-dark">
            {points.map((pt) => (
              <Reveal key={pt.title} className="py-5 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-bold text-on-dark">{pt.title}</dt>
                <dd className="mt-2 leading-relaxed text-on-dark-muted sm:mt-0">{pt.body}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal as="p" className="mt-6 font-semibold text-on-dark">
            {closing}
          </Reveal>
        </div>
        <Reveal className="w-full max-w-60 self-center md:sticky md:top-28 md:w-64 md:max-w-none md:shrink-0 md:self-start">
          <Photo />
        </Reveal>
      </div>
    </Panel>
  );
}

/**
 * 프로필 사진 — 둥글게 자른 사진 + 은은한 테두리와 앰버 빛
 *  ─ 뒤: 흐릿한 앰버 빛 (사진 뒤로 번지는 글로우)
 *  ─ 테두리: 위쪽이 살짝 밝은 1px 그라디언트 링
 *  ─ 사진: 4:5로 꽉 채워 자르고, 아래를 살짝 어둡게
 *  마우스를 올리면 사진이 천천히 살짝 확대되고 빛이 조금 진해짐
 */
function Photo() {
  return (
    <div className="group relative">
      {/* 뒤로 번지는 앰버 빛 */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(245_158_11/0.22),transparent)] opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
      />

      {/* 그라디언트 테두리: 바깥 칸 배경을 1px만 남기고 사진으로 덮음 */}
      <figure className="relative rounded-[2rem] bg-linear-to-b from-accent-light/45 via-white/10 to-white/5 p-px shadow-[0_24px_60px_-24px_rgb(0_0_0/0.7)]">
        <div className="relative aspect-4/5 overflow-hidden rounded-[calc(2rem-1px)] bg-dark">
          {profile.photo ? (
            <>
              <img
                src={profile.photo}
                alt={`${profile.name} 사진`}
                loading="lazy"
                decoding="async"
                width={768}
                height={1007}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                style={{ objectPosition: profile.photoPosition }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-panel-dark/60 via-transparent to-transparent"
              />
            </>
          ) : (
            // 사진을 넣기 전까지 보이는 빈 자리
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-on-dark-muted/60">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-12 w-12"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
              </svg>
              <span className="font-mono text-xs tracking-wide">photo</span>
            </div>
          )}
        </div>
      </figure>
    </div>
  );
}
