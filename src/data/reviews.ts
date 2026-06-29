export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  platform: "google" | "tripadvisor";
  location?: string;
}

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Sarah Ahmed",
    avatar: "SA",
    rating: 5,
    date: "November 2024",
    text: "Shamail Café is a hidden gem in Sahiwal. The ambiance alone is worth visiting — feels like you've stepped into a boutique café in Lahore or Karachi. The signature latte is divine and the BBQ platter is absolutely top-tier. Will be coming back every week!",
    platform: "google",
    location: "Sahiwal, Pakistan",
  },
  {
    id: "r2",
    name: "Hamza Malik",
    avatar: "HM",
    rating: 5,
    date: "October 2024",
    text: "Best café experience I've had outside Lahore. The Gulab Jamun Cheesecake is a fusion masterpiece — I've never tasted anything like it. Staff is warm, the space is beautiful, and the coffee is genuinely world-class. Shamail has raised the bar for Sahiwal.",
    platform: "google",
    location: "Lahore, Pakistan",
  },
  {
    id: "r3",
    name: "Ayesha Tariq",
    avatar: "AT",
    rating: 5,
    date: "October 2024",
    text: "The Kashmiri Pink Tea is the most beautiful cup of tea I've ever been served. Photographed it for 10 minutes before drinking it. The interior design is stunning and everything tastes as good as it looks. Shamail Café deserves every star.",
    platform: "google",
  },
  {
    id: "r4",
    name: "Bilal Khan",
    avatar: "BK",
    rating: 5,
    date: "September 2024",
    text: "Came for the burgers, stayed for the atmosphere. The Shamail Smash Burger is the best burger I've had in the city — no exaggeration. The fries are incredible. Service was fast and friendly. This place is doing something special.",
    platform: "google",
    location: "Sahiwal, Pakistan",
  },
  {
    id: "r5",
    name: "Mariam Raza",
    avatar: "MR",
    rating: 5,
    date: "September 2024",
    text: "Visited with family for a special occasion and the team made it absolutely perfect. The Mixed Grill Platter for two is generous, beautifully presented, and tasted amazing. The Lotus Oreo Shake to finish was the cherry on top. Thank you Shamail!",
    platform: "tripadvisor",
    location: "Multan, Pakistan",
  },
  {
    id: "r6",
    name: "Usman Siddiqui",
    avatar: "US",
    rating: 5,
    date: "August 2024",
    text: "I work remotely and this café has become my second office. Fast WiFi, excellent coffee, comfortable seating, and zero noise complaints from staff. The Cold Brew gets me through my work sessions. Absolutely love this place.",
    platform: "google",
  },
  {
    id: "r7",
    name: "Fatima Noor",
    avatar: "FN",
    rating: 4,
    date: "August 2024",
    text: "Beautiful café with exceptional food quality. The Molten Lava Cake was perfectly gooey and the plating was restaurant-grade. The coffee is clearly made by people who care about their craft. A must-visit in Sahiwal.",
    platform: "tripadvisor",
    location: "Sahiwal, Pakistan",
  },
  {
    id: "r8",
    name: "Zaid Hassan",
    avatar: "ZH",
    rating: 5,
    date: "July 2024",
    text: "Shamail Café is setting a new standard for café culture in Punjab. The Chicken Tikka is smoky and perfectly spiced — rivals any restaurant in Lahore. The atmosphere is calm, the staff is attentive, and every visit feels special.",
    platform: "google",
    location: "Faisalabad, Pakistan",
  },
];
