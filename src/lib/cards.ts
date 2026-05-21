import type { Card, CategoryMeta } from '@/types';

export const CATEGORY_META: CategoryMeta[] = [
  { key: 'L', name: '리더십', hex: '#201E21' },
  { key: 'S', name: '전략', hex: '#E45334' },
  { key: 'T', name: '팀워크', hex: '#DD75B0' },
  { key: 'C', name: '소통', hex: '#E4A128' },
  { key: 'P', name: '프로세스', hex: '#5577B7' },
  { key: 'G', name: '성장', hex: '#52A341' },
];

export const CARDS: Card[] = [
  { id: 'L-01', category: 'L', text: '아이디어 제안 시 리더의 관심과 지지 부족' },
  { id: 'L-02', category: 'L', text: '문제 발생 시 적극적 해결보다 책임 회피' },
  { id: 'L-03', category: 'L', text: '전략 방향과 무관한 인사고과' },
  { id: 'L-04', category: 'L', text: '의사결정 과정에서 실무자 의견 소외' },
  { id: 'L-05', category: 'L', text: '충돌하는 업무 지시' },
  { id: 'L-06', category: 'L', text: '명확한 피드백과 지시의 부재' },
  { id: 'L-07', category: 'L', text: '성과평가 기준의 모호함' },
  { id: 'L-08', category: 'L', text: '지시받은 대로만 일해야하는 풍토' },

  { id: 'S-01', category: 'S', text: '구체적이고 명확한 목표 부재' },
  { id: 'S-02', category: 'S', text: '불명확한 우선순위로 자원 분산' },
  { id: 'S-03', category: 'S', text: '전략에 대한 구성원 공감 부족' },
  { id: 'S-04', category: 'S', text: '전략과 일상 업무 간 연결고리 부족' },
  { id: 'S-05', category: 'S', text: '현실과 동떨어진 전략' },
  { id: 'S-06', category: 'S', text: '공동의 목표와 기대치에 대한 명확한 합의 부족' },
  { id: 'S-07', category: 'S', text: '달성이 불가능한 전략과 목표' },
  { id: 'S-08', category: 'S', text: '부서 간 공동 목표 부재' },

  { id: 'T-01', category: 'T', text: '전체보다 부서나 개인의 성과 우선시' },
  { id: 'T-02', category: 'T', text: '멘토링이나 코칭 없이 혼자 알아서 해야 하는 분위기' },
  { id: 'T-03', category: 'T', text: '신뢰와 팀워크를 구축하기 위한 노력 부족' },
  { id: 'T-04', category: 'T', text: '서로의 업무에 대한 관심 부족' },
  { id: 'T-05', category: 'T', text: '다양한 배경과 의견에 대한 포용성 결여' },
  { id: 'T-06', category: 'T', text: '솔직한 의견을 말하기 어려운 분위기' },
  { id: 'T-07', category: 'T', text: '실패에 대한 용인과 지원 부족' },
  { id: 'T-08', category: 'T', text: '업무환경이 물리적으로 단절되어 있음' },

  { id: 'C-01', category: 'C', text: '변화 필요성에 대한 소통 부족' },
  { id: 'C-02', category: 'C', text: '중요한 정보가 제대로 공유되지 않음' },
  { id: 'C-03', category: 'C', text: '회의 때 말은 많지만 실질적인 행동이 없음' },
  { id: 'C-04', category: 'C', text: '실행 중 소통 부족으로 혼선과 중복 작업 발생' },
  { id: 'C-05', category: 'C', text: '일의 진행 상황을 제대로 파악하기 어려움' },
  { id: 'C-06', category: 'C', text: '결론을 내지 않고 마무리하는 회의' },
  { id: 'C-07', category: 'C', text: '회의 때 의견을 말하지 않음' },
  { id: 'C-08', category: 'C', text: '소통 채널의 다양성 부족' },

  { id: 'P-01', category: 'P', text: '기존 일하는 방식을 고수' },
  { id: 'P-02', category: 'P', text: '회의와 문서 작업에 시간 소모가 많음' },
  { id: 'P-03', category: 'P', text: '절차 없이 치고 들어오는 일이 많음' },
  { id: 'P-04', category: 'P', text: '업무 개선을 위한 회고가 없음' },
  { id: 'P-05', category: 'P', text: '업무 편중 또는 불공정한 업무 배분' },
  { id: 'P-06', category: 'P', text: '일하는 방식의 기준이 모호함' },
  { id: 'P-07', category: 'P', text: '기술적 자원과 도구의 접근성 제한' },
  { id: 'P-08', category: 'P', text: '중요 업무에 집중하기 어려운 업무 환경' },

  { id: 'G-01', category: 'G', text: '성장 목표와 경력개발 루트의 부재' },
  { id: 'G-02', category: 'G', text: '역량 개발을 위한 지원과 제도 부족' },
  { id: 'G-03', category: 'G', text: '성과를 넘어서는 개인적 성장의 기회 부족' },
  { id: 'G-04', category: 'G', text: '멘토링과 코칭 프로그램의 부재' },
  { id: 'G-05', category: 'G', text: '직무 만족도와 직원 참여도의 저하' },
  { id: 'G-06', category: 'G', text: '성과와 노력에 대한 충분한 인정과 칭찬 부재' },
  { id: 'G-07', category: 'G', text: '도전적으로 일하기 어려운 분위기' },
  { id: 'G-08', category: 'G', text: '자기 주도적 학습과 발전의 장려 부족' },
];

export function getCategoryMeta(key: string) {
  return CATEGORY_META.find((c) => c.key === key);
}
