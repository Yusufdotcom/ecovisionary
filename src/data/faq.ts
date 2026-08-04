export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "what-is-ecovisionary",
    question: "What is EcoVisionary?",
    answer:
      "EcoVisionary is a children-led climate project. We grow trees and plants in a shared garden and greenhouse, sell some to support the work, and invite supporters to sponsor trees for a greener tomorrow.",
  },
  {
    id: "who-can-volunteer",
    question: "Who can volunteer or partner with you?",
    answer:
      "Adults can volunteer on planting days, help with greenhouse work, or partner as an organization. Use the Get Involved form — we do not collect personal information from children through this website.",
  },
  {
    id: "sponsor-a-tree",
    question: "How does sponsoring a tree work?",
    answer:
      "Sponsorship is a one-time contribution that helps us raise and care for trees. When checkout is live, payment happens on WaafiPay’s secure hosted page. We’ll send email reminders if you’d like to sponsor again later — nothing renews automatically.",
  },
  {
    id: "shop",
    question: "Can I buy plants from the garden?",
    answer:
      "Yes. Some plants grown in the garden and greenhouse will be available through our Shop once commerce is live. Purchases also help fund the next season of planting.",
  },
  {
    id: "children-safety",
    question: "How do you protect children’s privacy?",
    answer:
      "Team bios use first names only. We never ask children to submit personal data through site forms, and we don’t publish last names, home addresses, or direct contact details for young team members.",
  },
  {
    id: "response-time",
    question: "How quickly will you reply to a message?",
    answer:
      "We aim to reply to adult inquiries within a few business days. For volunteering or partnerships, the Get Involved form is the best place to start.",
  },
];

export const contactDetails = {
  email: "hello@ecovisionary.so",
  domain: "ecovisionary.so",
  note: "For volunteering and partnerships, please use Get Involved. General questions are welcome at the email below.",
} as const;
