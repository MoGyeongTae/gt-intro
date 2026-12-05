// 페이지에 들어가는 모든 내용은 이 파일에서만 수정

/** 회사에서 맡은 프로젝트 하나 */
export type Work = {
  /** 프로젝트명 */
  name: string;
  /** 프로젝트 기간 (예: "2023.02 - 2023.08", 진행 중이면 "2024.01 - 현재") */
  period?: string;
  /** 한 줄 개요 — 무엇을 만들었는지 (카드 제목 아래 진하게) */
  overview?: string;
  /** 핵심 업무·성과 3~5개 — label(굵은 키워드) + text(짧은 설명) */
  points?: { label: string; text: string }[];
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
  tagline: "디테일을 중요시 여기는 개발자",
  /**
   * 소개 섹션 옆 사진 (public/ 기준, 예: "/photo.jpg"). 비워 두면 빈 자리 표시가 보여요.
   * 4:5 세로 비율 칸에 꽉 채워 잘리니, 얼굴이 잘리면 photoPosition으로 기준점을 옮겨요.
   */
  photo: "/profile/mgt_profile.jpg",
  /** 사진에서 보여줄 기준점 (CSS object-position, 예: "50% 30%" = 가운데·조금 위쪽) */
  photoPosition: "50% 30%",
  /**
   * 소개 섹션
   *  - lead: 첫 문장 (크게)
   *  - points: 제목 + 짧은 본문
   */
  about: {
    lead: "안녕하세요! 전체적인 흐름과 동작을 유저 친화적으로 설계하는 5년차 프론트엔드 개발자 모경태입니다.",
    points: [
      {
        title: "개발을 시작한 계기",
        body: "친구를 따라 들어간 특성화 고등학교에서 얼떨결에 개발을 시작했지만, 프론트 개발이 적성에 맞고 재미있어 열심히 파고들었습니다. 고등학교 2학년부터 개발자로서 좋은 경험을 하며 커리어를 쌓아 왔습니다.",
      },
      {
        title: "기획부터 런칭까지, 함께",
        body: "React/Next.js 기반으로 정부과제, 웹 에디터, 커머스 등 다양한 서비스를 개발했고, 기획 등 다른 역할까지 겸하며 서비스를 런칭한 경험이 다수 있습니다. 팀원마다 각기 다른 경험이 있기에, 협업하며 경험을 나누고 함께 성장하는 것을 좋아합니다.",
      },
      {
        title: "디테일",
        body: "같은 방향성의 결과물이어도 디테일의 차이가 유저의 경험과 선호를 이끌어 낸다고 생각합니다. 기능 하나하나를 만드는 것도 중요하지만, 결국 그 기능들을 완성도 있게 만드는 것은 디테일입니다.",
      },
      {
        title: "AI 시대의 프론트엔드",
        body: "현재는 Claude와 Cursor를 주로 사용해 여러 개인 프로젝트에 적용하고 있습니다. 기획·모바일·서버 등 직군의 경계가 흐려지면서, 개발자에게는 도메인 지식을 바탕으로 프로덕트를 성장시키는 역할이 더 중요해졌다고 생각합니다. 첫 회사인 셈웨어 때부터 기획·디자인·개발을 모두 맡아 온 경험이 이 흐름에서 강점이 될 것이라 믿으며, 빠르게 변해 온 프론트엔드 트렌드에 적응해 왔던 것처럼 지금의 변화에도 맞춰 나아갈 자신이 있습니다.",
      },
    ],
  },
  experience: [
    {
      company: "삼분의일",
      logo: "/logos/onethird_logo.png",
      logoHeight: 24,
      role: "프론트엔드 개발",
      period: "2023.02 - 2024.05",
      summary:
        "삼분의일 커머스 페이지, 어드민 페이지, 매트리스 체험 예약 페이지, 차트 웹뷰 페이지 개발 등 웹 프론트 전체를 담당하였습니다.",
      works: [
        {
          name: "신규 자사몰 페이지 및 디자인 시스템 개발",
          period: "2023.11 - 2024.04",
          contribution: "100%",
          overview: "신제품 슬립큐브 출시와 함께 진행한 리브랜딩 자사몰의 웹 프론트 개발 전체를 담당",
          points: [
            { label: "아키텍처", text: "자사몰 규모를 고려해 Next.js 기반으로 개발, 상태관리는 Zustand · React-Query" },
            { label: "디자인 시스템", text: "리브랜딩 과정에서 디자이너와 정의한 디자인 시스템을 Storybook으로 문서화" },
            { label: "결제 · 이관", text: "토스 · 네이버 · 카카오페이 결제를 개발하고 기존 커머스의 쿠폰 정책 등을 완전히 이관" },
          ],
          stack: ["Next.js", "React-Query", "Zustand", "Storybook", "Tailwind CSS", "Vite"],
        },
        {
          name: "슬립큐브 체험관 예약 페이지 및 홍보 랜딩 페이지",
          period: "2023.07 - 2023.10",
          contribution: "100%",
          overview: "슬립큐브 출시를 앞두고 전용 체험관 예약 페이지와 신제품 홍보 페이지를 기획 · 개발",
          points: [
            { label: "예약 플로우", text: "지도 API로 체험관 위치 확인 → 날짜 · 시간 선택 → 예약이 확정되면 카카오톡 알림 발송" },
            { label: "성과", text: "체험관 릴리즈 후 예약 가능 시간의 80%가 예약됨" },
            { label: "CS 연동", text: "홍보 페이지에 채널톡을 연동해 CS팀이 슬립큐브 Q&A를 바로 응대할 수 있도록 구성" },
          ],
          stack: ["React", "Zustand", "Tailwind CSS"],
        },
        {
          name: "슬립큐브 어드민 페이지",
          period: "2023.05 - 2023.07",
          contribution: "100%",
          overview: "슬립큐브 데이터와 사용 유저를 관리하는 어드민 페이지를 디자인부터 개발 · 배포까지 전담",
          points: [
            { label: "유저 관리", text: "유저별 슬립큐브 시스템 설정 · 정보 조회를 개발하고, 요구사항 외에 필요한 기능을 직접 찾아 추가" },
            { label: "데이터 시각화", text: "사내 테스트 중인 수면 센서 데이터를 차트로 시각화하고 엑셀로 추출할 수 있게 개발" },
            { label: "사용성", text: "다크모드와 반응형을 적용해 모바일 환경에서도 원활히 확인 가능" },
          ],
          stack: ["React", "Zustand", "Tailwind CSS", "Vite"],
        },
        {
          name: "슬립큐브 수면 데이터 차트 웹뷰 페이지 (수면리포트)",
          linkLabel: "슬립큐브 제품 페이지",
          period: "2023.02 - 2023.05",
          contribution: "100%",
          overview: "슬립큐브 앱의 핵심 화면 중 하나인 수면 데이터 차트 웹뷰를 개발",
          points: [
            { label: "차트 구현", text: "여러 유형의 차트가 필요해 Chart.js를 채택하고, 레포지토리 Discussions를 참고해 웹뷰용 차트 구현" },
            { label: "긴급 대응", text: "프로젝트 2주 차에 급히 필요해진 투자자용 화면을 빠르게 개발해 대응" },
            { label: "리뉴얼", text: "이어진 디자인 리뉴얼도 일정 내에 확실히 마무리" },
          ],
          stack: ["React", "React-Query", "Zustand", "Chart.js", "Styled-Components", "Vite"],
          link: "https://3boon1.com/product/%EC%8A%AC%EB%A6%BD%ED%81%90%EB%B8%8C-%ED%8D%BC%EC%8A%A4%EB%84%90-%EC%88%98%EB%A9%B4%EC%98%A8%EB%8F%84-%EC%BC%80%EC%96%B4-%EC%8B%9C%EC%8A%A4%ED%85%9C/92/category/70/display/1/",
        },
      ],
    },
    {
      company: "정육각",
      logo: "/logos/jyg_logo.svg",
      logoHeight: 30,
      role: "프론트엔드 개발",
      period: "2021.09 - 2022.12",
      summary: "정육각 커머스 페이지의 초기 서비스부터 쌓인 5년간의 기술부채를 해결하고 커머스 페이지를 책임졌으며 초록마을과 M&A 이후 신규 커머스 페이지 초샵 프로젝트에서 회원과 상품 및 주문 도메인을 담당하였습니다.",
      works: [
        {
          name: "초샵 프로젝트",
          period: "2022.05 - 2022.12",
          members: 4,
          contribution: "30%",
          overview: "초록마을 M&A 이후 기획된 신규 커머스 초샵에서 회원 · 상품 · 주문 도메인을 담당",
          points: [
            { label: "기술 전환", text: "Vue 기반이던 웹 프론트를 팀원들과 논의해 React 기반 Next.js로 전환, 상태관리는 Zustand · React-Query" },
            { label: "디자인 협업", text: "디자이너와 시안 · 디자인 시스템 컴포넌트를 먼저 의논하고, Atomic Design 기반 폴더 구조로 페이지 개발" },
            { label: "테스트", text: "Cypress 기반으로 테스트 구성" },
          ],
          stack: ["React", "Next.js", "Styled-Components", "Zustand", "React-Query", "Cypress", "Storybook"],
        },
        {
          name: "커머스 페이지 Vue3 마이그레이션 및 서비스 개발",
          period: "2021.10 - 2022.04",
          members: 2,
          contribution: "80%",
          overview: "정육각 커머스의 기술부채를 해결하는 Vue3 마이그레이션과 신규 서비스 운영개발을 담당",
          points: [
            { label: "마이그레이션", text: "기존 코드와 히스토리를 해석해 덜어낼 부분은 과감히 덜어내고, 개선할 수 있는 코드는 전부 개선" },
            { label: "운영개발", text: "마이그레이션과 함께 기존 커머스의 신규 서비스 개발 · 운영" },
            { label: "인프라", text: "인증 · DB는 Firebase, CI/CD는 ArgoCD, 데이터 모니터링은 DataDog 사용" },
          ],
          stack: ["Vue2", "Vue3", "Pinia", "Firebase", "ArgoCD", "DataDog"],
        },
      ],
    },
    {
      company: "셈웨어",
      logo: "/logos/cemware_logo.svg",
      logoHeight: 24,
      role: "프론트엔드 개발",
      period: "2018.06 - 2021.09",
      summary: "정부과제와 각종 플랫폼 및 웹 에디터 프로젝트를 다수 담당하여 개발하였습니다.",
      works: [
        {
          name: "수학 PPT 워크북 프로젝트",
          linkLabel: "워크북 바로가기",
          period: "2021.06 - 2021.09",
          contribution: "100%",
          overview: "MathFreeOn 등 자사 수학 그래프를 넣을 수 있는 PPT 제작 서비스를 기획 · 디자인 · 개발까지 전담",
          points: [
            { label: "UI/UX", text: "구글 프레젠테이션의 UI/UX와 미리캔버스의 요소 편집 방식을 참고해 설계" },
            { label: "수학 그래프", text: "슬라이드 안에서 수학 그래프를 직접 편집할 수 있어 더 확실한 시각자료로 활용" },
            { label: "편집 기능", text: "슬라이드 콘텐츠 기록 기반 실행취소(undo), Quill Editor로 서식 · LaTeX를 지원하는 텍스트 박스 구현" },
          ],
          stack: ["React", "Redux", "Quill Editor", "Webpack"],
          link: "https://www.steamup.academy/ko/workbook",
        },
        {
          name: "온라인 토픽 문제은행 관리자 페이지",
          period: "2021.04 - 2021.06",
          members: 2,
          contribution: "60%",
          overview: "TOPIK 온라인 교육 사이트의 문제은행을 관리하는 관리자 페이지 개발",
          points: [
            { label: "문제 템플릿", text: "문제 번호를 고르면 해당 유형의 템플릿으로 문제를 만들고, 만든 문제를 모아 모의평가로 구성" },
            { label: "검토 절차", text: "관리자 등급에 따라 생성 · 검토 · 승인 · 관리 단계를 나눠 검증된 문제와 평가만 제작" },
            { label: "현업 피드백", text: "TOPIK 전문 교사 2분을 초빙해 피드백을 받으며 지속적으로 기능 개선" },
          ],
          stack: ["React", "Redux"],
        },
        {
          name: "셈웨어 자사 페이지 리뉴얼",
          period: "2021.01 - 2021.03",
          contribution: "100%",
          overview: "10년 가량 된 회사 홈페이지를 리뉴얼하고 셈웨어가 이룬 것들을 업데이트",
          points: [{ label: "담당", text: "프론트엔드 영역 전체 개발" }],
          stack: ["React"],
        },
        {
          name: "[정부과제] 똑똑수학 문제풀이 및 평가 개발",
          period: "2020.07 - 2020.12",
          members: 5,
          contribution: "25%",
          overview: "정부과제 똑똑수학의 학생평가용 온라인 문제풀이 개발",
          points: [
            { label: "평가 구성", text: "기초연산풀이(모의평가)와 단원평가 2가지로 구분해 개발" },
            { label: "결과 취합", text: "학생이 최종 제출하면 선생님이 학생별 결과를 모아 확인" },
            { label: "그래픽", text: "팀원별로 4개 단원을 담당, 숫자블럭 등 그래픽 요소는 SVG · 캔버스로 구현" },
          ],
          stack: ["React", "Redux"],
        },
        {
          name: "온라인 종합 교육 플랫폼 프로젝트",
          period: "2020.04 - 2020.06",
          members: 5,
          contribution: "35%",
          overview: "수학 외에도 종합 교육 분야로 나아가기 위한 온라인 교육 플랫폼",
          points: [
            { label: "핵심 기능", text: "교육 등록 · 교육 상세 · 결제 등 핵심 기능 담당" },
            { label: "부분결제", text: "교육 전체가 아닌 목차 단위로 부분결제해 원하는 부분만 수강 가능" },
            { label: "협업", text: "Vue · Vuex 기반으로 대학 인턴분들과 함께 인프런을 참고해 개발" },
          ],
          stack: ["Vue2", "Vuex"],
        },
        {
          name: "수학 뉴스피드 플랫폼 프로젝트",
          period: "2019.11 - 2020.03",
          contribution: "100%",
          overview: "수학 콘텐츠를 공유하고 소통하는 페이스북형 뉴스피드 플랫폼의 디자인 · 프론트 개발 전체를 담당",
          points: [
            { label: "콘텐츠 임베드", text: "MathFreeOn 등 자사 수학 콘텐츠를 iframe으로 등록하고, 글을 보는 사용자도 직접 편집 가능" },
            { label: "무한 스크롤", text: "React-Query로 피드 콘텐츠를 무한 스크롤로 로딩" },
            { label: "소셜 기능", text: "@멘션 등 페이스북의 기능을 다수 참고해 개발" },
          ],
          stack: ["React", "React-Query", "Redux"],
        },
        {
          name: "[정부과제] 알지오매스(Algeomath) 프로필 편집 및 모둠 기능 개발",
          period: "2019.07 - 2019.10",
          contribution: "40%",
          overview: "학급 내 공간인 모둠과 프로필 기능을 기획에 맞춰 개발, 관련 프론트 영역 전체를 담당",
          points: [
            { label: "모둠", text: "모둠 검색 · 가입 신청 → 선생님 승인 흐름과 모둠 전용 뉴스피드, 대표사진 등 차별화 요소 개발" },
            { label: "프로필", text: "메인 · 모둠 뉴스피드에 맞게 보이는 프로필 편집 기능 개발" },
            { label: "성과", text: "학생의 약 90%가 프로필을 등록할 만큼 의미 있는 기능" },
          ],
          stack: ["jQuery", "JSP(eGovFramework)"],
        },
        {
          name: "MathFreeOn 플랫폼 코드 에디터 개발",
          period: "2019.03 - 2019.06",
          contribution: "100%",
          overview: "MathFreeOn 플랫폼에서 코드를 편집하고 실행 화면을 확인하는 코드 에디터 개발",
          points: [
            { label: "에디터 선정", text: "기능 다양성 · 안정성 · 데이터 저장을 비교해 Ace Editor 채택, UI/UX는 CodePen · JSFiddle 참고" },
            { label: "실행 결과", text: "코드를 서버로 보내 받은 실행 결과를 별도 UI에 렌더링" },
            { label: "파일 트리", text: "rc-tree로 파일 트리를 제공해 편집한 내용을 정리" },
          ],
          stack: ["React", "Ace Editor", "Webpack", "rc-tree"],
        },
      ],
    },
  ] satisfies Experience[],
  projects: [
    {
      title: "[외주] Authlabs 설문 작성 및 만족도 데이터 관리 페이지",
      period: "2024.05",
      description: ["Authlabs(오스랩스) 외주 프로젝트", "Authlabs가 진행하던 외주 프로젝트에 참여하였음", "기능 중 설문조사 템플릿 관리, 설문조사 UI, 설문조사 데이터 엑셀 다운&업로드 구현 등을 담당",],
      stack: ["Vue3", "Vite", "Pinia"],
    },
    {
      title: "로스트아크 게임 경매장 알리미 및 시세 차트 페이지 ( 프로젝트명 : 로아옥션 )",
      period: "2025.02 - 2025.03",
      description: ["MMORPG 게임 로스트아크의 경매장에서 아이템 및 가격을 설정해두고 해당 가격 이하의 매물이 올라오면 알 수 있도록 기획된 프로젝트", "사용에 용이하도록 인게임 경매장과 UI를 최대한 비슷하게 가져갔고 유저마다 게임사에서 발급받을 수 있는 API 키를 입력받아 경매장을 지속적으로 읽도록 하였음", "DB는 Firebase에 GCP를 통하여 배포"],
      stack: ["React", "Vite", "Zustand", "Emotion", "Radix-UI", "Firebase", ],
      links : [
        { label : "당시 커뮤니티 홍보링크", href : "https://www.inven.co.kr/board/lostark/4821/104253"}
      ]
    },
    {
      title: "포스트잇 메모 앱",
      period: "2026.11",
      ongoing:true,
      description: ["휴대폰에서 단순한 메모기능 뿐만 아니라 위젯을 지원하여 배경화면에 포스트잇으로 메모를 붙여놓을 수 있는 앱 프로젝트", "첫 RN 프로젝트로서 앱 공부를 위해 기획 및 개발", "스타일링과 상태관리의 용이함을 위해 웹 프론트부터 쓰던 Zustand와 Tailwind CSS를 채용", "메모 데이터는 별도의 DB대신 SQLite 사용하여 관리", "갤럭시 메모앱을 참고하여 메모의 스타일링을 일부 지원"],
      stack: ["React-Native", "Expo", "Zustand", "Tailwind CSS"],
      links : [
        {label : "Github", href : "https://github.com/MoGyeongTae/gt-memo-app"}
      ]
    },
    {
      title: "일정 관리 프로젝트",
      period: "2026.9",
      ongoing:true,
      description: ["게임을 같이하는 4명이서 서로의 일정표를 확인하고 같이 게임이 가능한 시간대를 알 수 있고 일주일 종합 일정표를 볼 수 있게 하는 프로젝트", "기획, 프론트, 백엔드 전부 담당", "react-big-calendar를 통해 일정표를 관리하고 볼 수 있게 하였음", "서버는 Express, DB는 Supabase를 사용하여 구성하였음", "일정을 Claude 등을 통해 조회 등을 할 수 있게 추후에 MCP 서버를 별도로 구현할 예정"],
      stack: ["React", "Next.js", "Zustand", "Tailwind CSS", "React-big-calendar", "Express", "Supabase"],
      links : [
        {label : "Github", href : "https://github.com/MoGyeongTae/loa-schedule"},
      ]
    },
    {
      title: "웹 리듬게임 프로젝트",
      period: "2026.10",
      ongoing:true,
      description: ["웹 기반 리듬게임을 만들고 싶어서 시작하는 프로젝트", "리듬게임 그래픽은 캔버스로 시작하여 Pixi로 전환하여 개발", "별도의 채보 데이터를 통해 게임을 진행할 수 있으며 게임중 채보 데이터에 있는 시간초를 참고하여 판정을 저장함", "채보 데이터는 직접 전부 만들면 좋겠지만 음악을 분석하여 기본적인 박자에 맞는 채보데이터를 만드는 프로젝트와 같이 진행 예정"],
      stack: ["React", "Vite", "Pixi"],
      links : [
        {label : "Github", href : "https://github.com/MoGyeongTae/rhythm-gt"},
      ]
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
    "AI Tools" : ["Claude", "Cursor"],
  } as Record<string, string[]>,
  contact: {
    email: "alska6416@gmail.com",
    github: "https://github.com/MoGyeongTae",
    // blog: "https://...",   ← 필요하면 주석을 풀어서 적으세요. 없으면 버튼이 안 보여요.
  } as { email: string; github?: string; blog?: string },
};
