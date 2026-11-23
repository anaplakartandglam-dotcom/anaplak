export type ReviewCluster =
  | "bridal"
  | "engagement"
  | "party"
  | "haircut"
  | "hair-treatment"
  | "hair-spa"
  | "keratin"
  | "extensions"
  | "facials"
  | "nails"
  | "threading"
  | "grooming"
  | "kids"
  | "general"

export interface SalonReview {
  author: string
  rating: number
  text: string
  service?: string
  date: string
  clusters: ReviewCluster[]
  staffMentioned?: string[]
}

// Real reviews supplied by the client in docs/Anaplak_Reviews.xlsx, copied from the
// salon's Google Business Profile. Do not edit the wording, names or dates.
// `clusters` controls where a review may appear. `staffMentioned` records names in
// the text; only Kalpana may be named publicly.
export const salonReviews: SalonReview[] = [
  {
    author: "Anisha Kamal",
    rating: 4,
    date: "2026-06-13",
    service: "Bridal / Occasion Makeup",
    clusters: ["bridal", "engagement", "party"],
    text: "I absolutely loved all three looks she created for me! Each look was exactly what I had envisioned and suited every occasion perfectly. She paid attention to every detail and made sure I felt confident and beautiful throughout. Thank you for bringing my ideas to life so flawlessly. Highly recommended!",
  },
  {
    author: "Santhosh Anto",
    rating: 5,
    date: "2025-12-09",
    service: "Haircut, Pedicure & Massage",
    clusters: ["general", "haircut", "nails"],
    text: "One of the best Salon in Maduravoyal Wonderful Experience I had my pedicure done here! Very Friendly People out there. Had a great Care and the Massage Chair was amazing during pedicure session. Highly recommended for Haircut and Styling. Awesome Work Anaplak Keep it up.",
  },
  {
    author: "Sasikumar S",
    rating: 5,
    date: "2026-02-28",
    service: "Haircut & Hairstyling",
    clusters: ["haircut"],
    staffMentioned: ["Lavanya"],
    text: "I had a wonderful experience at the salon. Especially Lavanya was very professional and understood exactly what I wanted. She gave me a neat and stylish haircut. Very happy with the service. Highly recommended!",
  },
  {
    author: "Sunil Kumar",
    rating: 5,
    date: "2026-03-07",
    service: "Haircut & Beard Grooming",
    clusters: ["haircut", "grooming"],
    text: "Did an haircut and beard trim in this salon this is my first time experience such a wonderful staffs and service. Calmly suggest what I actually needed It.",
  },
  {
    author: "Renuka Jayaraman",
    rating: 5,
    date: "2026-03-07",
    service: "Nail Art & Threading",
    clusters: ["nails", "threading"],
    staffMentioned: ["Pavithra"],
    text: "Went to ANAPLAK for an urgent threading appointment and it turned out to be the best decision of the day. Quick service and great results! Also ended up doing an emergency gel polish session. Pavithra did an amazing job she clearly knows what she's doing. Really happy with how it turned out! Will come back soon.",
  },
  {
    author: "Shashikala M",
    rating: 5,
    date: "2026-03-23",
    service: "Haircut & Eyebrows",
    clusters: ["haircut", "threading"],
    staffMentioned: ["Daniel", "Ranjini"],
    text: "I had visited this place yesterday for the first time Anaplak the service was amazing didn't expect it Daniel was the senior hair stylist who did my haircut I did layer cut was very kind and the haircut was just wow... and also I have done my eyebrows from Ranjini thank you so much. over-all sevice was so Good",
  },
  {
    author: "RIYA Nazeer",
    rating: 5,
    date: "2026-04-07",
    service: "Kids Haircut",
    clusters: ["kids", "haircut"],
    text: "Took my kid here for a haircut and had a great experience. The staff were super patient and made my child feel comfortable. No crying, no stress just a smooth and happy haircut! Will definitely visit again.",
  },
  {
    author: "Jai Namu",
    rating: 5,
    date: "2026-05-02",
    service: "Haircut & Hairstyling",
    clusters: ["haircut"],
    staffMentioned: ["Kalpana"],
    text: "I got a haircut and it turned out really great. The overall experience was excellent, and the stylist Kalpana did an amazing job. Definitely worth the money!",
  },
  {
    author: "Aravindhan V",
    rating: 5,
    date: "2026-05-10",
    service: "Haircut & Hairstyling",
    clusters: ["haircut"],
    staffMentioned: ["Kalpana"],
    text: "I visited this salon and had a wonderful experience. Stylist Kalpana did an excellent job with my haircut. She understood exactly what I wanted and delivered it perfectly. Very professional and friendly service. I'm really happy with the result.",
  },
  {
    author: "MANESH D",
    rating: 5,
    date: "2026-05-23",
    service: "Hair Spa & Dandruff Treatment",
    clusters: ["hair-spa", "hair-treatment"],
    text: "Today I visited this salon and had a really great experience. The ambiance was very relaxing and premium, and the service was excellent from start to finish. I also took a dandruff treatment, and I'm fully satisfied with the results and the way they handled everything professionally. The staff were friendly, caring, and made me feel comfortable throughout the session. Highly recommended for anyone looking for quality hair care and a great salon experience.",
  },
  {
    author: "Ruth Njoy",
    rating: 5,
    date: "2026-06-08",
    service: "Keratin Treatment",
    clusters: ["keratin", "hair-treatment"],
    staffMentioned: ["Vignesh", "Ranjini", "Anto", "Nancy", "Kalpana"],
    text: "Vignesh, Ranjini Thanks for the Keratin treatment, saloon very beautiful wow what respects. Parking available, Kalpana & Anto very good talking with me. by Nancy",
  },
  {
    author: "Bhuvanesh",
    rating: 4,
    date: "2026-07-27",
    service: "Hair Treatment & Styling",
    clusters: ["hair-treatment", "facials"],
    text: "Had a really great experience here! I went for hair treatment, face de-tan, and hair styling, and I'm genuinely happy with the results. The staff were very attentive, professional, and took good care throughout the entire service. After a long time, I finally feel really happy seeing my hair look this good! The quality of the service was excellent, and the overall experience was worth it. Definitely a place I'd recommend. 4.5/5",
  },
  {
    author: "Aneef vlogs",
    rating: 5,
    date: "2026-08-17",
    service: "Haircut & Dandruff Treatment",
    clusters: ["haircut", "hair-treatment"],
    text: "I recently visited Anaplak Art and Glam Salon for a haircut and a dandruff treatment, and I am beyond impressed with the results! The haircut is wonderful, and the dandruff treatment has worked wonders for my scalp. What made the experience even better is that they have ample car parking space, which is such a huge convenience. Above all, the staff is exceptionally friendly, professional, and welcoming. If you are looking for top-notch hair care and a great salon experience, I highly recommend checking out Anaplak Art and Glam Salon!",
  },
  {
    author: "Rajkumar R",
    rating: 5,
    date: "2026-09-06",
    service: "Haircut & Hairstyling",
    clusters: ["haircut"],
    staffMentioned: ["Ilavarasan", "Hari"],
    text: "Great experience at Anaplak Art and Glam Salon! Mr. Ilavarasan at reception was very helpful in getting my appointment booked. Hari Styles Mam gave great inputs and shaped my hairstyle perfectly. Very good atmosphere and friendly staff. Highly recommend to others. Will surely visit next time!",
  },
  {
    author: "Ram Kumar",
    rating: 5,
    date: "2026-11-13",
    service: "Hair Spa & Haircut",
    clusters: ["hair-spa", "haircut"],
    staffMentioned: ["Divya", "Kalpana"],
    text: "Done a wonderfull hair spa by Divya and great hairdo done by Kalpana mama. Great ambiance good parking friendly staffs and good maintaining and cleaning",
  },
]
