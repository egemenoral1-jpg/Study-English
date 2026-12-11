import type { Article } from "../types";

const article: Article = {
  id: "daily-job-interview",
  title: "My First Job Interview in English",
  level: "B1",
  topic: "İş görüşmesi",
  summaryTr: "Cem'in İngilizce yaptığı ilk iş görüşmesi: hazırlık, zor sorular ve görüşmeden çıkardığı dersler.",
  paragraphs: [
    "Two months ago I had my first job interview in English. The company was an international software firm, and the interview was online with a manager from Ireland. I had been learning English for years, but I had never used it in such a stressful situation. I was terrified.",
    "I prepared for a whole week. First, I researched the company: what they make, who their customers are and what kind of problems they solve. Then I wrote down the questions that interviewers usually ask, like 'Tell me about yourself' and 'What are your strengths and weaknesses?' I practised my answers out loud in front of a mirror, and my sister pretended to be the interviewer.",
    "On the day of the interview, I tested my camera and microphone an hour before. I wore a shirt, even though I knew they would only see the top half of me. The manager was friendly and spoke slowly, which helped a lot. The first few questions went well, because I had prepared them.",
    "Then she asked something I didn't expect: 'Tell me about a time when you made a mistake at work.' My mind went blank. After a few seconds, I took a deep breath and said, 'Sorry, could I have a moment to think?' She smiled and said, 'Of course.' I described a bug I had once missed in a project, explained how I fixed it and what I learned from it. Later I found out that this is a very common question.",
    "At the end, she asked if I had any questions. I asked about the team and about training opportunities. She seemed pleased that I was interested.",
    "A week later, they offered me the job. The most important lesson? It's fine to ask for a moment to think. Honest, calm answers are better than perfect English.",
  ],
  glossary: [
    { word: "firm", tr: "firma, şirket", pos: "noun" },
    { word: "stressful", tr: "stresli", pos: "adjective" },
    { word: "terrified", tr: "çok korkmuş", pos: "adjective" },
    { word: "researched", tr: "araştırdım", pos: "verb" },
    { word: "strengths", tr: "güçlü yönler", pos: "noun" },
    { word: "weaknesses", tr: "zayıf yönler", pos: "noun" },
    { word: "out loud", tr: "yüksek sesle", pos: "phrase" },
    { word: "pretended", tr: "-miş gibi yaptı", pos: "verb" },
    { word: "went blank", tr: "kafam bomboş oldu", pos: "phrase" },
    { word: "took a deep breath", tr: "derin bir nefes aldım", pos: "phrase" },
    { word: "bug", tr: "yazılım hatası", pos: "noun" },
    { word: "training opportunities", tr: "eğitim olanakları", pos: "noun" },
    { word: "offered", tr: "teklif ettiler", pos: "verb" },
    { word: "calm", tr: "sakin", pos: "adjective" },
  ],
  questions: [
    {
      id: "q1",
      question: "How did the writer prepare for the interview?",
      sample: "He researched the company, wrote down common questions and practised his answers out loud with his sister.",
      keywords: ["researched", "questions", "practised", "out loud"],
    },
    {
      id: "q2",
      question: "Why did the first few questions go well?",
      sample: "Because he had prepared them, and the manager was friendly and spoke slowly.",
      keywords: ["prepared", "friendly", "slowly"],
    },
    {
      id: "q3",
      question: "What did he do when his mind went blank?",
      sample: "He took a deep breath and politely asked for a moment to think, then he described a bug he had missed and what he learned.",
      keywords: ["deep breath", "moment to think", "bug"],
    },
    {
      id: "q4",
      question: "What is the most important lesson from his experience?",
      sample: "It's fine to ask for a moment to think, and honest, calm answers are better than perfect English.",
      keywords: ["moment to think", "honest", "calm", "perfect English"],
    },
  ],
};

export default article;
