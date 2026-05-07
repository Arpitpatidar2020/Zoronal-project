require('dotenv').config();
const mongoose = require('mongoose');
const Company = require('./models/Company');
const Review = require('./models/Review');

const genuineCompanies = [
  {
    name: "Graffersid",
    location: "816, Shekhar Central, Manorama Ganj",
    city: "Indore",
    foundedOn: new Date("2016-01-01"),
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Graffersid&backgroundColor=f43f5e",
  },
  {
    name: "Google India",
    location: "Signature Towers, Sector 15",
    city: "Gurgaon",
    foundedOn: new Date("1998-09-04"),
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Google&backgroundColor=4285F4",
  },
  {
    name: "Microsoft",
    location: "Level 16, DLF Cyber City",
    city: "Gurgaon",
    foundedOn: new Date("1975-04-04"),
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Microsoft&backgroundColor=00a4ef",
  },
  {
    name: "Amazon India",
    location: "Brigade Gateway, 26/1 Dr. Rajkumar Road",
    city: "Bangalore",
    foundedOn: new Date("1994-07-05"),
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Amazon&backgroundColor=ff9900",
  },
  {
    name: "Apple India",
    location: "19th Floor, Concorde Tower C",
    city: "Bangalore",
    foundedOn: new Date("1976-04-01"),
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Apple&backgroundColor=000000",
  },
  {
    name: "Infosys",
    location: "Electronics City, Hosur Road",
    city: "Bangalore",
    foundedOn: new Date("1981-07-02"),
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Infosys&backgroundColor=007cc3",
  },
  {
    name: "Zomato",
    location: "Ground Floor, Tower C, Pioneer Urban Square",
    city: "Gurgaon",
    foundedOn: new Date("2008-07-10"),
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Zomato&backgroundColor=e23744",
  }
];

const sampleReviewsData = [
  { fullName: "Anshu Sharma", subject: "Great Work Culture", text: "The environment here is amazing and very supportive for growth.", rating: 5, img: "https://i.pravatar.cc/150?u=1" },
  { fullName: "Rahul Verma", subject: "Learning Opportunities", text: "Lots of new technologies to work on. Highly recommended!", rating: 4, img: "https://i.pravatar.cc/150?u=2" },
  { fullName: "Priya Singh", subject: "Excellent Management", text: "The leadership team is very approachable and transparent.", rating: 5, img: "https://i.pravatar.cc/150?u=3" }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for seeding...");

    await Company.deleteMany({});
    await Review.deleteMany({});
    console.log("Cleared existing data.");

    for (const companyData of genuineCompanies) {
      const company = new Company(companyData);
      await company.save();

      const reviewsToInsert = sampleReviewsData.map(r => ({
        company: company._id,
        fullName: r.fullName,
        subject: r.subject,
        reviewText: r.text,
        rating: r.rating,
        profileImage: r.img
      }));

      await Review.insertMany(reviewsToInsert);

      // Update company stats correctly
      const totalReviews = reviewsToInsert.length;
      const averageRating = reviewsToInsert.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews;

      company.totalReviews = totalReviews;
      company.averageRating = averageRating.toFixed(1);
      await company.save();
    }

    console.log("Seeding completed successfully!");
    process.exit();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();
