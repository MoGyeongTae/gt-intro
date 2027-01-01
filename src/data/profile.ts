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
      role: "프론트엔드 개발",
      period: "2023.02 - 2024.05",
      summary:
        "삼분의일 커머스 페이지, 관리자 페이지, 매트리스 체험 예약 페이지, 차트 웹뷰 페이지 개발 등 웹 프론트 전체를 담당하였습니다.",
      works: [
        {
          name: "신규 자사몰 페이지 및 디자인 시스템 개발",
          period: "2023.11 - 2024.04",
          members: 2,
          contribution: "55%",
          note: "기존 단순 매트리스와 침구류밖에 존재하지 않던 삼분의일 페이지를 신제품 스마트 매트리스 출시와 함께 리브랜딩을 위하여 기획된 신규 자사몰 프로젝트입니다. 백엔드는 대부분 그대로에 프론트엔드만 새로 작업하는 프로젝트였고 새로운 디자인 시스템을 기반으로 개발하여 일관성을 유지하였습니다.",
          description: [
            "프론트엔드 전체를 담당하여 개발하였습니다.",
            "단순 페이지가 아닌 자사몰인 만큼 여러가지를 고려해 Next.js로 개발 진행하였으며, 상태관리에는 Zustand와 React-Query를 사용",
            "디자인 시스템은 Storybook에 올리고 디자이너분과 논의하여 개선을 이어나감",
            "결제는 기존과 다르게 토스를 중심으로 연결했고 기존 쿠폰 정책은 문제없이 동작할 수 있도록 개발하였습니다.",
            "Next의 번들 크기 조절, 이미지 최적화 등 가능한 최적화를 진행하면서 개발",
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
          name: "슬립큐브 체험관 예약 페이지 및 홍보 랜딩 페이지",
          period: "2023.07 - 2023.10",
          contribution: "100%",
          note: "신제품인 슬립큐브를 실제로 판매하기 전 미리 홍보하고 해당 신제품을 체험 할 수 있도록 구성된 체험관을 예약할 수 있는 페이지로 기획된 프로젝트입니다. 체험관은 4군데 중 고른곳의 위치를 연동해둔 카카오맵 API를 통해 지도로 확인할 수 있고 예약 후 알림톡으로 확정 메시지를 전송하였습니다.",
          description: [
            "서버는 기존에 있던 체험관 기능을 사용하였고 프론트 전부 담당",
            "신제품 홍보 페이지 제작 후 채널톡도 연동하여 CS팀에서 슬립큐브 관련 문의를 처리할 수 있도록 하였음",
            "슬립큐브가 배치된 체험관의 체험 가능 타임중 80% 가량이 예약됨",
          ],
          stack: ["React", "Zustand", "Tailwind CSS"],
        },
        {
          name: "슬립큐브 관리자 페이지",
          period: "2023.05 - 2023.07",
          members: 2,
          contribution: "60%",
          note: "슬립큐브의 생산 및 관리를 원활히 할 수 있게 기획된 관리자 페이지입니다. 슬립큐브의 관리와 생산코드 관리, 테스트 데이터를 활용한 수면 차트까지 여러 기능을 담은 페이지 입니다.",
          description: [
            "기획과 디자인부터 개발, 배포까지 백엔드를 제외한 모든 부분을 담당",
            "유저별 슬립큐브의 시스템 설정, 정보 등 필요한 정보를 볼 수 있고 관리할 수 있도록 하였음",
            "권한을 나누어 사용자마다 페이지와 관리의 범위를 조절",
            "슬립큐브에 들어가는 일부 펌웨어를 컨트롤 할 수 있도록 개발",
            "회사 내부에서 별도로 테스트 중인 수면 센서의 데이터를 차트화하여 볼 수 있도록 하였으며 해당 데이터를 엑셀로 뽑을 수 있게 개발",
            "반응형 및 다크모드 등도 넣어 각 환경에서 원활히 보일 수 있도록 하였음",
          ],
          stack: ["React", "Zustand", "Tailwind CSS", "Vite"],
        },
        {
          name: "슬립큐브 수면 데이터 차트 웹뷰 페이지",
          linkLabel: "슬립큐브 제품 페이지",
          period: "2023.02 - 2023.05",
          members: 3,
          contribution: "50%",
          note: "삼분의일 신제품 슬립큐브에 들어갈 수면 데이터가 보일 핵심 화면인 수면차트 웹뷰 화면을 만드는 프로젝트입니다. 과거 첫회사였던 셈웨어에서 에디터 관련 프로젝트때문에 Ace Editor 를 중점으로 활용했던 것처럼 이번엔 Chart.js 하나를 중점으로 여러 방면으로 활용하여서 재밌었고 처음엔 짧은 기간 내에 기획과 디자인에 맞춰 화면을 표출하는 것이 어려울거라고 생각했지만 방법을 찾아내고 완성하였기에 결과물에 대해 성취감있던 프로젝트입니다.",
          description: [
            "웹뷰 페이지 프론트엔드 전체를 담당",
            "수면이 끝난 후 30분정도 뒤에 데이터가 정리되어 날짜별로 수면 데이터를 볼 수 있게 하였음",
            "일간 수면 데이터 외에 주간, 월간, 수면 증 뒤척임 횟수 등 여러 데이터를 한 눈에 볼 수 있도록 하였음",
            "데이터는 캐싱되게하여 이미 본 날짜들에 대해선 로딩이 빠르게 이루어 지도록 하였음",
            "Chart.js 레포지토리의 Discuss를 이용하여 웹뷰 페이지에서 사용할 차트의 구현에 대해서 많은 참고자료를 얻어 개발 진행",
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
      period: "2021.09 - 2022.12",
      summary:
        "정육각 커머스 페이지의 초기 서비스부터 쌓인 5년간의 기술부채를 해결하고 커머스 페이지를 책임졌으며 초록마을과 M&A 이후 신규 커머스 페이지 초샵 프로젝트에서 회원과 상품 및 주문 도메인을 담당하였습니다.",
      works: [
        {
          name: "초샵 프로젝트",
          period: "2022.05 - 2022.12",
          members: 4,
          note: "초록마을과 정육각이 병합하고 새로운 모토를 담은 커머스 페이지를 만들어야 했기에 제 커리어에 있어 경험하지 못할지도 모르는 대규모 프로젝트로서 많은 기대를 가지며 개발하였지만 회사 사정으로 인해 중간에 개발이 중단되어 많이 아쉬운 프로젝트입니다.",
          contribution: "30%",
          description: [
            "정육각 커머스는 Vue 기반이였으나 새로 합류한 팀원분들의 React 숙련도의 이점이 강하다 생각하여 Next.js로 전환",
            "도메인을 나누고 팀원마다 선호하는 도메인을 담당하였으며 저는 회원, 상품 및 주문 도메인을 담당하여 개발",
            "Zustand 및 React-Query로 상태관리를 진행",
            "각 페이지를 개발하기 전 디자이너 분들과 페이지 시안 및 디자인 시스템 내 컴포넌트를 의논 후 개발을 진행하였으며 Atomic Design 을 기반으로 폴더 구조를 정하여 최종적으로 페이지를 개발",
            "테스트는 Cypress를 기반으로 구성 진행",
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
          name: "커머스 페이지 Vue3 마이그레이션 및 서비스 개발",
          period: "2021.10 - 2022.04",
          members: 2,
          contribution: "80%",
          note: "정육각 커머스 페이지의 기술부채를 해결하고 더 나은 서비스 운영을 위해 진행한 마이그레이션 프로젝트입니다. 직전 회사인 셈웨어에서 크게 바라던 점이였던 라이브 서비스를 진행하며 데이터를 보는것 그리고 기획 - 디자이너 - 개발자간의 협업을 좀 더 구체적으로 경험했기 때문에 마이그레이션 및 서비스 운영이지만 저에겐 여러모로 의미가 큰 기간이였습니다. 장바구니에서부터 이어지는 결제쪽이 5년간 쌓인 레거시 코드가 특히 상당해서 히스토리 파악과 개선을 진행하는데 제일 많은 시간을 보냈습니다..",
          description: [
            "마이그레이션 작업 및 마이그레이션 기간 동안 서비스 운영을 모두 담당",
            "당시 기존 정육각 웹의 코드 및 구조의 히스토리를 따라가 덜어낼 부분은 과감히 덜어내고 개선될 수 있는 코드들은 전부 개선 진행",
            "상태관리는 Vuex에서 Pinia로 마이그레이션 진행",
            "커머스 인증 및 DB 등 기능은 Firebase를 사용하였고 CI/CD는 ArgoCD를 사용, Datadog을 통하여 데이터를 볼 수 있었음",
            "장바구니확인부터 결제까지의 구간의 속도와 성능 등을 기존 대비 약 30% 개선",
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
      summary:
        "정부과제와 각종 플랫폼 및 웹 에디터 프로젝트를 다수 담당하여 개발하였습니다.",
      works: [
        {
          name: "수학 PPT 워크북 프로젝트",
          linkLabel: "워크북 바로가기",
          period: "2021.06 - 2021.09",
          contribution: "100%",
          members: 1,
          note: "자사 MathFreeOn, Math2D 등 웹 수학 그래프 프로그램을 임베딩하여 슬라이드에 넣은 수학 PPT를 만들 수 있게 기획된 프로젝트 입니다. 자사 그래프 도구를 임베딩하여 넣을 수 있음으로서 PPT에서 좀 더 동적인 수학 자료를 볼 수 있고 발표 자료로서 활용될 수 있도록 개발하였습니다.",
          description: [
            "당시 서버 기능 없이 기획, 디자인, 프론트 개발을 담당하여 진행",
            "대부분의 UI/UX는 구글 PPT를 참고하였으며 슬라이드 안에서 요소가 동작하는 방식은 미리캔버스를 참고하여 개발",
            "텍스트는 서식 등의 기능도 지원하면서 LaTeX도 쓸 수 있고 텍스트 박스가 여러개 추가될 수 있기때문에 가벼운 에디터로서 Quill Editor를 사용하여 개발",
            "슬라이드에서 히스토리를 기록하여 undo, redo 같은 기능을 개발 적용",
            "슬라이드의 썸네일은 요소를 다 렌더링하여 보여주기엔 부담스러워 이미지로 따 캔버스에서 그릴 수 있도록 하였음",
          ],
          stack: ["React", "Redux", "Quill Editor", "Webpack"],
          link: "https://www.steamup.academy/ko/workbook",
        },
        {
          name: "온라인 토픽 문제은행 관리자 페이지",
          period: "2021.04 - 2021.06",
          members: 2,
          contribution: "60%",
          note: "온라인 토픽 교육사이트에서 개별 연습문제 및 모의고사를 위해 문제를 생성하는 관리자 페이지 기능을 위해 기획된 프로젝트 입니다. 토픽 전문 교사 2분을 초빙하여 문제 제작 및 관리 기능에 대해 지속적으로 피드백을 받으며 개발하였습니다.",
          description: [
            "문제 생성과 관련한 모든 부분을 담당",
            "토픽은 문제 번호마다 문제의 형식이 정해져 있습니다. 1~4번은 듣기, 5~8번은 특정 문장을 기반으로 문제풀기 등 템플릿이 정해져있어 만들 문제 번호 혹은 유형을 고르면 해당 문제 템플릿을 불러와 제작할 수 있게 개발",
            "워드 등으로 다른 곳에서 제작한 문제가 있다면 문제나 답 선택안들을 복사하고 붙여넣으면 해당 부분이 자동으로 채워져 제작될 수 있게 개발",
            "관리자의 등급에 따라 문제 생성, 생성된 문제 검토 및 승인, 승인된 문제 관리 등 각 절차를 나누어 검증된 문제 및 평가가 제작될 수 있게 개발",
          ],
          stack: ["React", "Redux"],
        },
        {
          name: "셈웨어 자사 페이지 리뉴얼",
          period: "2021.01 - 2021.03",
          contribution: "100%",
          members: 1,
          note: "10년 가량된 딱딱한 홈페이지를 새로 만들어 회사가 진행중인 프로젝트 방향성에 맞게 종합 교육쪽으로 비전을 제시하는 홈페이지를 제작하기 위해 기획된 프로젝트입니다.",
          description: [
            "프론트 영역 전체를 담당하여 개발",
            "회사가 추구하는 가치와 성장과정을 여러 애니메이션으로서 그 과정을 담아 보여줄 수 있도록 하였음",
          ],
          stack: ["React"],
        },
        {
          name: "[정부과제] 똑똑수학 문제풀이 및 평가 개발",
          period: "2020.07 - 2020.12",
          members: 5,
          contribution: "25%",
          note: "정부과제로 진행한 초등 수학 학습 시스템 똑똑수학 ( toctocmath.kr ) 의 학생의 문제풀이 평가를 위해 기획된 프로젝트 입니다. 똑똑수학은 유니티 기반으로 제작된 교육 앱이였으나 평가풀이과정은 웹 기반으로 제작 기획되어 기존 유니티 앱을 참고하여 개발진행하였습니다.",
          description: [
            "평가풀이는 모의 평가인 기초연산풀이, 실제 평가용 단원평가 2가지로 구분하여 개발",
            "기초연산, 단원평가 각 10개단원의 과정을 프로젝트 인원 5명이 각각 나누어 개발",
            "기초연산과 단원평가 두 평가 모두 풀이과정이 끝나면 각 문제와 답안 등 풀이 데이터를 취합하여 선생님이 볼 수 있도록 전송",
            "각 팀원이 4개의 단원을 담당, 숫자블럭 등 그래픽요소는 기존 유니티 앱을 참고하여 이질감이 최대한 없도록 svg 및 캔버스를 활용하여 개발",
          ],
          stack: ["React", "Redux"],
        },
        {
          name: "온라인 종합 교육 플랫폼 프로젝트",
          period: "2020.04 - 2020.06",
          members: 5,
          contribution: "35%",
          note: "자사에선 수학을 중심으로 플랫폼과 컨텐츠를 만들어가고 있었습니다. 하지만 종합적인 과목의 교육으로 넓혀가기 위해 인프런과 같이 여러 분야의 교육 플랫폼을 만드는 것을 목적으로 기획된 프로젝트 입니다. 당시 잠깐 오셨던 대학 인턴 3분을 포함 개발 진행하였으며 특정 강의를 수강하려면 해당 강의의 모든 과정을 산정한 가격으로 결제를 해서 수강해야 했지만 이 플랫폼은 강의 중 원하는 특정 목차만 결제하여 수강할 수 있는 차별점이 있었습니다.",
          description: [
            "교육 등록, 교육 상세 및 결제 등 중요한 기능들을 담당",
            "교육 등록 과정에서 강의 전체 금액만 설정하는 것이 아닌 목차 개별 금액 설정과 강의 전체 금액을 따로 설정 가능하였음",
            "교육 리스트에선 인기있는 강의, 상단 프리미엄 강의 등 여러 분류로 보일 수 있도록 하였음",
            "결제는 강의의 목차 결제, 혹은 강의 전체 결제 등 사용자가 원하는 방식으로 결제 할 수 있도록 하였음",
          ],
          stack: ["Vue2", "Vuex"],
        },
        {
          name: "수학 뉴스피드 플랫폼 프로젝트",
          period: "2019.11 - 2020.03",
          members: 2,
          contribution: "60%",
          note: "정부과제로 진행했던 알지오매스에 이어 자사만의 수학을 주제로 컨텐츠를 공유하고 소통하는 뉴스피드 플랫폼으로 기획된 프로젝트 입니다. 자사에서 개발 중에 있던 Math2D (https://www.steamup.academy/ko/geograph2d ) 등을 임베딩하여 글에 첨부할 수 있는 특별한 수학 뉴스피드 플랫폼으로 기획되었습니다.",
          description: [
            "디자인 및 프론트 개발영역 전체를 담당",
            "글에 Math2D 등을 첨부하면 고정된 수학 이미지가 아닌 첨부된 그래프를 직접 수정해보고 눈으로 확인할 수 있었습니다. 이 사항이 수학 플랫폼으로서 가장 큰 차별점",
            "React-Query를 사용하여 무한 스크롤로 컨텐츠가 로딩 될 수 있게 개발",
            "글 작성 시 데코레이터, @멘션 기능 등 뉴스피드 플랫폼으로서 페이스북의 기능을 다수 참고하여 개발하였고 단순히 로그인하여 글을 작성하고 공유할 수 있는 정도의 기능으로 초기 개발 진행",
          ],
          stack: ["React", "React-Query", "Redux"],
        },
        {
          name: "[정부과제] 알지오매스(Algeomath) 프로필 편집 및 모둠 기능 개발",
          period: "2019.07 - 2019.10",
          members: 3,
          contribution: "40%",
          note: "초등학교 저학년들을 위한 정부과제 온라인 수학 그래프 사이트 '알지오매스(www.algeomath.kr)'의 학급 모둠과 학생 프로필 편집 기능을 개발하는 프로젝트 입니다. 모둠은 학급 혹은 특정 인원끼리의 독립적인 뉴스피드 공간을 위해, 프로필 편집기능은 알지오매스의 뉴스피드 공간에서 글과 댓글을 작성할때 보일 프로필을 편집할 수 있게 기획되었습니다.",
          description: [
            "모둠 및 프로필 편집 프론트 영역 전체를 담당하여 개발",
            "모둠 리스트 페이지에서 모둠을 검색하여 모둠 가입 신청을 진행 할 수 있으며 선생님이 해당 신청을 승인하여 모둠에 가입될 수 있었고 혹은 별도의 모둠 코드를 입력하면 바로 가입될 수 있게 하였음",
            "모둠은 알지오매스의 뉴스피드 공간과는 별도의 해당 모둠만의 뉴스피드 공간이였으며 모둠 프로필, 배경 편집 기능 등을 개발하 모둠마다 차별화된 공간을 구성할 수 있도록 하였음",
            "프로필은 별도 페이지에서 편집할 수 있도록 하였고 닉네임과 프로필정도를 변경할 수 있도록 하였고 가입된 모둠 페이지등을 볼 수 있도록 구성",
            "많은 학급에서 반마다 독립된 모둠공간을 활용하여 수업에서 그린 그래프들을 올리고 서로 공유하는 공간으로 활용하였으며 프로필 편집기능을 통해 많은 학생들이 본인이 원하는 사진과 닉네임으로 프로필로 꾸밀 수 있었음",
          ],
          stack: ["jQuery", "JSP(eGovFramework)"],
        },
        {
          name: "MathFreeOn 플랫폼 코드 에디터 개발",
          period: "2019.03 - 2019.06",
          contribution: "70%",
          members: 2,
          note: "자사 온라인 수학 그래프 도구인 MathFreeOn 에서 코드를 편집하고 실행 화면을 확인할 수 있는 화면이 필요하여 기획된 프로젝트 입니다. CodePen과 같은 온라인 코딩사이트와 유사한 형태로 개발되었으며 에디터는 안정적이고 기능이 다양한 Ace Editor를 사용하였고 에디터에서 편집한 코드를 관리할 수 있도록 rc-tree를 사용하여 폴더 구조를 적용하여 코드파일을 관리할 수 있도록 개발하였습니다. 편집한 코드는 별도 실행버튼을 누르면 결과화면에 수학 그래프가 렌더링되는 구조입니다.",
          description: [
            "온라인 코드에디터로서 에디터 화면, 커스터마이징 ( 테마, 글꼴 등 ), 코드 렌더링 결과 표출화면, 파일트리 기능 등 프로젝트의 프론트 전체를 담당하여 개발",
            "온라인에서 동작하는 에디터인만큼 당시에 온라인 코드 사이트인 CodePen 및 JSFiddle을 참고하여 구성",
            "rc-tree는 서버와 데이터를 연동하여 렌더링 하였으며 트리를 변경할 경우 변경 전 경로와 변경 후 경로를 보내어 서버에 반영하도록 하였음",
            "자사의 핵심 사업 중 하나인 MathFreeOn의 리뉴얼에 맞춰 온라인에서 MathFreeOn 만의 코드 파일 관리가 가능한 에디터를 적용할 수 있었음",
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
