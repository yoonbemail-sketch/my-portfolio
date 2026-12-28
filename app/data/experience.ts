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
  href?: string
  note?: string
}

/** Public subset for the portfolio. Keep the facts and dates the same as the resume. */
const experienceEn: ExperienceItem[] = [
  {
    id: 'turing',
    dateLabel: 'Since Jun 2026',
    title: 'AI Quality Analyst',
    employer: 'Turing Enterprises · remote, flexible hours',
    location: 'Remote',
    summary:
      'Check AI model outputs against set rubrics for logic, accuracy and format, and speed up data checks with Python.',
    highlights: [],
  },
  {
    id: 'bts-pop-up',
    dateLabel: 'Aug–Sep 2026',
    title: 'Seasonal Retail Staff',
    employer: 'BTS Pop-Up Store (IPBY Canada)',
    location: 'Toronto',
    summary:
      'Cut item lookup from 5 minutes to under 1 by building an Excel ledger that maps every SKU and size to a shelf.',
    highlights: [],
  },
  {
    id: 'rok-army',
    dateLabel: '2021–2022',
    title: 'Inventory & Transportation Specialist',
    employer: 'Republic of Korea Army · mandatory service, on leave from Waterloo',
    location: 'South Korea',
    summary:
      'Kept stock and maintenance records for recovery vehicles, and ran daily dispatch.',
    highlights: [
      'Ended the growing gap between stock records and real stock with a quarterly physical count',
      'Audited maintenance supplies every week and tracked parts use in Excel, so they were reordered on time',
      'Ran daily dispatch for a fleet of 32+ vehicles with a 100% accident-free record',
    ],
  },
  {
    id: 'kj-technology',
    dateLabel: 'Jul–Dec 2020',
    title: 'Production Control & ISO Assistant',
    employer: 'KJTechnology · part-time',
    location: 'South Korea',
    summary:
      'Prepared a precision manufacturer for its ISO 9001:2015 audit.',
    highlights: [
      'Mapped production end to end and wrote SOPs and quality standards ready for the audit',
      'Resolved rework loops by giving the assembly and quality teams shared templates for defects and material transfers',
      'Agreed on shared KPI definitions with the production and quality leads',
    ],
  },
  {
    id: 'within-company',
    dateLabel: 'Jan–Jun 2020',
    title: 'Operations Analyst',
    employer: 'Within Company Co., Ltd.',
    location: 'South Korea',
    summary:
      'Planned routes for a meal delivery company: 2,500+ meals a day to 90+ daycare centres.',
    highlights: [
      'Cut total delivery time by 23%, measured on delivery records before and after, by rebuilding routes and schedules in Excel for 14 drivers and 90 centres',
      'Ran time studies of loading and unloading, and built schedules on the measured times',
      'Built Excel KPI dashboards on driver utilization, lateness and routes',
    ],
  },
  {
    id: 'sneaker-resale',
    dateLabel: 'Since 2019',
    title: 'Sneaker Resale Operator',
    employer: 'Self-employed · occasional',
    location: 'Canada / South Korea',
    summary: 'A small resale business, now only occasional.',
    highlights: [
      'Completed 150+ sales across 100+ SKUs, tracking cost, ROI and margin in Excel',
      'Built Python and Power BI workflows to follow resale premiums, volume and sell-through',
    ],
  },
]

const experienceKo: ExperienceItem[] = [
  {
    id: 'turing',
    dateLabel: '2026.06–현재',
    title: 'AI Quality Analyst',
    employer: 'Turing Enterprises · 원격, 유연 근무',
    location: 'Remote',
    summary:
      'AI 모델의 출력이 논리, 정확성, 형식 기준에 맞는지 검토하고, Python으로 데이터 확인을 빠르게 합니다.',
    highlights: [],
  },
  {
    id: 'bts-pop-up',
    dateLabel: '2026.08–09',
    title: 'Seasonal Retail Staff',
    employer: 'BTS Pop-Up Store (IPBY Canada)',
    location: 'Toronto',
    summary:
      '모든 SKU와 사이즈의 선반 위치를 적은 엑셀 장부를 만들어, 물건 찾는 시간을 5분에서 1분 아래로 줄였습니다.',
    highlights: [],
  },
  {
    id: 'rok-army',
    dateLabel: '2021–2022',
    title: 'Inventory & Transportation Specialist',
    employer: '대한민국 육군 · 의무 복무(대학 휴학)',
    location: 'South Korea',
    summary: '구난차량의 재고와 정비 기록을 관리하고, 매일 배차를 맡았습니다.',
    highlights: [
      '분기마다 재고를 직접 세어, 기록과 실제 재고가 점점 벌어지던 문제를 없앰',
      '정비 물품을 매주 점검하고 부품 사용량을 엑셀로 기록해 제때 다시 주문',
      '차량 32대 이상의 배차를 매일 운영하며 무사고 유지',
    ],
  },
  {
    id: 'kj-technology',
    dateLabel: '2020.07–12',
    title: 'Production Control & ISO Assistant',
    employer: 'KJTechnology · 파트타임',
    location: 'South Korea',
    summary: '정밀 제조업체의 ISO 9001:2015 심사를 준비했습니다.',
    highlights: [
      '생산 과정 전체를 정리하고, 심사에 바로 쓸 수 있는 작업 표준서(SOP)와 품질 기준을 작성',
      '조립팀과 품질팀이 함께 쓰는 불량·자재 이동 양식을 만들어, 반복되던 재작업을 해결',
      '생산·품질 책임자와 KPI의 정의를 하나로 맞춤',
    ],
  },
  {
    id: 'within-company',
    dateLabel: '2020.01–06',
    title: 'Operations Analyst',
    employer: 'Within Company Co., Ltd.',
    location: 'South Korea',
    summary:
      '하루 2,500식 이상을 어린이집 90여 곳에 배송하는 회사에서 배송 경로를 짰습니다.',
    highlights: [
      '기사 14명, 어린이집 90곳의 경로와 일정을 엑셀로 다시 짜서 총 배송 시간을 23% 단축(전후 배송 기록 비교)',
      '싣고 내리는 시간을 직접 재고, 그 시간으로 일정을 작성',
      '기사별 가동률, 지각, 경로를 보여 주는 엑셀 KPI 대시보드 제작',
    ],
  },
  {
    id: 'sneaker-resale',
    dateLabel: '2019–현재',
    title: 'Sneaker Resale Operator',
    employer: '개인 사업 · 가끔',
    location: 'Canada / South Korea',
    summary: '작은 스니커즈 리셀 사업으로, 지금은 가끔만 합니다.',
    highlights: [
      '100개 이상의 SKU로 150건 이상 판매하고, 원가, ROI, 마진을 엑셀로 관리',
      '리셀 프리미엄, 거래량, 판매율을 보는 Python·Power BI 작업 흐름 제작',
    ],
  },
]

const educationEn: EducationItem[] = [
  {
    id: 'uwaterloo',
    dateLabel: '2020–2025',
    degree: 'Bachelor of Mathematics, Honours',
    school: 'University of Waterloo',
    detail:
      'Double major: Mathematical Optimization (Operations Research Specialization) and Computational Mathematics',
    award: 'President’s Scholarship (2023)',
  },
]

const educationKo: EducationItem[] = [
  {
    id: 'uwaterloo',
    dateLabel: '2020–2025',
    degree: '수학 학사(Honours)',
    school: 'University of Waterloo',
    detail:
      '복수전공: 수리최적화(Operations Research 세부전공), 계산수학',
    award: '총장 장학금(2023)',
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
    id: 'cors',
    dateLabel: '2026',
    name: 'CORS Diploma in Operational Research',
    issuer: 'Canadian Operational Research Society',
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
    id: 'cors',
    dateLabel: '2026',
    name: 'CORS Diploma in Operational Research',
    issuer: 'Canadian Operational Research Society',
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
