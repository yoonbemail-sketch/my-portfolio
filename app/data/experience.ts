import type { Locale } from 'app/i18n/config'

export type ExperienceItem = {
  id: string
  dateLabel: string
  title: string
  employer: string
  location?: string
  summary: string
  highlights: string[]
}

export type EducationItem = {
  id: string
  dateLabel: string
  degree: string
  school: string
  detail: string
  award?: string
}

export type CertificationItem = {
  id: string
  dateLabel: string
  name: string
  issuer: string
  href: string
  note?: string
}

/** Public subset for the portfolio. Keep in sync with LinkedIn / resume hub. */
const experienceEn: ExperienceItem[] = [
  {
    id: 'turing',
    dateLabel: '2026',
    title: 'AI Quality Analyst',
    employer: 'Turing Enterprises · project-based',
    location: 'Remote',
    summary:
      'A short remote project reviewing AI model outputs for logic and data-quality errors.',
    highlights: [],
  },
  {
    id: 'sneaker-resale',
    dateLabel: '2019–Present',
    title: 'Sneaker Resale Operator',
    employer: 'Self-employed',
    location: 'Canada / South Korea',
    summary:
      'Run a sneaker resale operation with SKU-level inventory, pricing controls, and market tracking to guide buy/sell decisions.',
    highlights: [
      'Completed 150+ sales across 100+ SKUs, holding stock for about 3 months on average',
      'Track trade history, size premiums, and seasonality to set data-backed buy/sell thresholds',
      'Build Python and Power BI workflows to monitor resale premiums, volume, and sell-through',
    ],
  },
  {
    id: 'rok-army',
    dateLabel: '2021–2022',
    title: 'Inventory & Transportation Specialist',
    employer: 'Republic of Korea Army',
    location: 'South Korea',
    summary:
      'Managed inventory and maintenance data for heavy recovery vehicles and kept operational readiness high.',
    highlights: [
      'Maintained recovery-vehicle inventory/maintenance accuracy and 100% operational readiness',
      'Monitored parts and equipment stock with Excel usage logs for timely replenishment',
      'Ran towing and recovery operations under pressure while keeping a zero-incident safety record',
    ],
  },
  {
    id: 'kj-technology',
    dateLabel: 'Jul–Dec 2020',
    title: 'Production Control & ISO Assistant',
    employer: 'KJTechnology',
    location: 'South Korea',
    summary:
      'Organized documentation and standardized production procedures for ISO 9001:2015 certification.',
    highlights: [
      'Prepared certification audits by organizing technical documents and standardizing operating procedures',
      'Validated process compliance and record quality with production teams',
      'Supported building a quality-management system through certification',
    ],
  },
  {
    id: 'within-company',
    dateLabel: 'Jan–Jun 2020',
    title: 'Operations Analyst',
    employer: 'Within Company Co., Ltd.',
    location: 'South Korea',
    summary:
      'Analyzed delivery routes and schedules to cut delivery time and run daily logistics operations.',
    highlights: [
      'Identified delivery-network inefficiencies using route data from 14 drivers',
      'Cut total delivery time by 23% through route rebalancing and time-slot adjustments',
      'Monitored daily logistics schedules and on-time delivery for 2,500 meals a day',
    ],
  },
]

const experienceKo: ExperienceItem[] = [
  {
    id: 'turing',
    dateLabel: '2026',
    title: 'AI Quality Analyst',
    employer: 'Turing Enterprises · 프로젝트 단위',
    location: 'Remote',
    summary:
      'AI 모델 출력의 논리 오류와 데이터 품질을 검토한 짧은 원격 프로젝트입니다.',
    highlights: [],
  },
  {
    id: 'sneaker-resale',
    dateLabel: '2019–Present',
    title: 'Sneaker Resale Operator',
    employer: 'Self-employed',
    location: 'Canada / South Korea',
    summary:
      '스니커즈 리셀을 운영하며 SKU 단위 재고·가격 관리와 시장 추적으로 매입·판매를 결정합니다.',
    highlights: [
      '100개 이상의 SKU를 취급해 150건 이상 판매했으며, 평균 재고 보유 기간은 약 3개월',
      '거래내역·사이즈 프리미엄·시즌성을 추적해 데이터 기반 매입·판매 기준을 설정',
      'Python·Power BI로 리셀 프리미엄, 거래량, sell-through를 모니터링하는 워크플로를 구축',
    ],
  },
  {
    id: 'rok-army',
    dateLabel: '2021–2022',
    title: 'Inventory & Transportation Specialist',
    employer: 'Republic of Korea Army',
    location: 'South Korea',
    summary:
      '중장비 회수 차량의 재고·정비 데이터를 관리하고, 운용 가능 상태를 유지했습니다.',
    highlights: [
      '회수 차량 재고·정비 데이터 정확도와 100% 운용 가능 상태를 유지',
      '엑셀 사용 로그로 부품·장비 재고를 모니터링하고 적시에 보급',
      '긴급 상황에서 견인·회수 운용을 수행하고, 안전 수칙 준수로 무사고를 유지',
    ],
  },
  {
    id: 'kj-technology',
    dateLabel: 'Jul–Dec 2020',
    title: 'Production Control & ISO Assistant',
    employer: 'KJTechnology',
    location: 'South Korea',
    summary:
      'ISO 9001:2015 인증을 위해 문서를 정리하고 생산 절차를 표준화했습니다.',
    highlights: [
      '기술 문서 정리와 운영 절차 표준화로 인증 심사를 준비',
      '생산팀과 함께 프로세스 준수·기록 품질을 검증',
      '품질경영 체계 구축을 지원하고 인증 취득에 기여',
    ],
  },
  {
    id: 'within-company',
    dateLabel: 'Jan–Jun 2020',
    title: 'Operations Analyst',
    employer: 'Within Company Co., Ltd.',
    location: 'South Korea',
    summary:
      '배송 경로와 스케줄을 분석해 배송 시간을 줄이고 일일 물류를 운영했습니다.',
    highlights: [
      '배송 기사 14명의 운행 경로 데이터로 배송망 비효율 구간을 파악',
      '경로 재배치·타임슬롯 조정으로 총 배송 시간을 23% 단축',
      '일 2,500식 물류 스케줄과 정시 배송을 모니터링',
    ],
  },
]

const educationEn: EducationItem[] = [
  {
    id: 'uwaterloo',
    dateLabel: '2020–2025',
    degree: 'Bachelor of Mathematics',
    school: 'University of Waterloo',
    detail: 'Mathematical Optimization · Computational Mathematics',
    award:
      'CORS Diploma in Operational Research (Canadian Operational Research Society)',
  },
]

const educationKo: EducationItem[] = [
  {
    id: 'uwaterloo',
    dateLabel: '2020–2025',
    degree: 'Bachelor of Mathematics',
    school: 'University of Waterloo',
    detail: 'Mathematical Optimization · Computational Mathematics',
    award:
      'CORS Diploma in Operational Research (Canadian Operational Research Society)',
  },
]

const certificationsEn: CertificationItem[] = [
  {
    id: 'lssgb',
    dateLabel: 'Jun 2026',
    name: 'Lean Six Sigma Green Belt (LSSGB)',
    issuer: 'Council for Six Sigma Certification',
    href: '/certs/LSSGB.pdf',
    note: 'Issued under my legal name, Jeongchan Lee',
  },
  {
    id: 'pl-300',
    dateLabel: 'Dec 2025',
    name: 'PL-300 · Power BI Data Analyst Associate',
    issuer: 'Microsoft',
    href: '/certs/PL-300.pdf',
    note: 'Expired Dec 2026',
  },
]

const certificationsKo: CertificationItem[] = [
  {
    id: 'lssgb',
    dateLabel: '2026.06',
    name: 'Lean Six Sigma Green Belt (LSSGB)',
    issuer: 'Council for Six Sigma Certification',
    href: '/certs/LSSGB.pdf',
    note: '본명인 Jeongchan Lee로 발급',
  },
  {
    id: 'pl-300',
    dateLabel: '2025.12',
    name: 'PL-300 · Power BI Data Analyst Associate',
    issuer: 'Microsoft',
    href: '/certs/PL-300.pdf',
    note: '2026년 12월 만료',
  },
]

export function getExperience(locale: Locale): ExperienceItem[] {
  return locale === 'ko' ? experienceKo : experienceEn
}

export function getEducation(locale: Locale): EducationItem[] {
  return locale === 'ko' ? educationKo : educationEn
}

export function getCertifications(locale: Locale): CertificationItem[] {
  return locale === 'ko' ? certificationsKo : certificationsEn
}
