import type { Article } from "../types";

const article: Article = {
  id: "daily-cooking-for-guests",
  title: "Cooking Dinner for Guests",
  level: "B1",
  topic: "Yemek ve misafir ağırlamak",
  summaryTr: "Nazlı ilk kez kalabalık bir akşam yemeği veriyor: menü planı, alerji sorusu, mutfakta küçük bir kaza ve sonuç.",
  paragraphs: [
    "Nazlı loves eating, but until last month she had never cooked a proper dinner for more than two people. When her new colleagues said they would like to see her flat, she invited six of them for dinner on Friday. As soon as she sent the invitation, she started to panic.",
    "Her mother gave her some good advice on the phone: 'Don't try anything new. Cook dishes that you have already made successfully, and prepare as much as possible the day before.' So Nazlı chose a simple menu: lentil soup, chicken with rice, a big green salad and a chocolate cake for dessert.",
    "She also sent a message to her guests to ask if anyone had allergies or didn't eat certain things. It was a good idea. One colleague was vegetarian and another was allergic to nuts. Nazlı decided to make stuffed peppers as a vegetarian option and to leave the walnuts out of the cake.",
    "On Thursday evening she made the soup and the cake, and she chopped all the vegetables. On Friday she came home early from work, tidied the living room and set the table. Everything was going according to plan until she burned the rice while she was answering the door. The kitchen smelled awful, and she wanted to cry.",
    "Luckily, one of her guests, Ahmet, worked in a restaurant when he was a student. He laughed, opened the window and helped her cook a new pot of rice in fifteen minutes. In the meantime, the others enjoyed the soup and nobody seemed to notice the problem.",
    "The evening was a big success. Her colleagues asked for the cake recipe, and they stayed until midnight, chatting and laughing. Nazlı realised that guests don't expect a perfect meal. They come for good company, and a small kitchen disaster can even become a funny story.",
  ],
  glossary: [
    { word: "proper", tr: "düzgün, gerçek anlamda", pos: "adjective" },
    { word: "colleagues", tr: "iş arkadaşları", pos: "noun" },
    { word: "invitation", tr: "davet", pos: "noun" },
    { word: "panic", tr: "paniğe kapılmak", pos: "verb" },
    { word: "lentil soup", tr: "mercimek çorbası", pos: "noun" },
    { word: "allergies", tr: "alerjiler", pos: "noun" },
    { word: "vegetarian", tr: "vejetaryen", pos: "adjective" },
    { word: "stuffed peppers", tr: "biber dolması", pos: "noun" },
    { word: "walnuts", tr: "cevizler", pos: "noun" },
    { word: "chopped", tr: "doğradı", pos: "verb" },
    { word: "set the table", tr: "sofrayı kurdu", pos: "phrase" },
    { word: "according to plan", tr: "plana göre", pos: "phrase" },
    { word: "burned", tr: "yaktı", pos: "verb" },
    { word: "in the meantime", tr: "bu arada", pos: "phrase" },
    { word: "company", tr: "arkadaşlık, eşlik (bağlama göre: şirket)", pos: "noun" },
  ],
  questions: [
    {
      id: "q1",
      question: "What advice did Nazlı's mother give her?",
      sample: "She told her not to try anything new, to cook dishes she had made before and to prepare as much as possible the day before.",
      keywords: ["anything new", "dishes", "day before"],
    },
    {
      id: "q2",
      question: "Why was it a good idea to ask the guests about allergies?",
      sample: "Because one colleague was vegetarian and another was allergic to nuts, so she made stuffed peppers and left the walnuts out of the cake.",
      keywords: ["vegetarian", "allergic", "stuffed peppers", "walnuts"],
    },
    {
      id: "q3",
      question: "What went wrong, and how was the problem solved?",
      sample: "She burned the rice while answering the door, but Ahmet helped her cook a new pot of rice in fifteen minutes.",
      keywords: ["burned the rice", "Ahmet", "new pot"],
    },
    {
      id: "q4",
      question: "What did Nazlı realise at the end of the evening?",
      sample: "She realised that guests don't expect a perfect meal; they come for good company.",
      keywords: ["guests", "perfect meal", "good company"],
    },
  ],
};

export default article;
