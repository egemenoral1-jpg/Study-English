import type { Article } from "../types";

const article: Article = {
  id: "daily-supermarket",
  title: "Shopping on a Budget",
  level: "A2+",
  topic: "Market alışverişi",
  summaryTr: "Üniversite öğrencisi Mert'in az parayla market alışverişi yapma yöntemleri: liste, indirimler ve mevsim sebzeleri.",
  paragraphs: [
    "Mert is a university student. He lives with two flatmates, and every month he has only a small amount of money for food. At the beginning of the year he often ran out of money before the end of the month. So he decided to change the way he shops.",
    "The first thing he does now is write a shopping list. Before he goes to the supermarket, he looks in the fridge and the cupboards and writes down only the things he really needs. In the shop he tries to follow the list. When he goes shopping without a list, he always buys snacks and other things he doesn't need.",
    "Second, he never goes shopping when he is hungry. When you are hungry, everything looks delicious and you put too many things in your trolley.",
    "Third, he compares prices. The big brands are usually on the shelves at eye level, but the cheaper products are often on the bottom shelves. He also checks the price per kilo, not only the price of the packet. A big packet is not always cheaper.",
    "Mert also buys fruit and vegetables that are in season. In winter, tomatoes are expensive and they don't taste very good, so he buys oranges, cabbage and carrots instead. On Sundays he goes to the local market in the afternoon, because many sellers give discounts before they close.",
    "Finally, he cooks at home with his flatmates. They share the cost of rice, pasta, oil and spices, and they take turns to cook. Cooking for three is cheaper than cooking for one, and it is more fun too.",
    "Now Mert saves almost a quarter of his food budget every month. He spends the extra money on books and sometimes on a cinema ticket.",
  ],
  glossary: [
    { word: "flatmates", tr: "ev arkadaşları", pos: "noun" },
    { word: "ran out of", tr: "-i tükendi, bitti", pos: "phrase" },
    { word: "cupboards", tr: "dolaplar", pos: "noun" },
    { word: "snacks", tr: "atıştırmalıklar", pos: "noun" },
    { word: "trolley", tr: "alışveriş arabası", pos: "noun" },
    { word: "compares", tr: "karşılaştırır", pos: "verb" },
    { word: "brands", tr: "markalar", pos: "noun" },
    { word: "shelves", tr: "raflar", pos: "noun" },
    { word: "in season", tr: "mevsiminde", pos: "phrase" },
    { word: "cabbage", tr: "lahana", pos: "noun" },
    { word: "discounts", tr: "indirimler", pos: "noun" },
    { word: "spices", tr: "baharatlar", pos: "noun" },
    { word: "take turns", tr: "sırayla yapmak", pos: "phrase" },
    { word: "budget", tr: "bütçe", pos: "noun" },
  ],
  questions: [
    {
      id: "q1",
      question: "What happens when Mert goes shopping without a list?",
      sample: "When he goes shopping without a list, he always buys snacks and other things he doesn't need.",
      keywords: ["without a list", "snacks", "doesn't need"],
    },
    {
      id: "q2",
      question: "Why shouldn't you go shopping when you are hungry?",
      sample: "Because everything looks delicious and you put too many things in your trolley.",
      keywords: ["delicious", "too many", "trolley"],
    },
    {
      id: "q3",
      question: "Where can you usually find the cheaper products in a supermarket?",
      sample: "The cheaper products are often on the bottom shelves, while the big brands are at eye level.",
      keywords: ["cheaper", "bottom shelves", "eye level"],
    },
    {
      id: "q4",
      question: "Why does Mert go to the local market on Sunday afternoons?",
      sample: "He goes in the afternoon because many sellers give discounts before they close.",
      keywords: ["afternoon", "sellers", "discounts"],
    },
    {
      id: "q5",
      question: "How do Mert and his flatmates save money on cooking?",
      sample: "They share the cost of rice, pasta and oil, and they take turns to cook, because cooking for three is cheaper.",
      keywords: ["share", "take turns", "cheaper"],
    },
  ],
};

export default article;
