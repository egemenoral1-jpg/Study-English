import type { Article } from "../types";

const article: Article = {
  id: "daily-morning-routine",
  title: "A Busy Morning",
  level: "A2+",
  topic: "Günlük rutin",
  summaryTr: "Selin'in hafta içi sabahı: alarm, kahvaltı, otobüs ve işe geç kalmamak için küçük alışkanlıklar.",
  paragraphs: [
    "Selin is twenty-six years old and she works in an office in the city centre. On weekdays her alarm rings at half past six. She usually wants to stay in bed for five more minutes, but she knows that this is a bad idea. If she presses the snooze button, she is always late.",
    "First, she opens the curtains and drinks a big glass of water. Then she has a quick shower and gets dressed. She chooses her clothes the night before, so she does not waste time in the morning. While the kettle is boiling, she checks the weather on her phone. If it is going to rain, she puts an umbrella in her bag.",
    "Breakfast is important for Selin. She doesn't like to eat a lot, but she never leaves home with an empty stomach. She usually has some bread with cheese, olives and tomatoes, and a cup of tea. On Fridays she makes an omelette because she has more time.",
    "At quarter past seven she leaves the flat and walks to the bus stop. The bus is often crowded, so she sometimes has to stand. She doesn't mind, because she listens to podcasts in English on the way. It is a good way to practise her listening without extra effort.",
    "She arrives at work at about eight o'clock. Before she starts, she makes a short to-do list for the day. It helps her to focus on the most important tasks first.",
    "Selin's mornings are busy, but they are not stressful anymore. A year ago she was always in a hurry and often forgot her keys or her wallet. Now she has a simple routine, and she feels calmer and more organised.",
  ],
  glossary: [
    { word: "weekdays", tr: "hafta içi günler", pos: "noun" },
    { word: "alarm", tr: "çalar saat, alarm", pos: "noun" },
    { word: "snooze button", tr: "erteleme düğmesi", pos: "noun" },
    { word: "curtains", tr: "perdeler", pos: "noun" },
    { word: "gets dressed", tr: "giyinir", pos: "phrase" },
    { word: "waste time", tr: "vakit kaybetmek", pos: "phrase" },
    { word: "kettle", tr: "su ısıtıcısı, çaydanlık", pos: "noun" },
    { word: "empty stomach", tr: "aç karnına", pos: "phrase" },
    { word: "crowded", tr: "kalabalık", pos: "adjective" },
    { word: "doesn't mind", tr: "aldırmaz, sorun etmez", pos: "phrase" },
    { word: "effort", tr: "çaba", pos: "noun" },
    { word: "to-do list", tr: "yapılacaklar listesi", pos: "noun" },
    { word: "in a hurry", tr: "aceleyle, telaşla", pos: "phrase" },
    { word: "calmer", tr: "daha sakin", pos: "adjective" },
  ],
  questions: [
    {
      id: "q1",
      question: "Why doesn't Selin press the snooze button?",
      sample: "Because if she presses the snooze button, she is always late for work.",
      keywords: ["presses", "snooze", "always late"],
    },
    {
      id: "q2",
      question: "What does she do the night before to save time?",
      sample: "She chooses her clothes the night before, so she does not waste time in the morning.",
      keywords: ["chooses", "clothes", "waste time"],
    },
    {
      id: "q3",
      question: "How does she use her time on the bus?",
      sample: "She listens to podcasts in English, so she practises her listening on the way.",
      keywords: ["listens", "podcasts", "listening"],
    },
    {
      id: "q4",
      question: "How has her morning changed in the last year?",
      sample: "A year ago she was always in a hurry and forgot her keys, but now she has a simple routine and feels calmer.",
      keywords: ["in a hurry", "simple routine", "calmer"],
    },
  ],
};

export default article;
