/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioItem, ServicePackage, SuccessStory } from './types';

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'p1',
    category: 'F&B 아웃렛',
    title: '성동구 브런치 까페 SNS 감성 브랜딩',
    desc: '매번 무엇을 올릴지 막막했던 사장님을 위해, AI로 메뉴의 시각적 강점을 극대화한 카드뉴스와 숏폼 시나리오를 자동 빌드 및 매일 배포했습니다.',
    tag: '인스타그램 피드',
    imageSeed: 'bakery',
    metrics: [
      { label: '도달률', value: '+342%', trend: 'up' },
      { label: '매출 성장', value: '+180%', trend: 'up' },
      { label: '문의량', value: '4.2배', trend: 'up' },
    ]
  },
  {
    id: 'p2',
    category: '에스테틱/크라우드펀딩',
    title: '프리미엄 비건 화장품 와디즈 펀딩',
    desc: '소비자 후기와 고민 키워드를 분석하여 소구점이 확실한 타겟 광고 카피를 추출, Gemini AI 맞춤 카드뉴스로 단 2주 만에 펀딩 성공률을 기하급수적으로 끌어올렸습니다.',
    tag: '온라인 세일즈 광고',
    imageSeed: 'cosmetics',
    metrics: [
      { label: '펀딩 성공률', value: '3,240%', trend: 'up' },
      { label: '광고 수익률 (ROAS)', value: '620%', trend: 'up' },
      { label: '클릭률 (CTR)', value: '6.8%', trend: 'up' },
    ]
  },
  {
    id: 'p3',
    category: '학원/전문직 교육',
    title: '대치동 영재 수학전문학원 원생 모집',
    desc: '학부모들의 진짜 학군 고민 데이터를 AI 크롤링 분석하여 카카오 채널톡 유입을 극대화하는 교육 상담 유도형 광고와 주간 교육 뉴스레터를 상시 전송했습니다.',
    tag: '카카오 채널 / 광고',
    imageSeed: 'academy',
    metrics: [
      { label: '신규 문의', value: '5.2배', trend: 'up' },
      { label: '등록 전환율', value: '45%', trend: 'up' },
      { label: '모집 마감 기간', value: '3주 단축', trend: 'up' },
    ]
  },
  {
    id: 'p4',
    category: '가구/인테리어 쇼룸',
    title: '동대문 가구 편집숍 모바일 가상 쇼룸',
    desc: '제품 배치 3D 렌더링 카드뉴스와 AI 해시태그 최적화를 통해 오프라인 방문을 고려하는 잠재 구매 고객층을 메인 타겟으로 좁혀 전환 광고 단가를 절반으로 낮췄습니다.',
    tag: '릴스 / 인스타그램',
    imageSeed: 'interior',
    metrics: [
      { label: '방문 유입', value: '+285%', trend: 'up' },
      { label: '고객 획득 비용 (CAC)', value: '-52%', trend: 'down' },
      { label: '예약 문의', value: '3.8배', trend: 'up' },
    ]
  }
];

export const servicePackages: ServicePackage[] = [
  {
    id: 's1',
    name: '월 50만 원 고효율 AI 관리형 패키지',
    badge: '인기 최고',
    price: '₩500,000',
    period: '월',
    description: '디자이너 인건비의 10분의 1로, AI 전문가 포뮬러를 적용해 고퀄리티 SNS 운영과 광고 집행을 알아서 든든하게 해결해 드립니다.',
    type: 'growth',
    features: [
      '인스타그램/블로그 주 3회 맞춤 콘텐츠 발행',
      'AI 기반 하이퍼 타겟 해시태그 & 카디뉴스 기획',
      '소구점 중심 광고 카피라이팅 & 이미지 3종 추출',
      '네이버 플레이스 / 지도 최적화 기본 가이드 제공',
      '월간 성과 보고 리포트 및 카톡 안심 실시간 피드백'
    ],
    ctaText: '상담 신청하고 30만원 상당 프로모션 혜택받기',
    link: '#lead-form'
  },
  {
    id: 's2',
    name: '성과 보수형 매출 견인 파트너십',
    badge: '한정 구좌',
    price: '합의 협의',
    period: '프로젝트',
    description: '단순 대행이 아니라, 매출이 일어났을 때만 수수료를 받습니다. 고객사의 성공이 당사의 성공인 밀착 고성장 프로그램입니다.',
    type: 'partnership',
    features: [
      '타겟 랜딩 페이지 고전환 기획 (CRO) 및 무료 제작',
      'Meta / Google 프리미엄 하이퍼 타겟 광고 설계 및 집행',
      '실제 매출 발생/상담 DB 획득 건당 수수료 정산',
      '1:1 전담 시니어 마케팅 크루 매칭 및 실시간 대시보드',
      '월 매출 3천만 원 이하 시 대행비 100% 전액 반환'
    ],
    ctaText: '동반 성장 파트너십 가능 여부 타진하기',
    link: '#lead-form'
  },
  {
    id: 's3',
    name: 'AI 마케팅 무기 가방 (전자책 & 템플릿)',
    price: '₩49,000',
    period: '1회 평생 소장',
    description: '월 정기 비용이 부담스러운 초치기 사장님들을 위한 든든한 마케팅 비책. AI 탑티어 크리에이터들이 쓰는 고효율 Prompt + 템플릿 카드가 담겨 있습니다.',
    type: 'static',
    features: [
      'Gemini/ChatGPT 전용 업종별 프롬프트 마스크 50선',
      '즉시 수정 가능한 Canva/Figma 카드뉴스 템플릿 30종',
      '인스타그램 알고리즘 도달 증가 로드맵 가이드 ebook',
      '광고 소재 가독성을 300% 높이는 마법 키워드 사전',
      '구매 확정 시 VIP 전용 커뮤니티 평생 무료 입장권 부여'
    ],
    ctaText: '토스페이로 즉시 구매 & 당일 바로 사용 무기',
    link: 'https://settle.toss.im' // External billing representation
  }
];

export const successStories: SuccessStory[] = [
  {
    id: 'st1',
    companyName: '라망 베이커리 (인천 송도)',
    industry: 'F&B 디저트 카페',
    title: '오픈 3개월 차, 폐업 위기에서 줄 서서 먹는 인스타 핫플레이스로 환골탈태!',
    quote: '대 마케팅 대행사에서 매달 300만 원 부르던 걸 반신반의하며 월 50만 원 AI 매니징으로 시작했습니다. 가성비만 좋을 줄 알았는데, AI가 선점한 인접 상권 동네 고객 타겟 릴스가 대박이 나면서 주말 매출이 4배로 올라 하루 종일 쉴 틈이 없어졌습니다.',
    author: '김하은',
    position: '대표 사장님',
    beforeValue: '월 매출 820만원',
    afterValue: '월 매출 3,450만원',
    metricName: '매출 상승률',
    tag: 'F&B 성공신화'
  },
  {
    id: 'st2',
    companyName: '더나은 필라테스 (경기 분당)',
    industry: '뷰티 & 건강 피트니스',
    title: '광고비는 단 1원도 올리지 않고, 잠재 문의 수수료 전환만 420% 폭등',
    quote: '동네 필라테스 경쟁이 치열해서 전단지, 당근마켓 광고 다 실패했었습니다. 여기 에이전시에서 조율해주신 AI 기반 하이퍼로컬 거주 영유아 어머니 타겟팅 카드뉴스를 노출하자마자 매일 오전에만 예약톡이 10통 이상 와서 상담하느라 바쁩니다.',
    author: '이동건',
    position: '원장님',
    beforeValue: '해당 상권 문의 월 4건',
    afterValue: '해당 상권 문의 월 64건',
    metricName: '문의 도달률',
    tag: '로컬 마케팅 혁신'
  },
  {
    id: 'st3',
    companyName: '위즈덤 영어학원 (대구 수성구)',
    industry: '오프라인 초중등 보습학원',
    title: '학부모 카페 분석 기반 AI 카피 가이드로 방학 특강 3일 만에 마감 달성',
    quote: '일년에 두 번 하는 방학 대규모 모집이 학원 매출의 전부인데 늘 스트레스였습니다. AI가 맘카페에서 가장 핫하게 언급되는 걱정 단어를 캐치해서 포지셔닝 글을 썼고, 대박 특강 등록 링크에 접수 폭주가 일어나 역사상 눈 깜빡할 새 3일 만에 전교 마감했습니다.',
    author: '박정임',
    position: '원장 에듀프레너',
    beforeValue: '특강 모집 50% 미달',
    afterValue: '대기 순번 40번까지 급등',
    metricName: '원생 매치율',
    tag: '교육업 마케팅 혁신'
  }
];

export const faqs = [
  {
    question: '대행비를 생각하면 너무 저렴한데, 인공지능이 만든 결과물 퀄리티가 정말 괜찮나요?',
    answer: 'AI가 초안을 잡지만, 최종 발행 및 집행은 10년 차 이상 시니어 마케팅 크루들이 면밀히 검토하고 윤색하는 하이브리드 워크플로우를 고집합니다. 이 덕분에 높은 신뢰감과 감성 핏을 갖춘 고퀄리티 결과물을 오직 70% 이상 비용 절감 효과와 놀라운 속도로 받아보실 수 있습니다.'
  },
  {
    question: '업종에 상관없이 다 효과를 볼 수 있나요?',
    answer: '그렇습니다. 특히 오프라인 로컬 비즈니스(베이커리, 네일숍, 뷰티, 피트니스, 학원, 병의원)와 온라인 판매(크라우드펀딩, 스마트스토어, 지식창업)에 강력합니다. 해당 지역 상권의 타겟 행동 패턴과 검색 트렌드를 기반으로 하이퍼 소구 타겟팅을 적용하기 때문입니다.'
  },
  {
    question: '계약 기간 조율과 중도 해지도 가능한가요?',
    answer: '기본 월 관리 패키지는 사장님들의 부담 완화를 위해 1달 단위 무약정으로 진행됩니다. 성과에 자신 있기 때문에 원치 않으시면 언제든지 별도 패널티 없이 해지가 가능합니다.'
  },
  {
    question: '신청하면 준비해야 할 사항들이 있나요?',
    answer: '홍보하고자 하시는 비즈니스의 간단한 개요와 현재 운영 중이신 플레이스 혹은 인스타그램 아이디만 알려주시면 됩니다. 마케팅 기획부터 소재 추출, 소구점 분석은 에이전시의 AI 분석 엔진이 모두 대행해 드릴 것입니다.'
  }
];
