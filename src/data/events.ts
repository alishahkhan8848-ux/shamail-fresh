export interface Event {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  date: string;
  time: string;
  category: "live-music" | "deals" | "special-nights";
  image: string;
  price?: string;
  featured?: boolean;
  tags: string[];
}

export const events: Event[] = [
  {
    id: "e1",
    title: "Jazz & Espresso Night",
    subtitle: "An Evening of Live Music",
    description: "Every Friday, Shamail transforms into Sahiwal's most intimate jazz venue. Sip on perfectly crafted espresso cocktails while our resident jazz trio plays. Reserve your table for an evening that transcends the ordinary café experience.",
    date: "Every Friday",
    time: "8:00 PM — 11:00 PM",
    category: "live-music",
    image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=800&q=80",
    featured: true,
    tags: ["Live Jazz", "Espresso Cocktails", "Premium Experience"],
  },
  {
    id: "e2",
    title: "Acoustic Sunday Sessions",
    subtitle: "Unplugged & Intimate",
    description: "Sunday afternoons at Shamail slow down beautifully. Local acoustic artists perform while you enjoy brunch, exceptional coffee, and the golden afternoon light. The perfect antidote to the week ahead.",
    date: "Every Sunday",
    time: "3:00 PM — 6:00 PM",
    category: "live-music",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80",
    tags: ["Acoustic", "Brunch", "Sunday Vibes"],
  },
  {
    id: "e3",
    title: "Happy Hours",
    subtitle: "50% Off All Beverages",
    description: "Monday through Wednesday, 3PM to 6PM. Every coffee, tea, and shake is half price. Because good coffee should be accessible, and we believe in making your weekdays brighter.",
    date: "Mon — Wed",
    time: "3:00 PM — 6:00 PM",
    category: "deals",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80",
    price: "50% Off",
    featured: true,
    tags: ["Happy Hour", "Coffee Deals", "Weekday Special"],
  },
  {
    id: "e4",
    title: "Student Thursday",
    subtitle: "Show Your Student Card",
    description: "Every Thursday, students receive 25% off their entire order. Fuel your studies, late-night assignments, and exam preparations with Sahiwal's finest coffee. Just show your student card at checkout.",
    date: "Every Thursday",
    time: "All Day",
    category: "deals",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    price: "25% Student Discount",
    tags: ["Students", "Discount", "Study Café"],
  },
  {
    id: "e5",
    title: "Starlight Dinner",
    subtitle: "Dine Under the Stars",
    description: "Our rooftop terrace becomes magical on Saturday nights. A curated dinner menu, ambient lighting, live tabla music, and the Sahiwal night sky. Limited to 20 guests per evening. Book in advance.",
    date: "Every Saturday",
    time: "7:00 PM — 10:30 PM",
    category: "special-nights",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    price: "PKR 2,500/person",
    featured: true,
    tags: ["Rooftop", "Dinner", "Premium Night"],
  },
  {
    id: "e6",
    title: "Eid Special Nights",
    subtitle: "Celebrate in Style",
    description: "During Eid celebrations, Shamail goes all out. Traditional desserts, live qawwali, special family platters, and a festive atmosphere that honors our culture while delivering a luxury experience.",
    date: "Eid Days",
    time: "6:00 PM — Midnight",
    category: "special-nights",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    tags: ["Eid", "Family", "Cultural Night"],
  },
];
