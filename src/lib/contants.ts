import type { Category, Product, Review } from './type';

export const CATEGORIES: Category[] = ['সব', 'নারী', 'শিশু', 'নতুন সংগ্রহ'];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'নুসরাত জাহান',
    rating: 5,
    comment: 'বসুধার মসলিন শাড়িটি এক কথায় অপূর্ব। এর বুনন আমাকে মুগ্ধ করেছে।',
    location: 'ঢাকা',
  },
  {
    id: 'r2',
    name: 'আহমেদ রাজা',
    rating: 5,
    comment: 'বাচ্চাদের পোশাকগুলো খুব আরামদায়ক। ডিজাইনে আধুনিকতার ছোঁয়া আছে।',
    location: 'সিলেট',
  },
  {
    id: 'r3',
    name: 'সাদিয়া ইসলাম',
    rating: 5,
    comment: 'স্টাইলিং এসিস্ট্যান্টের পরামর্শ নিয়ে ড্রেসটি পছন্দ করেছি। দারুণ!',
    location: 'চট্টগ্রাম',
  },
  {
    id: 'r4',
    name: 'তানভীর হাসান',
    rating: 4,
    comment: 'কাবলি সেটটির কাপড় খুব প্রিমিয়াম। ডেলিভারি সার্ভিসও খুব দ্রুত।',
    location: 'রাজশাহী',
  },
  {
    id: 'r5',
    name: 'ফারহানা হক',
    rating: 5,
    comment: 'বসুধা মানেই আভিজাত্য। প্রতিটি পোশাকে শৈল্পিক ছোঁয়া পাওয়া যায়।',
    location: 'কুমিল্লা',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'l1',
    name: 'মসলিন এমব্রয়ডারি শাড়ি',
    category: 'নারী',
    price: 8500,
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
    description: 'হাতে বোনা মসলিন শাড়ি, সূক্ষ্ম কারুকাজ ও আধুনিক নকশা।',
  },
  {
    id: 'l2',
    name: 'জর্জেট ইভনিং গাউন',
    category: 'নারী',
    price: 5400,
    image:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=800',
    description: 'সান্ধ্যকালীন অনুষ্ঠানের জন্য রাজকীয় জর্জেট গাউন।',
  },
  {
    id: 'l3',
    name: 'পিওর সিল্ক সালোয়ার সেট',
    category: 'নারী',
    price: 4200,
    image:
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&q=80&w=800',
    description: 'কোমল সিল্ক কাপড়ে তৈরি আধুনিক ডিজাইনের থ্রি-পিস সেট।',
  },
  {
    id: 'l4',
    name: 'বেনারসি গর্জিয়াস শাড়ি',
    category: 'নারী',
    price: 12500,
    image:
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&q=80&w=800',
    description: 'উৎসবের আমেজে আভিজাত্য ছড়াতে প্রিমিয়াম বেনারসি শাড়ি।',
  },
  {
    id: 'l5',
    name: 'ডিজাইনার সিল্ক কাফতান',
    category: 'নারী',
    price: 6800,
    image:
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800',
    description:
      'আধুনিক ও আরামদায়ক সিল্ক কাফতান যা প্রতিটি পদক্ষেপে দেবে রাজকীয় অনুভূতি।',
  },
  {
    id: 'l6',
    name: 'লেস এমব্রয়ডারি কুর্তি',
    category: 'নারী',
    price: 3200,
    image:
      'https://images.unsplash.com/photo-1581044777550-4cfa60707c33?auto=format&fit=crop&q=80&w=800',
    description: 'হালকা কাজের প্রিমিয়াম কুর্তি সেট।',
  },
  {
    id: 'l7',
    name: 'সিল্ক হ্যান্ডপেইন্ট ওড়না সেট',
    category: 'নারী',
    price: 4500,
    image:
      'https://images.unsplash.com/photo-1610030469668-935102528d6d?auto=format&fit=crop&q=80&w=800',
    description: 'হাতে আঁকা নকশায় প্রিমিয়াম সিল্ক ওড়না ও সালোয়ার সেট।',
  },
  {
    id: 'l8',
    name: 'মডার্ন লিনেন টপ',
    category: 'নারী',
    price: 2800,
    image:
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&q=80&w=800',
    description: 'আরামদায়ক লিনেন কাপড়ে তৈরি আধুনিক পশ্চিমা ঘরানার টপ।',
  },
  {
    id: 'l9',
    name: 'ঐতিহ্যবাহী জামদানি শাড়ি',
    category: 'নারী',
    price: 15500,
    image:
      'https://images.unsplash.com/photo-1610030469614-23214777c089?auto=format&fit=crop&q=80&w=800',
    description: 'ঢাকার ঐতিহ্যবাহী সূক্ষ্ম কাজের হাতে বোনা জামদানি।',
  },
  {
    id: 'k1',
    name: 'কিডস ফ্লোরাল ফ্রক',
    category: 'শিশু',
    price: 1850,
    image:
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&q=80&w=800',
    description: 'শিশুদের জন্য কোমল সুতি কাপড়ে তৈরি রঙিন ও আরামদায়ক ফ্রক।',
  },
  {
    id: 'k2',
    name: 'কিডস কটন টি-শার্ট',
    category: 'শিশু',
    price: 750,
    image:
      'https://images.unsplash.com/photo-1519234131113-8b4d127c2927?auto=format&fit=crop&q=80&w=800',
    description: 'আরামদায়ক সুতি টি-শার্ট, যা শিশুদের খেলার জন্য উপযুক্ত।',
  },
  {
    id: 'k3',
    name: 'কিডস এথনিক শেরওয়ানি',
    category: 'শিশু',
    price: 3500,
    image:
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&q=80&w=800',
    description: 'ছোটদের রাজকীয় সাজের জন্য এমব্রয়ডারি শেরওয়ানি।',
  },
  {
    id: 'k4',
    name: 'বেবি ডেনিম জাম্পসুট',
    category: 'শিশু',
    price: 2200,
    image:
      'https://images.unsplash.com/photo-1519457431-7551af2d81f1?auto=format&fit=crop&q=80&w=800',
    description: 'স্টাইলিশ ডেনিম ফ্যাব্রিক দিয়ে তৈরি আরামদায়ক জাম্পসুট।',
  },
  {
    id: 'k5',
    name: 'উৎসবের লাল পাঞ্জাবি',
    category: 'শিশু',
    price: 1550,
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800',
    description: 'ছোটদের আনন্দঘন মুহূর্তের জন্য বিশেষ পাঞ্জাবি।',
  },
  {
    id: 'k6',
    name: 'পরী ড্রেস সেট',
    category: 'শিশু',
    price: 2800,
    image:
      'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&q=80&w=800',
    description: 'জমকালো নেট ও সিল্কের সমন্বয়ে তৈরি পার্টি ড্রেস।',
  },
  {
    id: 'k7',
    name: 'বেবি সফট লিনেন সেট',
    category: 'শিশু',
    price: 1950,
    image:
      'https://images.unsplash.com/photo-1522771935876-2497116a7a9e?auto=format&fit=crop&q=80&w=800',
    description: 'অতিরিক্ত কোমল লিনেন কাপড় দিয়ে তৈরি সেট।',
  },
  {
    id: 'k8',
    name: 'কিডস প্রিন্টেড পাঞ্জাবি',
    category: 'শিশু',
    price: 1250,
    image:
      'https://images.unsplash.com/photo-1596461404482-ce146240212f?auto=format&fit=crop&q=80&w=800',
    description: 'প্রাণবন্ত রঙে প্রিন্ট করা আরামদায়ক পাঞ্জাবি।',
  },
  {
    id: 'k9',
    name: 'সফট কটন বেবি ফ্রক',
    category: 'শিশু',
    price: 1400,
    image:
      'https://images.unsplash.com/photo-1544123232-2114704041b3?auto=format&fit=crop&q=80&w=800',
    description: 'প্রতিদিনের ব্যবহারের জন্য হালকা সুতি ফ্রক।',
  },
  {
    id: 'n1',
    name: 'সিল্ক বসন্ত পাঞ্জাবি',
    category: 'নতুন সংগ্রহ',
    price: 3200,
    image:
      'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&q=80&w=800',
    description: 'উচ্চমানের সিল্ক কাপড়ে তৈরি আরামদায়ক ক্যাজুয়াল পাঞ্জাবি।',
  },
  {
    id: 'n2',
    name: 'সুতি এমব্রয়ডারি পাঞ্জাবি',
    category: 'নতুন সংগ্রহ',
    price: 2450,
    image:
      'https://images.unsplash.com/photo-1624373687551-5771216bc33a?auto=format&fit=crop&q=80&w=800',
    description: 'প্রতিদিনের ব্যবহারের জন্য হালকা ও স্টাইলিশ সুতি পাঞ্জাবি।',
  },
  {
    id: 'n3',
    name: 'ডিজাইনার কাবলি সেট',
    category: 'নতুন সংগ্রহ',
    price: 4800,
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    description: 'আধুনিক কারুকাজে তৈরি প্রিমিয়াম কোয়ালিটি কাবলি ড্রেস।',
  },
  {
    id: 'n4',
    name: 'সিল্ক কোটি ও পাঞ্জাবি',
    category: 'নতুন সংগ্রহ',
    price: 5900,
    image:
      'https://images.unsplash.com/photo-1614633382305-671e70e28151?auto=format&fit=crop&q=80&w=800',
    description: 'বিয়ের অনুষ্ঠানের জন্য গর্জিয়াস কোটি ও পাঞ্জাবি সেট।',
  },
  {
    id: 'n5',
    name: 'প্রিমিয়াম লিনেন পাঞ্জাবি',
    category: 'নতুন সংগ্রহ',
    price: 3800,
    image:
      'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&q=80&w=800',
    description: 'উন্নত মানের লিনেন কাপড়ে আভিজাত্যের আধুনিক রূপ।',
  },
  {
    id: 'n6',
    name: 'সিল্ক মডার্ন কোটি সেট',
    category: 'নতুন সংগ্রহ',
    price: 6500,
    image:
      'https://images.unsplash.com/photo-1614633382500-11be55f05322?auto=format&fit=crop&q=80&w=800',
    description: 'উৎসবের জন্য বিশেষ ডিজাইনার সিল্ক কোটি।',
  },
  {
    id: 'n7',
    name: 'ক্যাজুয়াল কটন কাবলি',
    category: 'নতুন সংগ্রহ',
    price: 4200,
    image:
      'https://images.unsplash.com/photo-1595950653556-3c06e232b724?auto=format&fit=crop&q=80&w=800',
    description: 'হালকা ও আধুনিক নকশায় তৈরি কটন কাবলি।',
  },
];
