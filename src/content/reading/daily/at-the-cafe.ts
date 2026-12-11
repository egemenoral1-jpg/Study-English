import type { Article } from "../types";

const article: Article = {
  id: "daily-at-the-cafe",
  title: "Meeting an Old Friend at a Café",
  level: "A2+",
  topic: "Kafede sipariş ve sohbet",
  summaryTr: "Can, yıllardır görmediği okul arkadaşıyla bir kafede buluşuyor: sipariş vermek, hesap ödemek ve sohbet etmek.",
  paragraphs: [
    "Last Saturday Can met his old school friend Elif. They hadn't seen each other for almost five years, because Elif moved to Germany after university. When she sent him a message and said she was in Istanbul for a week, Can was really happy. They decided to meet at a small café near the sea.",
    "Can arrived ten minutes early and found a table by the window. When Elif came in, he recognised her immediately. She had shorter hair, but her smile was the same. They hugged and sat down.",
    "A young waiter brought the menu. 'What can I get you?' he asked. Elif ordered a latte with oat milk and a piece of cheesecake. Can wasn't very hungry, so he only asked for a Turkish coffee and a glass of water. 'Would you like anything else?' the waiter asked. 'No, thanks. That's all for now,' Can answered.",
    "While they were waiting, they started to catch up. Elif told him about her job at a design company in Berlin. The work was interesting, but the winters were long and dark, and she missed Turkish food a lot. Can talked about his new flat and his plan to change his job next year.",
    "Time passed very quickly. After two hours, Can asked for the bill. Elif wanted to pay, but Can insisted. 'You're my guest today,' he said. 'You can pay next time in Berlin!' He paid by card and left a small tip for the waiter, because the service was friendly and fast.",
    "Before they said goodbye, they promised to keep in touch and to call each other more often. On the way home, Can thought about how easy it is to lose contact with good friends, and how nice it feels to find them again.",
  ],
  glossary: [
    { word: "recognised", tr: "tanıdı", pos: "verb" },
    { word: "immediately", tr: "hemen, anında", pos: "adverb" },
    { word: "hugged", tr: "sarıldılar", pos: "verb" },
    { word: "waiter", tr: "garson", pos: "noun" },
    { word: "ordered", tr: "sipariş etti", pos: "verb" },
    { word: "oat milk", tr: "yulaf sütü", pos: "noun" },
    { word: "catch up", tr: "hasret gidermek, son durumu konuşmak", pos: "phrase" },
    { word: "missed", tr: "özledi", pos: "verb" },
    { word: "the bill", tr: "hesap", pos: "noun" },
    { word: "insisted", tr: "ısrar etti", pos: "verb" },
    { word: "guest", tr: "misafir", pos: "noun" },
    { word: "tip", tr: "bahşiş", pos: "noun" },
    { word: "keep in touch", tr: "iletişimi koparmamak", pos: "phrase" },
    { word: "lose contact", tr: "irtibatı kaybetmek", pos: "phrase" },
  ],
  questions: [
    {
      id: "q1",
      question: "Why hadn't Can and Elif seen each other for five years?",
      sample: "Because Elif moved to Germany after university, so they couldn't meet.",
      keywords: ["moved", "Germany", "university"],
    },
    {
      id: "q2",
      question: "What did each of them order?",
      sample: "Elif ordered a latte with oat milk and a cheesecake, and Can only asked for a Turkish coffee and a glass of water.",
      keywords: ["latte", "cheesecake", "Turkish coffee"],
    },
    {
      id: "q3",
      question: "What does Elif like and dislike about her life in Berlin?",
      sample: "She likes her interesting job at a design company, but the winters are long and dark and she misses Turkish food.",
      keywords: ["job", "winters", "Turkish food"],
    },
    {
      id: "q4",
      question: "Why did Can pay the bill and leave a tip?",
      sample: "He paid because Elif was his guest, and he left a tip because the service was friendly and fast.",
      keywords: ["guest", "tip", "service"],
    },
  ],
};

export default article;
