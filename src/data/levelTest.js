// Seviye belirleme testi: 30 soru, A–E seçenekleri, tek doğru cevap.
// Sorular ve cevap anahtarı 'Adult English Placement Test' belgesinden alınmıştır.

// Her sayfada gösterilecek soru sayısı.
export const PER_PAGE = 10;

// Süre (dakika).
export const DURATION_MIN = 40;

// Puan aralıkları (belgedeki önerilen yerleştirme puanları; kesin CEFR sınırı değildir).
export const levels = [
  { min: 0, max: 6, code: 'A1', name: 'Beginner', tr: 'Başlangıç' },
  { min: 7, max: 12, code: 'A2', name: 'Elementary', tr: 'Temel' },
  { min: 13, max: 18, code: 'B1', name: 'Intermediate', tr: 'Orta' },
  { min: 19, max: 24, code: 'B2', name: 'Upper-intermediate', tr: 'Orta üstü' },
  { min: 25, max: 30, code: 'C1', name: 'Advanced', tr: 'İleri' },
];

export const levelFor = (score) => levels.find((l) => score >= l.min && score <= l.max) ?? levels[0];

// `answer` = doğru seçeneğin sırası (0 = A, 4 = E).
export const questions = [
  {
    id: 1,
    text: 'My sister _____ a teacher.',
    options: ['am', 'are', 'is', 'be', 'being'],
    answer: 2,
  },
  {
    id: 2,
    text: '_____ you have any brothers or sisters?',
    options: ['Does', 'Are', 'Is', 'Do', 'Have'],
    answer: 3,
  },
  {
    id: 3,
    text: 'There _____ some milk in the fridge.',
    options: ['are', 'have', 'be', 'am', 'is'],
    answer: 4,
  },
  {
    id: 4,
    text: 'My father _____ to work every morning.',
    options: ['go', 'goes', 'going', 'is go', 'gone'],
    answer: 1,
  },
  {
    id: 5,
    text: 'Listen! Someone _____ at the door.',
    options: ['knocks', 'knock', 'knocked', 'is knocking', 'has knock'],
    answer: 3,
  },
  {
    id: 6,
    text: 'We _____ a very interesting film last night.',
    options: ['see', 'seen', 'saw', 'have see', 'seeing'],
    answer: 2,
  },
  {
    id: 7,
    text: 'I have worked here _____ three years.',
    options: ['since', 'during', 'from', 'for', 'by'],
    answer: 3,
  },
  {
    id: 8,
    text: 'If I have enough money, I _____ a new laptop.',
    options: ['bought', 'would buy', 'will buy', 'had bought', 'buying'],
    answer: 2,
  },
  {
    id: 9,
    text: 'This is _____ restaurant I have ever visited.',
    options: ['better', 'the better', 'best', 'more good', 'the best'],
    answer: 4,
  },
  {
    id: 10,
    text: "You _____ wear a seat belt when driving. It's the law.",
    options: ['might', 'must', 'could', 'would', 'may'],
    answer: 1,
  },
  {
    id: 11,
    text: 'Have you finished your assignment _____?',
    options: ['already', 'just', 'yet', 'ever', 'still'],
    answer: 2,
  },
  {
    id: 12,
    text: 'When I arrived at the airport, my plane _____.',
    options: ['leaves', 'has left', 'was leaving tomorrow', 'had already left', 'is leaving'],
    answer: 3,
  },
  {
    id: 13,
    text: 'She asked me where _____.',
    options: ['did I work', 'I worked', 'do I work', 'was I working', 'I am work'],
    answer: 1,
  },
  {
    id: 14,
    text: 'If I _____ you, I would accept the job offer.',
    options: ['am', 'will be', 'were', 'have been', 'would be'],
    answer: 2,
  },
  {
    id: 15,
    text: 'The new hospital _____ next year.',
    options: ['will build', 'will have building', 'is build', 'will be built', 'has built'],
    answer: 3,
  },
  {
    id: 16,
    text: 'I wish I _____ more attention during the meeting yesterday.',
    options: ['paid', 'have paid', 'would pay', 'pay', 'had paid'],
    answer: 4,
  },
  {
    id: 17,
    text: 'Despite _____ exhausted, she managed to finish the project.',
    options: ['be', 'being', 'was', 'to be', 'been'],
    answer: 1,
  },
  {
    id: 18,
    text: 'I am not used to _____ in such a noisy environment.',
    options: ['work', 'worked', 'working', 'have worked', 'be working'],
    answer: 2,
  },
  {
    id: 19,
    text: 'By the time the guests arrived, we _____ dinner.',
    options: ['finish', 'have finished', 'were finishing tomorrow', 'had already finished', 'will finish'],
    answer: 3,
  },
  {
    id: 20,
    text: 'Had I known about the problem, I _____ you earlier.',
    options: ['would inform', 'informed', 'will have informed', 'would have informed', 'had informed'],
    answer: 3,
  },
  {
    id: 21,
    text: 'The director insisted that the proposal _____ immediately.',
    options: ['is reviewed', 'was reviewing', 'be reviewed', 'has reviewed', 'will reviewing'],
    answer: 2,
  },
  {
    id: 22,
    text: 'The company is expected _____ its international operations next year.',
    options: ['expanding', 'expand', 'to expand', 'to expanding', 'expanded'],
    answer: 2,
  },
  {
    id: 23,
    text: 'No sooner _____ the building than the fire alarm went off.',
    options: ['we had entered', 'had we entered', 'we entered', 'did we entered', 'have we entered'],
    answer: 1,
  },
  {
    id: 24,
    text: 'The research produced unexpected results, _____ led to further investigation.',
    options: ['that', 'what', 'who', 'where', 'which'],
    answer: 4,
  },
  {
    id: 25,
    text: 'Not until the final report was published _____ the full extent of the financial crisis.',
    options: [
      'the public understood',
      'had the public understand',
      'did the public understand',
      'the public had understood',
      'does the public understood',
    ],
    answer: 2,
  },
  {
    id: 26,
    text: 'His argument was so _____ that even experts struggled to identify its central point.',
    options: ['coherent', 'concise', 'transparent', 'convoluted', 'straightforward'],
    answer: 3,
  },
  {
    id: 27,
    text: 'Were the negotiations _____ to fail, the company would face significant financial losses.',
    options: ['—', 'being', 'to', 'have', 'having'],
    answer: 2,
  },
  {
    id: 28,
    text: 'The government introduced new measures in an attempt to _____ the negative effects of inflation.',
    options: ['intensify', 'aggravate', 'accelerate', 'undermine', 'mitigate'],
    answer: 4,
  },
  {
    id: 29,
    text: 'Much as I _____ your concerns, I believe the benefits outweigh the risks.',
    options: ['appreciate', 'am appreciating', 'have been appreciate', 'would appreciated', 'appreciating'],
    answer: 0,
  },
  {
    id: 30,
    text: '_____ extensive research, the team was unable to establish a definitive link between the two factors.',
    options: ['Although', 'Despite conducting', 'In spite', 'Nevertheless', 'Whereas'],
    answer: 1,
  },
];
