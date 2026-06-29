export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: "f1",
    question: "What are Shamail Café's opening hours?",
    answer: "We are open seven days a week. Monday to Thursday: 10:00 AM to 11:00 PM. Friday and Saturday: 10:00 AM to 12:00 AM (midnight). Sunday: 11:00 AM to 10:00 PM. On special events and public holidays, hours may extend — follow our social media for updates.",
    category: "General",
  },
  {
    id: "f2",
    question: "How do I make a table reservation?",
    answer: "You can reserve a table through our website's Reserve Table page, by calling us at +92 300 123 4567, or by visiting us in person. We recommend booking at least 24 hours in advance for weekend evenings and special event nights, which tend to fill up quickly.",
    category: "Reservations",
  },
  {
    id: "f3",
    question: "Do you offer delivery through FoodPanda?",
    answer: "Yes! Shamail Café is available on FoodPanda for delivery within Sahiwal. You can also order pickup through our website or call us directly. Our kitchen team ensures every delivery order meets the same quality standards as dining in.",
    category: "Ordering",
  },
  {
    id: "f4",
    question: "Is there free WiFi available?",
    answer: "Absolutely. We provide high-speed complimentary WiFi to all our guests. Shamail is designed to be a productive and comfortable space for remote workers and students. The password is available at your table or at the counter.",
    category: "Facilities",
  },
  {
    id: "f5",
    question: "Do you cater to dietary requirements?",
    answer: "We accommodate many dietary needs. All our meat is 100% halal-certified. We offer vegetarian options across our menu. Please inform your server of any allergies or dietary restrictions and our kitchen team will do their best to accommodate you.",
    category: "Food & Menu",
  },
  {
    id: "f6",
    question: "Can I host a private event at Shamail Café?",
    answer: "Yes, we love hosting private gatherings! Whether it's a birthday dinner, corporate lunch, or family celebration, our team can arrange a tailored experience. Contact us at events@shamailcafe.pk or call us to discuss availability, custom menus, and pricing.",
    category: "Events",
  },
  {
    id: "f7",
    question: "What payment methods do you accept?",
    answer: "We accept cash (PKR), all major debit and credit cards, EasyPaisa, JazzCash, and bank transfers. We do not currently accept cryptocurrency. Our POS system is fast and secure.",
    category: "Payments",
  },
  {
    id: "f8",
    question: "Where exactly is Shamail Café located?",
    answer: "We are located in the heart of Sahiwal, Punjab, Pakistan. Our full address is: Plot 14, Main Boulevard, Sahiwal. We are easily accessible and have dedicated parking available for guests. Use the map on our Contact page for exact directions.",
    category: "General",
  },
  {
    id: "f9",
    question: "Do you have outdoor seating?",
    answer: "Yes! Our rooftop terrace offers a stunning open-air dining experience. It is available weather permitting and can be reserved for special occasions. We also have a lovely outdoor patio area on the ground floor.",
    category: "Facilities",
  },
  {
    id: "f10",
    question: "How do I apply for a job at Shamail Café?",
    answer: "We are always looking for passionate people to join our team. Send your CV and a brief introduction to careers@shamailcafe.pk. We value personality, passion for food and hospitality, and a willingness to learn above all else.",
    category: "Careers",
  },
];
