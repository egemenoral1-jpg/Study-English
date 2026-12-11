import type { Article } from "../types";

const article: Article = {
  id: "daily-doctor",
  title: "A Visit to the Doctor",
  level: "B1-",
  topic: "Doktorda",
  summaryTr: "Zeynep birkaç gündür hasta; randevu alıyor, doktora belirtilerini anlatıyor ve eczaneden ilacını alıyor.",
  paragraphs: [
    "For three days Zeynep had felt terrible. She had a sore throat, a headache and a high temperature, and she was coughing all night. At first she thought it was just a cold, so she drank lots of tea with honey and lemon. But on Thursday morning she felt even worse, so she decided to see a doctor.",
    "She called the health centre and made an appointment for the same afternoon. When she arrived, the receptionist asked for her ID card and told her to wait. The waiting room was full of people who were sneezing and coughing, and Zeynep put on a mask.",
    "After twenty minutes a nurse called her name. The doctor was a friendly woman in her fifties. 'So, what seems to be the problem?' she asked. Zeynep described her symptoms and said that she had been ill since Monday. The doctor listened to her chest, looked at her throat and took her temperature. It was 38.5 degrees.",
    "'It looks like a throat infection,' the doctor said. 'I'm going to give you a prescription for antibiotics. Take one tablet twice a day, after meals, for seven days. Don't stop when you feel better, finish the whole box.' She also told Zeynep to rest, drink plenty of water and stay at home for a few days. Then she wrote a sick note for her employer.",
    "On the way home, Zeynep stopped at a pharmacy. The pharmacist gave her the medicine and explained the instructions again. She also recommended some throat lozenges for the pain.",
    "Zeynep spent the weekend on the sofa, watching films and sleeping a lot. By Tuesday her temperature was normal and her throat didn't hurt anymore. She went back to work on Wednesday, but she continued taking the tablets until the box was empty, just as the doctor had said.",
  ],
  glossary: [
    { word: "sore throat", tr: "boğaz ağrısı", pos: "noun" },
    { word: "temperature", tr: "ateş; vücut ısısı", pos: "noun" },
    { word: "coughing", tr: "öksürmek", pos: "verb" },
    { word: "appointment", tr: "randevu", pos: "noun" },
    { word: "receptionist", tr: "danışma görevlisi", pos: "noun" },
    { word: "sneezing", tr: "hapşırmak", pos: "verb" },
    { word: "symptoms", tr: "belirtiler", pos: "noun" },
    { word: "infection", tr: "enfeksiyon", pos: "noun" },
    { word: "prescription", tr: "reçete", pos: "noun" },
    { word: "after meals", tr: "yemeklerden sonra", pos: "phrase" },
    { word: "sick note", tr: "rapor (hastalık raporu)", pos: "noun" },
    { word: "employer", tr: "işveren", pos: "noun" },
    { word: "pharmacy", tr: "eczane", pos: "noun" },
    { word: "lozenges", tr: "boğaz pastilleri", pos: "noun" },
  ],
  questions: [
    {
      id: "q1",
      question: "What were Zeynep's symptoms?",
      sample: "She had a sore throat, a headache and a high temperature, and she was coughing all night.",
      keywords: ["sore throat", "headache", "temperature", "coughing"],
    },
    {
      id: "q2",
      question: "What did the doctor do during the examination?",
      sample: "The doctor listened to her chest, looked at her throat and took her temperature.",
      keywords: ["chest", "throat", "temperature"],
    },
    {
      id: "q3",
      question: "How should Zeynep take the antibiotics?",
      sample: "She should take one tablet twice a day after meals for seven days and finish the whole box.",
      keywords: ["twice a day", "after meals", "whole box"],
    },
    {
      id: "q4",
      question: "What did the pharmacist do?",
      sample: "The pharmacist gave her the medicine, explained the instructions again and recommended lozenges for the pain.",
      keywords: ["medicine", "instructions", "lozenges"],
    },
  ],
};

export default article;
