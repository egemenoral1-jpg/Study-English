import type { Article } from "../types";

const article: Article = {
  id: "daily-phone-habits",
  title: "A Week Without Social Media",
  level: "B1+",
  topic: "Telefon alışkanlıkları",
  summaryTr: "Gazeteci Ece bir hafta sosyal medyayı bırakıyor: ilk günlerin zorluğu, fark ettikleri ve sonrasında değişen alışkanlıkları.",
  paragraphs: [
    "Ece, a 29-year-old journalist, used to check her phone more than a hundred times a day. One evening her screen-time report told her that she had spent almost five hours on social media apps. 'That's a part-time job,' she thought. She decided to try an experiment: one whole week without social media.",
    "She deleted the apps from her phone, told her friends they could reach her by text message or phone call, and wrote down her feelings every evening.",
    "The first two days were surprisingly hard. Whenever she was waiting for the bus or standing in a queue, her hand automatically reached for her phone. She felt bored and slightly anxious, as if she were missing something important. She also realised how often she picked up her phone without any reason at all, simply out of habit.",
    "By the fourth day, however, things had started to change. She was sleeping better, because she no longer scrolled through videos in bed. She finished a novel that had been on her bedside table for months. At work, she found it easier to concentrate on long articles, and she wrote faster. Most surprisingly, she didn't miss very much. The important news still reached her, and her close friends called her instead of just liking her posts.",
    "When the week was over, Ece reinstalled only one app, the one she needed for her job. She turned off almost all notifications and decided to check social media only twice a day, at lunchtime and in the early evening. She also bought an old-fashioned alarm clock, so that her phone could stay in the kitchen at night.",
    "'I'm not against technology,' she says. 'I just want to use it, rather than let it use me.'",
  ],
  glossary: [
    { word: "journalist", tr: "gazeteci", pos: "noun" },
    { word: "used to", tr: "eskiden … -ardı", pos: "phrase" },
    { word: "screen-time", tr: "ekran süresi", pos: "noun" },
    { word: "experiment", tr: "deney", pos: "noun" },
    { word: "queue", tr: "kuyruk, sıra", pos: "noun" },
    { word: "automatically", tr: "otomatik olarak, kendiliğinden", pos: "adverb" },
    { word: "anxious", tr: "kaygılı, endişeli", pos: "adjective" },
    { word: "out of habit", tr: "alışkanlıktan", pos: "phrase" },
    { word: "scrolled through", tr: "(ekranı) kaydırarak baktı", pos: "phrase" },
    { word: "bedside table", tr: "komodin", pos: "noun" },
    { word: "reinstalled", tr: "yeniden yükledi", pos: "verb" },
    { word: "notifications", tr: "bildirimler", pos: "noun" },
    { word: "old-fashioned", tr: "eski usul, modası geçmiş", pos: "adjective" },
    { word: "rather than", tr: "-mektense, yerine", pos: "phrase" },
  ],
  questions: [
    {
      id: "q1",
      question: "Why did Ece decide to try a week without social media?",
      sample: "Her screen-time report showed that she had spent almost five hours on social media apps, which was like a part-time job.",
      keywords: ["screen-time", "five hours", "part-time job"],
    },
    {
      id: "q2",
      question: "How did she feel during the first two days?",
      sample: "She felt bored and slightly anxious, and her hand automatically reached for her phone out of habit.",
      keywords: ["bored", "anxious", "automatically", "out of habit"],
    },
    {
      id: "q3",
      question: "What positive changes did she notice by the fourth day?",
      sample: "She was sleeping better, she finished a novel, she could concentrate more easily at work and her friends called her.",
      keywords: ["sleeping better", "novel", "concentrate", "called"],
    },
    {
      id: "q4",
      question: "What new rules did she make after the experiment?",
      sample: "She turned off almost all notifications, checked social media only twice a day and kept her phone in the kitchen at night.",
      keywords: ["notifications", "twice a day", "kitchen"],
    },
  ],
};

export default article;
