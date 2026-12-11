import type { Article } from "../types";

const article: Article = {
  id: "daily-neighbours",
  title: "Getting to Know the Neighbours",
  level: "B1-",
  topic: "Komşuluk ve küçük sohbet",
  summaryTr: "Yeni bir apartmana taşınan Deniz'in komşularıyla tanışması: küçük sohbet, yardımlaşma ve bir anlaşmazlık.",
  paragraphs: [
    "When Deniz moved into a new apartment building last spring, she didn't know anyone. In her old building, people never talked to each other. They just said a quick 'hello' in the lift and looked at their phones. This time she wanted things to be different.",
    "On her first weekend she baked a cake and knocked on the doors on her floor. 'Hi, I'm Deniz. I've just moved into flat number eight,' she said. Most people were surprised, but they were also pleased. An older man called Mr Kaya invited her in for tea, and a young couple with a baby gave her their phone number in case she ever needed help.",
    "Small talk was easier than she expected. People like to talk about simple things: the weather, the traffic, the noisy building work across the street. Deniz learned that a short, friendly conversation in the corridor can make the whole day feel better.",
    "Soon the neighbours started to help each other. When Deniz went on holiday, Mr Kaya watered her plants. In return, she carried his shopping bags up the stairs when the lift was broken. The young couple sometimes asked her to receive their parcels while they were at work.",
    "Of course, not everything was perfect. One neighbour played loud music late at night, and nobody could sleep. Instead of complaining to the building manager immediately, Deniz decided to talk to him politely. She explained that she had to get up early for work. He apologised and said he hadn't realised the walls were so thin. After that, he turned the music down after ten o'clock.",
    "Now, one year later, Deniz feels at home in her building. Having good neighbours doesn't cost anything, she says, but it makes life safer, easier and much more pleasant.",
  ],
  glossary: [
    { word: "lift", tr: "asansör", pos: "noun" },
    { word: "knocked on", tr: "kapısını çaldı", pos: "phrase" },
    { word: "pleased", tr: "memnun", pos: "adjective" },
    { word: "in case", tr: "olur da … diye", pos: "phrase" },
    { word: "small talk", tr: "havadan sudan sohbet", pos: "noun" },
    { word: "corridor", tr: "koridor", pos: "noun" },
    { word: "watered", tr: "suladı", pos: "verb" },
    { word: "in return", tr: "karşılığında", pos: "phrase" },
    { word: "parcels", tr: "paketler, kargolar", pos: "noun" },
    { word: "complaining", tr: "şikâyet etmek", pos: "verb" },
    { word: "politely", tr: "kibarca", pos: "adverb" },
    { word: "apologised", tr: "özür diledi", pos: "verb" },
    { word: "turned the music down", tr: "müziğin sesini kıstı", pos: "phrase" },
    { word: "feels at home", tr: "kendini evinde hisseder", pos: "phrase" },
  ],
  questions: [
    {
      id: "q1",
      question: "What was the problem in Deniz's old building?",
      sample: "People never talked to each other; they just said hello in the lift and looked at their phones.",
      keywords: ["never talked", "lift", "phones"],
    },
    {
      id: "q2",
      question: "What did Deniz do on her first weekend?",
      sample: "She baked a cake and knocked on the doors on her floor to introduce herself.",
      keywords: ["baked", "cake", "knocked"],
    },
    {
      id: "q3",
      question: "How did Deniz and Mr Kaya help each other?",
      sample: "Mr Kaya watered her plants when she was on holiday, and in return she carried his shopping bags up the stairs.",
      keywords: ["watered", "plants", "in return", "shopping bags"],
    },
    {
      id: "q4",
      question: "How did Deniz solve the problem with the loud music?",
      sample: "Instead of complaining to the building manager, she talked to the neighbour politely, and he turned the music down.",
      keywords: ["complaining", "politely", "turned the music down"],
    },
  ],
};

export default article;
