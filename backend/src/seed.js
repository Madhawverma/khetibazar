require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Post = require('./models/Post');
const Category = require('./models/Category');
const { CATEGORIES_DATA } = require('./data/categoriesData');

const SEED_POSTS = [
  {
    author: 'Mahesh Nagar',
    location: 'सीहोर, मध्य प्रदेश',
    time: '1h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'शरबती गेहूं (ग्रेड A) — ₹2,450 / क्विंटल। सीधे खेत से ताज़ा और साफ़ माल उपलब्ध।',
    image: '/assets/grains.jpg',
    likes: 124,
    comments: 18,
    trending: true,
  },
  {
    author: 'Harpreet Singh',
    location: 'लुधियाना, पंजाब',
    time: '2h ago',
    role: 'किराए के लिए / For Rent',
    text: 'महिंद्रा 575 DI ट्रैक्टर (45 HP) — ₹800 / घंटा। अनुभवी ड्राइवर के साथ समय पर उपलब्ध।',
    image: '/machinery/01_tractor.jpg',
    likes: 98,
    comments: 21,
    trending: true,
  },
  {
    author: 'Suresh Deshmukh',
    location: 'नासिक, महाराष्ट्र',
    time: '3h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'ताज़े टमाटर और प्याज़ (थोक) — ₹1,800 / क्विंटल। मंडी से सीधा सौदा।',
    image: '',
    likes: 76,
    comments: 12,
    trending: true,
  },
  {
    author: 'Rajesh Yadav',
    location: 'करनाल, हरियाणा',
    time: '4h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'शुद्ध A2 गाय का दूध व घी — ₹65 / लीटर। रोज़ाना ताज़ी डिलीवरी।',
    image: '/assets/dairy.jpg',
    likes: 64,
    comments: 9,
    trending: false,
  },
  {
    author: 'Vikram Jat',
    location: 'हिसार, हरियाणा',
    time: '5h ago',
    role: 'किराए के लिए / For Rent',
    text: 'कंबाइन हार्वेस्टर (मल्टी-क्रॉप) — ₹2,200 / एकड़। बुकिंग के लिए संपर्क करें।',
    image: '/machinery/03_combine_harvester.jpg',
    likes: 112,
    comments: 16,
    trending: true,
  },
  {
    author: 'Dinesh Patidar',
    location: 'इंदौर, मध्य प्रदेश',
    time: '6h ago',
    role: 'बिक्री के लिए / For Sale',
    text: 'जैविक कम्पोस्ट पैक (50kg) — ₹620 / बोरी। मिट्टी की उपजाऊ शक्ति बढ़ाए।',
    image: '/assets/fertilizer.jpg',
    likes: 53,
    comments: 7,
    trending: false,
  },
];

async function runSeed() {
  await connectDB();

  await User.findOneAndUpdate(
    { phone: '8770152422' },
    {
      name: 'Madhaw Verma',
      phone: '8770152422',
      initials: 'MV',
      role: 'सत्यापित किसान',
      location: 'इंदौर, मध्य प्रदेश',
      walletPoints: 50,
      verified: true,
    },
    { upsert: true, new: true }
  );

  for (const cat of CATEGORIES_DATA) {
    await Category.findOneAndUpdate({ id: cat.id }, cat, { upsert: true });
  }

  const existingPosts = await Post.countDocuments();
  if (existingPosts === 0) {
    await Post.insertMany(SEED_POSTS);
  }

  console.log(`Seed complete: 1 user, ${CATEGORIES_DATA.length} categories, ${await Post.countDocuments()} posts saved in MongoDB.`);
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
