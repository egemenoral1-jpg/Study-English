import type { Article } from "../types";

const article: Article = {
  id: "daily-sleep",
  title: "Why Are We So Tired All the Time?",
  level: "B1+",
  topic: "Uyku ve sağlık",
  summaryTr: "Neden hep yorgunuz? Uykunun önemi, ekranların etkisi ve daha iyi uyumak için basit alışkanlıklar.",
  paragraphs: [
    "Ask a group of adults how they feel, and many of them will give the same answer: tired. Experts say that most adults need between seven and nine hours of sleep a night, yet a large number of people regularly get less than six. We often treat sleep as something we can cut when life gets busy, but the effects of losing it are more serious than we think.",
    "While we sleep, the body repairs itself and the brain sorts and stores the information it received during the day. This is why students who sleep well after studying usually remember more than those who stay up all night. A lack of sleep, on the other hand, makes it harder to concentrate, affects our mood and weakens the immune system, so we catch colds more easily. In the long term it is also linked to weight gain and heart problems.",
    "One of the biggest enemies of good sleep is the screen in our hands. Phones, tablets and laptops give off blue light, which tells the brain that it is still daytime. On top of that, social media and news keep our minds active exactly when they should be slowing down.",
    "The good news is that small changes can make a real difference. Going to bed and getting up at the same time every day, even at weekends, helps to set the body clock. A cool, dark and quiet bedroom is ideal. It is also wise to avoid coffee in the afternoon and heavy meals late in the evening. Many people find that leaving the phone outside the bedroom and reading a paper book for twenty minutes helps them fall asleep faster.",
    "Sleep is not a waste of time. It is one of the most effective and cheapest ways to improve our health, our work and our relationships.",
  ],
  glossary: [
    { word: "experts", tr: "uzmanlar", pos: "noun" },
    { word: "regularly", tr: "düzenli olarak", pos: "adverb" },
    { word: "repairs", tr: "onarır", pos: "verb" },
    { word: "stores", tr: "depolar, saklar", pos: "verb" },
    { word: "stay up", tr: "yatmamak, uyanık kalmak", pos: "phrase" },
    { word: "a lack of", tr: "… eksikliği", pos: "phrase" },
    { word: "concentrate", tr: "odaklanmak", pos: "verb" },
    { word: "mood", tr: "ruh hâli", pos: "noun" },
    { word: "immune system", tr: "bağışıklık sistemi", pos: "noun" },
    { word: "weight gain", tr: "kilo alma", pos: "noun" },
    { word: "give off", tr: "yaymak, saçmak", pos: "phrase" },
    { word: "on top of that", tr: "üstelik", pos: "phrase" },
    { word: "body clock", tr: "biyolojik saat", pos: "noun" },
    { word: "wise", tr: "akıllıca", pos: "adjective" },
    { word: "fall asleep", tr: "uykuya dalmak", pos: "phrase" },
  ],
  questions: [
    {
      id: "q1",
      question: "What happens in the body and the brain while we sleep?",
      sample: "The body repairs itself and the brain sorts and stores the information it received during the day.",
      keywords: ["repairs", "brain", "stores", "information"],
    },
    {
      id: "q2",
      question: "What are the effects of a lack of sleep?",
      sample: "It makes it harder to concentrate, affects our mood and weakens the immune system, and in the long term it is linked to weight gain and heart problems.",
      keywords: ["concentrate", "mood", "immune system", "weight gain"],
    },
    {
      id: "q3",
      question: "Why are screens bad for sleep?",
      sample: "They give off blue light that tells the brain it is still daytime, and social media keeps our minds active.",
      keywords: ["blue light", "daytime", "social media", "active"],
    },
    {
      id: "q4",
      question: "Give three tips from the text for sleeping better.",
      sample: "Go to bed at the same time every day, avoid coffee in the afternoon and leave the phone outside the bedroom.",
      keywords: ["same time", "coffee", "phone", "bedroom"],
    },
  ],
};

export default article;
