export const WORD_SETS = [
  ['사과', '기차', '의자', '하늘', '연필'],
  ['바다', '나무', '시계', '장갑', '고양이'],
  ['전화', '달력', '안경', '버스', '꽃'],
  ['책상', '우산', '지갑', '신발', '창문'],
];

export const NUMBER_SEQUENCES = [
  [3, 7, 2, 9, 4],
  [8, 1, 5, 6, 3],
  [2, 9, 7, 4, 1],
  [6, 3, 8, 2, 5],
];

export const ORIENTATION_QUESTIONS = [
  {
    question: '오늘은 무슨 요일인가요?',
    options: ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'],
    getAnswer: () => ['일', '월', '화', '수', '목', '금', '토'][new Date().getDay()] + '요일',
  },
  {
    question: '지금은 몇 월인가요?',
    options: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
    getAnswer: () => (new Date().getMonth() + 1) + '월',
  },
  {
    question: '지금은 몇 계절인가요?',
    options: ['봄', '여름', '가을', '겨울'],
    getAnswer: () => {
      const month = new Date().getMonth() + 1;
      if (month >= 3 && month <= 5) return '봄';
      if (month >= 6 && month <= 8) return '여름';
      if (month >= 9 && month <= 11) return '가을';
      return '겨울';
    },
  },
];

export const ATTENTION_TASKS = [
  { instruction: '다음 중 동물이 아닌 것은?', options: ['고양이', '강아지', '사과', '토끼'], answer: '사과' },
  { instruction: '다음 중 탈것이 아닌 것은?', options: ['자동차', '기차', '책상', '비행기'], answer: '책상' },
  { instruction: '다음 중 음식이 아닌 것은?', options: ['김치', '연필', '밥', '국수'], answer: '연필' },
  { instruction: '다음 중 색깔이 아닌 것은?', options: ['빨강', '파랑', '의자', '노랑'], answer: '의자' },
];
