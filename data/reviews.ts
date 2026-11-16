export interface SalonReview {
  author: string
  rating: number
  text: string
  service?: string
  date?: string
}

// These are the reviews already published on the site. They are not invented, but
// the account team must confirm each one on the Google Business Profile and supply
// the review date before this list is treated as Google-verified.
// {{TODO: account team to supply 10-15 Google review texts, first names and dates}}
export const salonReviews: SalonReview[] = [
  {
    author: "Bala Murugan",
    rating: 5,
    service: "Haircut",
    text: "I visited Anaplak Art and Glam Salon for a haircut, and I was styled by Vignesh, their senior stylist. He did an excellent job, understood exactly what I wanted, and the final result was perfect. The staff members were very friendly, polite, and professional. The salon's atmosphere is clean, classy, and gives a very royal vibe.",
  },
  {
    author: "Lokesh R",
    rating: 5,
    service: "Haircut",
    text: "Just got an amazing haircut at Anaplak Art And Glam Salon and I'm loving it! The stylist was super skilled and listened to exactly what I wanted. The vibe was chill, and I felt totally at ease. Left feeling fresh and confident - thanks to the awesome team!",
  },
  {
    author: "Ajay Thenneti",
    rating: 5,
    text: "The salon ambience was outstanding—clean, well-organized, and beautifully designed. The lighting was soft and relaxing, the seating was comfortable, and the entire space felt fresh and welcoming. The moment I walked in, I felt calm and taken care of.",
  },
  {
    author: "Anand V",
    rating: 5,
    text: "Excellent service by staff Vignesh, eye brows raise ambience, warm welcome staffs. Keep rocking CEO in the house Kalpana!",
  },
  {
    author: "Santhi Babu",
    rating: 5,
    service: "Beauty service",
    text: "I received an excellent service from Rajani. Her attention to detail, professionalism, and friendly approach made the experience exceptional. Highly recommended!",
  },
]
