// 페이지에 들어가는 모든 내용은 이 파일에서만 수정

/** 회사에서 맡은 프로젝트 하나 */
export type Work = {
  /** 프로젝트명 */
  name: string;
  /** 프로젝트 기간 (예: "2023.02 - 2023.08", 진행 중이면 "2024.01 - 현재") */
  period?: string;
  /** 프로젝트 한마디 (선택) — 배지와 설명 사이에 앰버 세로선과 함께 보여줌. 줄바꿈은 \n. 비우면 안 보임 */
  note?: string;
  /** 설명 — 한 줄씩 점 목록으로 보여줌 (참여 인원·기여도는 아래 필드로, 여기엔 적지 않음) */
  description?: string[];
  /** 사용한 기술 — 기술 섹션처럼 태그로 보여줌 */
  stack?: string[];
  /** 관련 링크 (선택) — 넣으면 카드에 링크 버튼이 붙고 프로젝트명도 링크가 됨 (새 탭) */
  link?: string;
  /** 링크 버튼 글자 (없으면 "관련 링크") */
  linkLabel?: string;
  /** 프로젝트 기여도 (예: "100%") */
  contribution?: string;
  /** 참여 인원 (명) — 없으면 기여도만 표시 */
  members?: number;
};

export type Experience = {
  company: string;
  /** 회사 로고 경로 (public/ 기준, 예: "/logos/onethird_logo.png"). 없으면 로고 줄이 안 보여요. */
  logo?: string;
  /**
   * 로고 높이(px) 보정값. 기본 28px (모바일은 자동으로 6/7 크기).
   * 로고마다 글자 굵기·모양이 달라 같은 높이여도 크기가 달라 보이면 이 값으로 맞춰요.
   */
  logoHeight?: number;
  role: string;
  period: string;
  summary: string;
  works?: Work[];
};

export type Project = {
  title: string;
  /** 프로젝트 기간 (예: "2025.03 - 2025.06", 진행 중이면 시작 달만 "2025.09") */
  period?: string;
  /** 진행 중인 프로젝트면 true → 카드에 "진행중" 배지가 붙어요 (순서는 여기 적은 순서 그대로) */
  ongoing?: boolean;
  /** 프로젝트 한마디 (선택) — 설명 위에 앰버 세로선과 함께 보여줌. 줄바꿈은 \n. 비우면 안 보임 */
  note?: string;
  /** 한 문장이면 문자열, 여러 줄이면 배열 (배열은 점 목록으로 표시) */
  description: string | string[];
  stack: string[];
  /**
   * 카드 아래 링크 버튼들. 적은 순서대로 나오고, 첫 번째 버튼이 진하게 강조돼요.
   * 주소에 github.com이 들어가면 GitHub 아이콘, 아니면 ↗ 아이콘이 붙어요.
   * 예: links: [{ label: "GitHub", href: "https://github.com/..." }, { label: "사이트", href: "https://..." }]
   */
  links?: ProjectLink[];
};

export type ProjectLink = {
  /** 버튼에 보이는 글자 (예: "GitHub", "사이트", "데모 영상") */
  label: string;
  /** 누르면 새 탭으로 열릴 주소 */
  href: string;
};

export const profile = {
  name: "모경태",
  tagline: "디테일을 중요시 여기는 프론트엔드 개발자",
  /**
   * 소개 섹션 옆 사진 (public/ 기준, 예: "/photo.jpg"). 비워 두면 빈 자리 표시가 보여요.
   * 4:5 세로 비율 칸에 꽉 채워 잘리니, 얼굴이 잘리면 photoPosition으로 기준점을 옮겨요.
   */
  photo: "/profile/mgt_profile.jpg",
  /** 사진에서 보여줄 기준점 (CSS object-position, 예: "50% 30%" = 가운데·조금 위쪽) */
  photoPosition: "50% 30%",
  /**
   * 소개 섹션
   *  - lead: 첫 문장 (굵게)
   *  - paragraphs: 이어지는 문단들
   */
  about: {
    lead: "안녕하세요! 프로덕트의 디테일을 중요시하고 유저 친화적으로 설계하는 프론트엔드 개발자 모경태입니다.",
    paragraphs: [
      "친구를 따라 들어간 특성화 고등학교에서 얼떨결에 개발을 시작했지만, 프론트 개발이 적성에 맞고 재미있어 열심히 파고들었습니다. 고등학교 2학년부터 개발자로서 좋은 경험을 하며 커리어를 쌓아 왔습니다.",
      "React/Next.js 기반으로 정부과제, 웹 에디터, 커머스 등 다양한 서비스를 개발했고, 기획 등 다른 역할까지 겸하며 서비스를 런칭한 경험이 다수 있습니다. 팀원마다 각기 다른 경험이 있기에, 협업하며 경험을 나누고 함께 성장하는 것을 좋아합니다.",
      "현재는 Claude와 Gemini를 여러 개인 프로젝트에 적용하고 있습니다. Orca를 사용하여 두 모델을 다루고 있으며 Claude를 메인 코딩, Gemini는 코드 리뷰 등의 사항을 담당하고 있습니다.",
      "기획·모바일·서버 등 직군의 경계가 흐려지면서, 개발자에게는 도메인 지식을 바탕으로 프로덕트를 성장시키는 역할이 더 중요해졌다고 생각합니다. 첫 회사인 셈웨어 때부터 기획·디자인·개발을 모두 맡아 온 경험이 이 흐름에서 강점이 될 것이라 믿으며, 빠르게 변해 온 프론트엔드 트렌드에 적응해 왔던 것처럼 지금의 변화에도 맞춰 나아갈 자신이 있습니다.",
    ],
  },
  experience: [
    {
      company: "삼분의일",
      logo: "/logos/onethird_logo.png",
      logoHeight: 24,
      role: "프론트엔드 개발 · 팀장",
      period: "2023.02 - 2024.05",
      summary:
        "삼분의일 커머스 페이지, 관리자 페이지, 매트리스 체험 예약 페이지, 차트 웹뷰 페이지 개발 등 웹 프론트 전체를 담당하였습니다.",
      works: [
        {
          name: "신규 자사몰 페이지 개발 및 디자인 시스템 개발",
          period: "2023.11 - 2024.04",
          members: 2,
          contribution: "55%",
          note: "신제품 스마트 매트리스 출시와 리브랜딩에 맞춰, 기존 백엔드 구조를 유지하면서 신규 디자인 시스템 기반으로 자사몰 프론트엔드를 전면 재구축한 프로젝트입니다.",
          description: [
            "프론트엔드 단독으로 아키텍처 설계, 코딩 컨벤션 수립 및 문서화, 개발 전 과정 주도",
            "자사몰 특성을 고려해 Next.js를 도입하고 Zustand·React-Query 기반 상태 관리 설계",
            "Storybook으로 디자인 시스템을 구축하고 디자이너와 협업하며 UI 일관성 유지 및 지속 개선",
            "토스페이먼츠 중심의 신규 결제 연동 및 기존 쿠폰 정책의 무중단 호환 구현",
            "Next.js 번들 크기 관리 및 이미지 최적화 적용",
          ],
          stack: [
            "Next.js",
            "React-Query",
            "Zustand",
            "Storybook",
            "Tailwind CSS",
            "Vite",
          ],
        },
        {
          name: "신제품 홍보 페이지 및 체험관 예약 페이지 개발",
          period: "2023.07 - 2023.10",
          members: 1,
          contribution: "100%",
          note: "신제품 '슬립큐브'의 정식 판매 전 사전 홍보 및 오프라인 체험관 예약을 위한 웹 페이지 구축 프로젝트입니다.",
          description: [
            "기존 체험관 서버 API를 연동해 홍보·예약 프론트엔드 전 영역 단독 개발",
            "카카오맵 API를 연동해 4개 체험관 위치 안내를 제공하고, 예약 완료 시 알림톡 확정 메시지 발송 연동",
            "채널톡을 연동해 CS팀의 신제품 관련 문의 응대 파이프라인 구축",
            "[성과] 슬립큐브가 배치된 체험관의 체험 가능 타임 중 약 80% 예약률 달성",
          ],
          stack: ["React", "Zustand", "Tailwind CSS"],
        },
        {
          name: "슬립큐브 관리자 페이지 프로젝트",
          period: "2023.05 - 2023.07",
          members: 2,
          contribution: "60%",
          note: "슬립큐브의 생산 코드 관리, 기기 설정·제어, 테스트 수면 데이터 확인을 위한 사내 관리자 페이지 구축 프로젝트입니다.",
          description: [
            "백엔드를 제외한 기획·디자인·프론트엔드 개발·배포 전 과정 단독 주도",
            "사용자별 슬립큐브 시스템 설정·정보 조회 및 역할별 권한 분기(페이지/관리 범위 제어) 구현",
            "슬립큐브 기기 일부 펌웨어 원격 제어 기능 개발",
            "내부 테스트 중인 수면 센서 데이터를 차트로 시각화하고 엑셀(Excel) 파일로 내보내는 기능 구현",
            "반응형 레이아웃 및 다크모드 지원으로 다양한 업무 환경 대응",
          ],
          stack: ["React", "Zustand", "Tailwind CSS", "Vite"],
        },
        {
          name: "슬립큐브 수면 데이터 차트 웹뷰 페이지",
          linkLabel: "슬립큐브 제품 페이지",
          period: "2023.02 - 2023.05",
          members: 3,
          contribution: "50%",
          note: "신제품 슬립큐브 앱 내 핵심 화면인 수면 데이터 차트 웹뷰 구축 프로젝트입니다.",
          description: [
            "수면 차트 웹뷰 프론트엔드 전체 개발 담당",
            "수면 종료 후 정리된 데이터를 날짜별로 조회할 수 있도록 일간·주간·월간 지표 및 수면 중 뒤척임 횟수 등 다차원 데이터 시각화",
            "데이터 캐싱을 적용해 이미 조회한 날짜 재방문 시 빠른 로딩 구현",
            "Chart.js 레퍼런스(공식 Discussions 등) 분석 및 커스터마이징을 통해 기획·디자인 요구사항에 맞춘 차트 완성",
          ],
          stack: [
            "React",
            "React-Query",
            "Zustand",
            "Chart.js",
            "Styled-Components",
            "Vite",
          ],
          link: "https://3boon1.com/product/%EC%8A%AC%EB%A6%BD%ED%81%90%EB%B8%8C-%ED%8D%BC%EC%8A%A4%EB%84%90-%EC%88%98%EB%A9%B4%EC%98%A8%EB%8F%84-%EC%BC%80%EC%96%B4-%EC%8B%9C%EC%8A%A4%ED%85%9C/92/category/70/display/1/",
        },
      ],
    },
    {
      company: "정육각",
      logo: "/logos/jyg_logo.svg",
      logoHeight: 30,
      role: "프론트엔드 개발",
      period: "2021.09 - 2023.01",
      summary:
        "정육각 커머스 페이지의 초기 서비스부터 쌓인 5년간의 기술부채를 해결하고 커머스 페이지를 책임졌으며 초록마을과 M&A 이후 신규 커머스 페이지 초샵 프로젝트에서 회원과 상품 및 주문 도메인을 담당하였습니다.",
      works: [
        {
          name: '정육각과 초록마을을 결합한 새로운 커머스 "초샵" 개발',
          period: "2022.05 - 2022.12",
          members: 4,
          contribution: "30%",
          note: "정육각과 초록마을 합병 이후 통합 커머스 플랫폼 구축을 목표로 진행한 신규 커머스 프로젝트입니다. (회사 사정으로 개발 중단)",
          description: [
            "기존 Vue 기반 커머스 웹에서 팀원들의 숙련도와 선호도를 고려해 Next.js(React) 스택으로 전환",
            "도메인 단위 분업 구조에서 핵심 영역인 회원·상품·주문 도메인 프론트엔드 개발 담당",
            "디자이너와 협업해 페이지 시안 및 디자인 시스템 컴포넌트를 사전 협의하고, Atomic Design 기반 폴더 구조로 구현",
            "Zustand·React-Query 기반 상태 관리 설계 및 Cypress를 활용한 테스트 환경 구성",
          ],
          stack: [
            "React",
            "Next.js",
            "Styled-Components",
            "Zustand",
            "React-Query",
            "Cypress",
            "Storybook",
          ],
        },
        {
          name: "정육각 커머스 페이지 마이그레이션 및 서비스 운영",
          period: "2021.10 - 2022.04",
          members: 2,
          contribution: "80%",
          note: "5년간 누적된 커머스 페이지의 기술부채를 해소하고 서비스 운영 안정성을 높이기 위해 진행한 마이그레이션 및 라이브 운영 프로젝트입니다.",
          description: [
            "마이그레이션 전 과정과 기간 중 라이브 서비스 운영·개선을 병행 담당 (기획·디자인·개발 협업)",
            "Vue2→Vue3 전환 및 상태 관리 도구를 Vuex에서 Pinia로 마이그레이션",
            "Firebase(인증·DB), ArgoCD(CI/CD), Datadog(데이터·지표 모니터링) 기반 환경에서 안정적인 배포 및 운영 수행",
            "5년간 쌓인 장바구니~결제 레거시 코드의 히스토리를 분석해 불필요한 로직을 정리하고 구조 전면 개선",
            "[성과] 장바구니 담기 시점부터 발생하던 과도한 Firebase 참조 구조를 개선하고, 결제 단계의 쿠폰 계산 등 검증 로직을 간소화해 장바구니 확인~결제 구간 속도·성능 약 30% 개선",
          ],
          stack: ["Vue2", "Vue3", "Pinia", "Firebase", "ArgoCD", "Datadog"],
        },
      ],
    },
    {
      company: "셈웨어",
      logo: "/logos/cemware_logo.svg",
      logoHeight: 24,
      role: "프론트엔드 개발",
      period: "2018.06 - 2021.09",
      summary:
        "정부과제와 각종 플랫폼 및 웹 에디터 프로젝트를 다수 담당하여 개발하였습니다.",
      works: [
        {
          name: '수학 PPT "워크북" 개발',
          linkLabel: "워크북 바로가기",
          period: "2021.06 - 2021.09",
          members: 1,
          contribution: "100%",
          note: "자사 웹 수학 그래프 도구(MathFreeOn, Math2D)를 슬라이드에 임베딩해 동적인 수학 발표 자료를 제작하는 웹 프레젠테이션 도구 개발 프로젝트입니다.",
          description: [
            "기획·UI 디자인·프론트엔드 개발 전 과정 단독 수행 (구글 슬라이드·미리캔버스 UX 레퍼런스 반영)",
            "다중 텍스트 박스·서식·LaTeX 수식 입력을 지원하는 경량 에디터로 Quill Editor를 도입하고, 히스토리 기반 Undo/Redo 기능 구현",
            "슬라이드 썸네일 전체 DOM 렌더링 부하를 줄이기 위해 Canvas 기반 이미지 추출·렌더링 방식으로 성능 최적화",
          ],
          stack: ["React", "Redux", "Quill Editor", "Webpack"],
          link: "https://www.steamup.academy/ko/workbook",
        },
        {
          name: "온라인 토픽(TOPIK) 문제은행 관리자 페이지 개발",
          period: "2021.04 - 2021.06",
          members: 2,
          contribution: "60%",
          note: "온라인 TOPIK 연습문제·모의고사 출제 및 검수 업무를 위한 관리자 페이지 구축 프로젝트입니다.",
          description: [
            "TOPIK 전문 교사 2인과 지속 협업하며 문제 생성 전 영역 개발 담당",
            "문항 번호·유형(듣기, 지문 기반 등)별 정형화된 문제 템플릿 자동 불러오기 기능 구현",
            "외부 문서(Word 등)에서 작성한 문항·선지를 복사·붙여넣기하면 입력 필드에 자동 파싱·채움 처리되도록 제작 효율 개선",
            "관리자 등급별 권한을 분리해 '문제 생성 → 검토·승인 → 승인 문항 관리' 검수 워크플로우 구축",
          ],
          stack: ["React", "Redux"],
        },
        {
          name: "정부과제 똑똑수학 평가용 문제 풀이 개발",
          period: "2020.07 - 2020.12",
          members: 5,
          contribution: "25%",
          note: "정부과제로 진행된 초등 수학 학습 시스템 '똑똑수학(toctocmath.kr)'의 평가(기초연산·단원평가) 기능을 기존 Unity 앱에서 웹 기반으로 이식한 프로젝트입니다.",
          description: [
            "기초연산·단원평가 각 10개 단원 중 4개 단원의 문제 풀이 화면 및 채점 데이터 취합·교사 전송 기능 구현",
            "기존 Unity 앱과의 UX 이질감을 최소화하기 위해 숫자 블록 등 인터랙티브 그래픽 요소를 SVG·Canvas로 구현",
          ],
          stack: ["React", "Redux"],
        },
        {
          name: "종합 교육 플랫폼 프로젝트",
          period: "2020.04 - 2020.06",
          members: 5,
          contribution: "35%",
          note: "강의 전체뿐 아니라 원하는 목차만 개별 결제해 수강할 수 있는 종합 교육 플랫폼 구축 프로젝트입니다.",
          description: [
            "대학 인턴 3인을 포함한 5인 팀으로 협업하며 강의 등록·상세·결제 핵심 영역 담당",
            "강의 전체 금액과 목차별 개별 금액을 분리 설정할 수 있는 등록 기능 및 사용자 선택형(전체/목차별) 결제 플로우 구현",
            "인기·프리미엄 등 기준별 강의 분류 리스트 화면 개발",
          ],
          stack: ["Vue2", "Vuex"],
        },
        {
          name: "수학 뉴스피드 플랫폼 개발",
          period: "2019.11 - 2020.03",
          members: 2,
          contribution: "60%",
          note: "자사 수학 그래프 도구(Math2D)를 게시글에 임베딩해 사용자가 직접 그래프를 조작·공유할 수 있는 수학 커뮤니티 뉴스피드 개발 프로젝트입니다.",
          description: [
            "기획·서버를 제외한 디자인 및 프론트엔드 개발 전체 담당",
            "게시글 내 정적 이미지 대신 Math2D 그래프를 인터랙티브하게 임베딩해 조회자가 직접 수정·확인할 수 있도록 구현",
            "React-Query 기반 무한 스크롤 피드 및 게시글 작성 시 데코레이터·@멘션 기능 구현",
          ],
          stack: ["React", "React-Query", "Redux"],
        },
        {
          name: "정부과제 알지오매스 모둠 및 프로필 편집 기능 개발",
          period: "2019.07 - 2019.10",
          members: 3,
          contribution: "40%",
          note: "초등 저학년 대상 정부과제 온라인 수학 그래프 서비스 '알지오매스(algeomath.kr)'의 학급별 독립 모둠 공간 및 학생 프로필 편집 기능 개발 프로젝트입니다.",
          description: [
            "모둠 및 프로필 편집 프론트엔드 전 영역 담당",
            "모둠 검색·가입 신청 후 교사 승인 가입 또는 모둠 코드 입력을 통한 즉시 가입 플로우 구현",
            "학급별 독립 모둠 뉴스피드(모둠 프로필·배경 커스터마이징) 및 학생 프로필·가입 모둠 관리 화면 구현으로 다수 학급의 수업 그래프 공유 공간으로 활용",
          ],
          stack: ["jQuery", "JSP(eGovFramework)"],
        },
        {
          name: "MathFreeOn 코드 에디터 개발",
          period: "2019.03 - 2019.06",
          members: 2,
          contribution: "70%",
          note: "자사 온라인 수학 그래프 도구(MathFreeOn)에서 코드를 편집하고 실시간 그래프 실행 결과를 확인하는 웹 IDE 구축 프로젝트입니다.",
          description: [
            "Ace Editor 기반 온라인 코드 편집기(테마·글꼴 커스터마이징) 및 실시간 그래프 렌더링 결과 화면 프론트엔드 전체 개발",
            "rc-tree와 서버 API를 연동해 폴더·파일 트리 구조를 관리하고, 파일 경로 변경 시 변경 전/후 경로를 서버에 실시간 동기화",
          ],
          stack: ["React", "Ace Editor", "Webpack", "rc-tree"],
        },
      ],
    },
  ] satisfies Experience[],
  projects: [
    {
      title: "AI 웹 QA 데스크톱 앱 (QA Pilot)",
      period: "2026.12 - 현재",
      description: [
        "대상 웹 코드에 테스트 코드를 한 줄도 작성하지 않고, 한글 체크리스트만으로 로컬부터 운영 URL까지 자동 검증하는 데스크톱 AI 웹 QA 도구",
        "초기 개발 속도와 Playwright(Node.js) 호환성을 위해 Electron(electron-vite)·React·TypeScript·SQLite 모노레포로 구축하되, 추후 Rust(Tauri) 기반 경량 데스크톱 앱이나 CLI·CI 환경으로 전환·확장할 수 있도록 코어 QA 엔진(packages/core)을 Electron 의존성 0%로 분리 설계",
        "Playwright 0토큰 URL 크롤링·압축 후 LLM 1회 호출로 체크리스트 초안을 생성하고, 통과한 스텝을 시맨틱 로케이터로 컴파일해 2회차부터 AI 호출 0회로 고속 재실행",
        "UI 변경 시 승인 기반 자가복구(Self-Healing), 실행 전/후 회귀 비교, 오류 판정 통일·예상 오류(401/403 등), 검증된 캐시의 표준 Playwright(.spec.ts) 코드 내보내기를 지원",
        "커스텀 환경·역할별 다중 세션과 1st-party 한정(CDP Fetch) 커스텀 인증 헤더를 OS 네이티브 암호화(safeStorage)로 보관하며, BYOK API·로컬 CLI 이중 연결 및 6종 테마를 구현",
        "단위 테스트 1,304개와 Electron E2E 12종·패키징 실기동 검증을 구축해 Windows 설치형·포터블(.exe)로 배포",
      ],
      stack: ["Electron", "React", "TypeScript", "Zustand", "Tailwind CSS", "Playwright", "SQLite", "Vitest"],
      links: [
        { label: "Windows 다운로드 (v0.1.0)", href: "https://github.com/MoGyeongTae/qa-pilot/releases/tag/v0.1.0" },
        { label: "Github", href: "https://github.com/MoGyeongTae/qa-pilot" },
        { label: "설계 문서 (Wiki)", href: "https://github.com/MoGyeongTae/qa-pilot/wiki" },
      ],
    },
    {
      title: "월간 가계부 웹 서비스",
      period: "2026.12 - 현재",
      description: [
        "월간 캘린더 기반으로 수입·지출·예산·정기·할부·통계를 한 화면에서 관리할 수 있는 풀스택 웹 가계부 프로젝트",
        "기획·디자인·프론트엔드·백엔드·인프라 배포까지 전 과정을 직접 담당",
        "Next.js(정적 Export)·TanStack Query·Zustand·Tailwind CSS·Chart.js로 프론트를 구성하고, 회원가입 없이 바로 기능을 써볼 수 있는 1클릭 체험 모드를 구현",
        "NestJS·Prisma·Supabase(PostgreSQL)로 REST API와 JWT·Refresh 쿠키 인증을 구축",
        "프론트는 AWS Amplify, 백엔드는 AWS Lightsail(Docker + Caddy 자동 HTTPS)로 분리 배포하여 운영 중",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "TanStack Query",
        "Zustand",
        "Tailwind CSS",
        "Chart.js",
        "NestJS",
        "Prisma",
        "Supabase",
        "AWS Amplify",
        "AWS Lightsail",
      ],
      links: [
        { label: "서비스 바로가기", href: "https://budget.kanggu7.com" },
        {
          label: "Github (Frontend)",
          href: "https://github.com/MoGyeongTae/account-book",
        },
        {
          label: "Github (Backend)",
          href: "https://github.com/MoGyeongTae/account-book-server",
        },
      ],
    },
    {
      title: "포스트잇 메모 앱",
      period: "2026.11",
      ongoing: true,
      description: [
        "휴대폰에서 단순한 메모기능 뿐만 아니라 위젯을 지원하여 배경화면에 포스트잇으로 메모를 붙여놓을 수 있는 앱 프로젝트",
        "첫 RN 프로젝트로서 앱 공부를 위해 기획 및 개발",
        "스타일링과 상태관리의 용이함을 위해 웹 프론트부터 쓰던 Zustand와 Tailwind CSS를 채용",
        "메모 데이터는 별도의 DB대신 SQLite 사용하여 관리",
        "갤럭시 메모앱을 참고하여 메모의 스타일링을 일부 지원",
      ],
      stack: ["React-Native", "Expo", "Zustand", "Tailwind CSS"],
      links: [
        { label: "Github", href: "https://github.com/MoGyeongTae/gt-memo-app" },
      ],
    },
    {
      title: "웹 리듬게임 프로젝트",
      period: "2026.10 - 현재",
      description: [
        "웹 브라우저에서 바로 즐길 수 있는 4키(4K) 리듬게임 프로젝트",
        "Canvas로 시작해 PixiJS와 Web Audio API 기반으로 전환하여 단타·롱노트 판정, 타격 이펙트, 오디오 싱크 보정을 구현",
        "기본 내장 3곡 외에도 osu!mania 4K 채보(.osz)를 브라우저에서 직접 파싱·변환해 IndexedDB에 로컬 저장하고 플레이할 수 있도록 구성",
        "배속·오프셋·키 바인딩·볼륨·판정선/레인 위치·노트 두께·배경 재킷 어둡기·즐겨찾기 등 플레이 커스터마이징 기능을 지원",
        "백엔드 없이 정적 웹 앱으로 구성해 AWS Amplify로 배포하여 운영 중",
      ],
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "PixiJS",
        "Zustand",
        "Web Audio API",
        "IndexedDB",
        "AWS Amplify",
      ],
      links: [
        { label: "서비스 바로가기", href: "https://rhythm.kanggu7.com" },
        { label: "Github", href: "https://github.com/MoGyeongTae/rhythm-gt" },
      ],
    },
    {
      title: "일정 관리 프로젝트",
      period: "2026.9",
      ongoing: true,
      description: [
        "게임을 같이하는 4명이서 서로의 일정을 확인하여 같이 게임이 가능한 시간대를 알 수 있고 일주일 종합 일정을 볼 수 있게 하는 프로젝트",
        "기획, 프론트, 백엔드 전부 담당",
        "react-big-calendar를 통해 일정표를 관리하고 볼 수 있게 하였음",
        "서버는 Express, DB는 Supabase를 사용하여 구성하였음",
        "일정을 Claude 등을 통해 조회 등을 할 수 있게 추후에 MCP 서버를 별도로 구현할 예정",
      ],
      stack: [
        "React",
        "Next.js",
        "Zustand",
        "Tailwind CSS",
        "React-big-calendar",
        "Express",
        "Supabase",
      ],
      links: [
        {
          label: "Github (Frontend)",
          href: "https://github.com/MoGyeongTae/loa-schedule",
        },
        {
          label: "Github (Backend)",
          href: "https://github.com/MoGyeongTae/loa-schedule-server",
        },
      ],
    },
    {
      title:
        "로스트아크 게임 경매장 알리미 및 시세 차트 페이지 ( 프로젝트명 : 로아옥션 )",
      period: "2025.02 - 2025.03",
      description: [
        "MMORPG 게임 로스트아크의 경매장에서 아이템 및 가격을 설정해두고 해당 가격 이하의 매물이 올라오면 알 수 있도록 기획된 프로젝트",
        "사용에 용이하도록 인게임 경매장과 UI를 최대한 비슷하게 가져갔고 유저마다 게임사에서 발급받을 수 있는 API 키를 입력받아 경매장을 지속적으로 읽도록 하였음",
        "DB는 Firebase에 GCP를 통하여 배포",
      ],
      stack: ["React", "Vite", "Zustand", "Emotion", "Radix-UI", "Firebase"],
      links: [
        {
          label: "당시 커뮤니티 홍보링크",
          href: "https://www.inven.co.kr/board/lostark/4821/104253",
        },
      ],
    },
    {
      title: "[외주] Authlabs 설문 작성 및 만족도 데이터 관리 페이지",
      period: "2024.05",
      description: [
        "Authlabs(오스랩스) 외주 프로젝트",
        "Authlabs가 진행하던 외주 프로젝트에 참여하였음",
        "기능 중 설문조사 템플릿 관리, 설문조사 UI, 설문조사 데이터 엑셀 다운&업로드 구현 등을 담당",
      ],
      stack: ["Vue3", "Vite", "Pinia"],
    },
    // {
    //   title: "진행 중인 프로젝트명",
    //   period: "2026.10",
    //   ongoing: true,
    //   description: "설명",
    //   stack: ["React", "Typescript"],
    //   links: [
    //     { label: "GitHub", href: "https://github.com/아이디/저장소" },
    //     { label: "사이트", href: "https://주소" },
    //   ],
    // },
  ] satisfies Project[],
  skills: {
    "Language / Core": ["Javascript / Typescript", "React", "Vue"],
    Framework: ["Next.js"],
    "State-Management": ["Zustand", "Redux", "TanStack Query"],
    Styling: ["Styled-Components", "Emotion", "Tailwind CSS", "CSS / Sass"],
    Building: ["Vite", "Webpack", "Turborepo"],
    Collaboration: ["Figma", "Jira", "Notion", "Confluence", "Trello"],
    "AI Tools": ["Claude", "Gemini"],
  } as Record<string, string[]>,
  contact: {
    email: "alska6416@gmail.com",
    github: "https://github.com/MoGyeongTae",
    // blog: "https://...",   ← 필요하면 주석을 풀어서 적으세요. 없으면 버튼이 안 보여요.
  } as { email: string; github?: string; blog?: string },
};
