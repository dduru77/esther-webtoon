// 시즌 구성 · 화별 카드(실제 기록/이번 주에 해 보기/가족과 나눌 질문) · 시즌 퀴즈
// data.js(대본)와 따로 두어 대본 작업과 겹치지 않게 함
window.WEBTOON_X = {
  youtube: 'https://esther.churchhistory.kr/',
  seasons: [
    { n: 1, eps: [1, 3], ko: { title: '김점동, 정동의 셋째 딸', parts: '1. 김점동으로의 삶' }, en: { title: 'Jeom-dong, the Third Daughter of Jeong-dong', parts: '1. Life as Kim Jeom-dong' } },
    { n: 2, eps: [4, 5], ko: { title: '김에스더, 별이 된 이름', parts: '2. 김에스더로의 삶' }, en: { title: 'Esther, a Name Like a Star', parts: '2. Life as Esther Kim' } },
    { n: 3, eps: [6, 9], ko: { title: '박에스더, 바다를 건너', parts: '3. 박에스더로의 삶' }, en: { title: 'Esther Pak, Across the Sea', parts: '3. Life as Esther Pak' } },
    { n: 4, eps: [10, 12], ko: { title: '의사 박에스더, 빛의 빚', parts: '3. 박에스더로의 삶 · 나오며' }, en: { title: 'Dr. Esther Pak, a Debt of Light', parts: '3. Life as Esther Pak · Epilogue' } },
  ],
  // 화별 카드
  ep: {
    1: { real: { img: 'real_ep01.jpg', ko: '소녀 시절의 김점동(박에스더). 정동의 셋째 딸 김점동이 훗날 조선 최초의 여의사가 됩니다. 그동안 태어난 해가 1876년으로 알려졌지만, 1900년 6월 미국 인구조사 기록에는 1877년으로 적혀 있습니다.', en: 'Kim Jeom-dong (Esther Pak) as a girl. The third daughter of a poor family in Jeong-dong would become Korea’s first woman doctor. Her birth year is often given as 1876, but the June 1900 U.S. Census records it as 1877.' },
      tryit: { ko: '이번 주, 가족과 교우의 이름을 불러 주며 한 사람씩 축복해 보기', en: 'This week, call family members and church friends by name and bless them one by one.' },
      talk: { ko: '내 이름에는 어떤 뜻과 사연이 담겨 있나요? 하나님은 내 이름을 어떻게 부르실까요?', en: 'What meaning or story is in my name? How do you think God calls my name?' } },
    2: { tryit: { ko: '이번 주, 잠들기 전 가족이 함께 무릎 꿇고 3분 동안 기도해 보기', en: 'This week, kneel together as a family for three minutes of prayer before bed.' },
      talk: { ko: '요즘 내 마음을 가장 두렵게 하는 것은 무엇인가요? 그 두려움을 하나님께 어떻게 말씀드릴 수 있을까요?', en: 'What makes you most afraid these days? How could you tell God about that fear?' } },
  },
  // 시즌 퀴즈 (정답·해설은 소책자 문장 기준). 시즌 1 퀴즈는 1~3화 완성 후 추가
  quiz: {},
};
