import type { Article } from "../types";

const article: Article = {
  id: "daily-renting-a-flat",
  title: "Looking for a Flat",
  level: "B1",
  topic: "Ev kiralamak",
  summaryTr: "İş için İzmir'e taşınan Emre'nin ev arama süreci: ilanlar, ev gezmek, depozito ve kira sözleşmesi.",
  paragraphs: [
    "When Emre got a job offer in Izmir, he was excited, but he also had a big problem: he needed to find a flat in less than a month. He had never rented a place on his own before, so he asked his friends for advice and started looking at adverts online.",
    "At first, it was quite disappointing. Many flats looked great in the photos, but in real life they were dark, noisy or much smaller than he had expected. One landlord didn't even mention that the flat was on the sixth floor of a building without a lift. Emre learned that he should always visit a flat before making a decision, and that he should visit it during the day, when he could see the natural light.",
    "He also made a list of questions to ask. Are the bills included in the rent? How much is the deposit? Is the heating central or does every flat have its own boiler? How long is the contract, and what happens if he wants to leave early? Some landlords were happy to answer, while others seemed annoyed, which was useful information too.",
    "After visiting eight flats, he finally found one that he liked. It was a one-bedroom flat with a small balcony, fifteen minutes' walk from his office. The rent was a little higher than he had planned, but he would save money on transport. The landlady was a retired teacher who seemed honest and kind.",
    "Before signing the contract, Emre read every line carefully and asked her to write down the condition of the furniture and the walls. He also took photos of everything, so that there would be no arguments about damage when he moved out. Then he paid the first month's rent and a deposit of two months.",
    "The search was tiring, but Emre is glad he was patient. He now has a home he enjoys coming back to after work.",
  ],
  glossary: [
    { word: "job offer", tr: "iş teklifi", pos: "noun" },
    { word: "rented", tr: "kiraladı", pos: "verb" },
    { word: "adverts", tr: "ilanlar", pos: "noun" },
    { word: "disappointing", tr: "hayal kırıklığı yaratan", pos: "adjective" },
    { word: "landlord", tr: "ev sahibi", pos: "noun" },
    { word: "bills", tr: "faturalar", pos: "noun" },
    { word: "deposit", tr: "depozito", pos: "noun" },
    { word: "boiler", tr: "kombi", pos: "noun" },
    { word: "contract", tr: "sözleşme", pos: "noun" },
    { word: "landlady", tr: "ev sahibi (kadın)", pos: "noun" },
    { word: "retired", tr: "emekli", pos: "adjective" },
    { word: "condition", tr: "durum, hâl", pos: "noun" },
    { word: "damage", tr: "hasar", pos: "noun" },
    { word: "moved out", tr: "evden çıktı, taşındı", pos: "phrase" },
    { word: "patient", tr: "sabırlı", pos: "adjective" },
  ],
  questions: [
    {
      id: "q1",
      question: "Why were many of the flats disappointing?",
      sample: "They looked great in the photos, but in real life they were dark, noisy or much smaller than he had expected.",
      keywords: ["photos", "real life", "dark", "smaller"],
    },
    {
      id: "q2",
      question: "Why should you visit a flat during the day?",
      sample: "Because during the day you can see how much natural light the flat has.",
      keywords: ["during the day", "natural light", "flat"],
    },
    {
      id: "q3",
      question: "Why did Emre choose the flat even though the rent was higher?",
      sample: "Because it was fifteen minutes' walk from his office, so he would save money on transport.",
      keywords: ["walk", "office", "save money", "transport"],
    },
    {
      id: "q4",
      question: "What did he do before signing the contract, and why?",
      sample: "He read the contract carefully and took photos of everything, so that there would be no arguments about damage later.",
      keywords: ["read", "photos", "arguments", "damage"],
    },
  ],
};

export default article;
