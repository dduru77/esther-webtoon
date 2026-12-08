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
    3: { tryit: { ko: '이번 주, 아프거나 외로운 사람 한 명에게 안부 전화나 카드를 보내 보기', en: 'This week, call or send a card to one person who is sick or lonely.' },
      talk: { ko: '내가 누군가를 돕고 싶다고 느낀 때는 언제였나요? 그 마음이 어떤 꿈이 될 수 있을까요?', en: 'When did you feel you wanted to help someone? What dream could that feeling become?' } },
    4: { tryit: { ko: '이번 주, 기쁜 일도 속상한 일도 숨김없이 담아 하나님께 편지 한 통 써 보기', en: 'This week, write one honest letter to God about both your joys and your hurts.' },
      talk: { ko: '에스더처럼 내 마음이 난로처럼 ‘빨갛게 달아오르는’ 때는 언제인가요? 어떻게 하면 유리처럼 맑고 세상처럼 넓은 마음이 될까요?', en: 'When does your heart get “red hot” like Esther’s stove? How can it become clear as glass and wide as the world?' } },
  },
  // 시즌 퀴즈 (정답·해설은 소책자 문장 기준). 시즌 1 퀴즈는 1~3화 완성 후 추가
  quiz: {
    1: { pass: 4, q: [
      { type: 'mc', a: 2, fixed: 1, ep: 1, ko: { q: '점동이는 김홍택의 네 딸 가운데 몇째 딸이었을까요?', o: ['첫째', '둘째', '셋째', '넷째'], ex: '점동이는 네 딸 가운데 셋째 딸입니다. 1877년 3월 16일 서울 정동에서 태어났습니다.' }, en: { q: 'Which of Kim Hong-taek’s four daughters was Jeom-dong?', o: ['The first', 'The second', 'The third', 'The fourth'], ex: 'Jeom-dong was the third of four daughters, born on March 16, 1877, in Jeong-dong, Seoul.' } },
      { type: 'ox', a: true, ep: 1, ko: { q: '미국 벨뷰의 작은 감리교 여선교회가 해마다 40달러씩 점동이의 공부를 후원했다.', ex: '맞습니다. 피츠버그 근처 벨뷰(Bellevue)의 여선교회가 해마다 40달러를 보냈습니다.' }, en: { q: 'A small Methodist women’s society in Bellevue, USA, gave $40 a year for Jeom-dong’s schooling.', ex: 'True. The society in Bellevue, near Pittsburgh, sent forty dollars every year.' } },
      { type: 'mc', a: 0, ep: 2, ko: { q: '장맛비가 쏟아지던 밤, 점동이는 무엇을 떠올리며 두려워했을까요?', o: ['노아의 홍수', '요나와 큰 물고기', '홍해를 건넌 일', '엘리야의 불'], ex: '막 배운 노아의 홍수 이야기를 떠올리며, 하나님이 큰 물로 벌을 내리실까 두려워했습니다.' }, en: { q: 'On the night of pouring rain, what story made Jeom-dong afraid?', o: ['Noah’s flood', 'Jonah and the great fish', 'Crossing the Red Sea', 'Elijah’s fire'], ex: 'She remembered the story of Noah’s flood she had just learned and feared God would punish the people with a flood.' } },
      { type: 'ox', a: false, ep: 2, ko: { q: '점동이 방의 기도 모임에는 끝까지 학생들만 모였다.', ex: '아닙니다. 조선인 선생님과 다른 여인들도 함께하면서 조선 최초의 여성 기도회의 시작이 되었습니다.' }, en: { q: 'Only schoolgirls ever came to the prayer meeting in Jeom-dong’s room.', ex: 'False. Their Korean teacher and other women joined, and it became the beginning of the first women’s prayer meeting in Korea.' } },
      { type: 'mc', a: 0, ep: 3, ko: { q: '점동이가 의사가 되고 싶다고 처음 말한 것은 어떤 일을 겪은 뒤였을까요?', o: ['구순열 수술을 도운 뒤', '영어 시험에서 1등을 한 뒤', '미국에 다녀온 뒤', '결혼한 뒤'], ex: '로제타의 구순열 수술을 도운 뒤 “저도 이런 수술을 하고 싶어요” 하고 말했습니다.' }, en: { q: 'After what experience did Jeom-dong first say she wanted to be a doctor?', o: ['Assisting at a cleft-lip operation', 'Winning first place in English', 'Visiting America', 'Getting married'], ex: 'After assisting Rosetta at a cleft-lip operation, she said she wanted to be able to do such an operation herself.' } },
      { type: 'order', ep: 3, ko: { q: '일어난 순서대로 눌러 보세요.', o: ['이화학당 입학', '장마철 밤의 기도', '보구여관 통역', '의사의 꿈을 품음'], ex: '1886년 무렵 입학, 1887년 여름 기도, 1890년 10월 통역, 그 뒤 수술을 도우며 꿈을 품었습니다.' }, en: { q: 'Tap them in the order they happened.', o: ['Entering Ewha school', 'Prayer on a rainy night', 'Interpreting at Bogu Yeogwan', 'Dreaming of becoming a doctor'], ex: 'She entered school around 1886, prayed in summer 1887, interpreted from October 1890, and then dreamed of becoming a doctor after the operation.' } },
    ] },
  },
};
