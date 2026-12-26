import type { Dictionary } from "@/lib/i18n/types";

/** Navbar, footer, cart, shared status/role labels and config strings. */
export const core: Dictionary = {
  // Navbar
  Home: "হোম",
  "Browse Menu": "মেনু দেখুন",
  "Sign In": "সাইন ইন",
  "Join Free": "ফ্রিতে যোগ দিন",
  Dashboard: "ড্যাশবোর্ড",
  Profile: "প্রোফাইল",
  "Profile Settings": "প্রোফাইল সেটিংস",
  Logout: "লগ আউট",
  "Logged out successfully": "আপনি লগ আউট হয়েছেন",
  "Failed to log out": "লগ আউট করা যায়নি",
  "Open profile menu": "প্রোফাইল মেনু খুলুন",
  "PizzaHub logo": "PizzaHub লোগো",
  "Main navigation": "মূল নেভিগেশন",
  "Mobile navigation": "মোবাইল নেভিগেশন",
  "Close menu": "মেনু বন্ধ করুন",
  "Open menu": "মেনু খুলুন",

  // Theme toggle
  "Switch to {theme} mode": "{theme} মোডে যান",
  "Toggle color theme": "থিম বদলান",
  dark: "ডার্ক",
  light: "লাইট",

  // Global error page
  "The page could not be loaded. Please try again.":
    "পেজটি লোড করা যায়নি। একটু পরে আবার চেষ্টা করুন।",
  "Error ID: {id}": "ত্রুটির আইডি: {id}",
  "Try again": "আবার চেষ্টা করুন",

  // Roles
  admin: "অ্যাডমিন",
  Admin: "অ্যাডমিন",
  vendor: "রেস্টুরেন্ট",
  Vendor: "রেস্টুরেন্ট",
  customer: "গ্রাহক",
  Customer: "গ্রাহক",

  // Dashboard sidebar links
  Overview: "সারসংক্ষেপ",
  "My Menu Items": "আমার মেনু আইটেম",
  "Add Menu Item": "নতুন মেনু আইটেম যোগ করুন",
  "Customer Orders": "গ্রাহকদের অর্ডার",
  Subscription: "সাবস্ক্রিপশন",
  "My Orders": "আমার অর্ডারগুলো",
  "Manage Users": "ইউজারদের দেখাশোনা",
  "Manage Menu Items": "মেনু আইটেমের দেখাশোনা",
  Transactions: "লেনদেন",

  // Cart drawer
  "Open shopping bag": "শপিং ব্যাগ খুলুন",
  "Open shopping bag ({count} items)": "{count}টি আইটেমসহ শপিং ব্যাগ খুলুন",
  "Your bag": "আপনার ব্যাগ",
  "{count} item": "{count}টি আইটেম",
  "{count} items": "{count}টি আইটেম",
  "Items are ordered from their own page — each order needs a delivery date.":
    "প্রতিটি খাবার আলাদা পেজ থেকে অর্ডার হয় — প্রতি অর্ডারের জন্য ডেলিভারির তারিখ দিতে হয়।",
  "Your bag is empty": "আপনার ব্যাগ এখনও খালি",
  "Add a pizza from the menu and it will show up here.":
    "মেনু থেকে পিজ্জা যোগ করলেই এখানে দেখা যাবে।",
  "Remove {item} from bag": "ব্যাগ থেকে {item} সরান",
  "Decrease quantity of {item}": "{item}-এর পরিমাণ কমান",
  "Increase quantity of {item}": "{item}-এর পরিমাণ বাড়ান",
  "Order this item": "এটি অর্ডার করুন",
  Subtotal: "সাবটোটাল",
  "Clear bag": "ব্যাগ খালি করুন",
  "Continue shopping": "আরও দেখুন",

  // Footer
  Explore: "ঘুরে দেখুন",
  Categories: "ক্যাটাগরি",
  Contact: "যোগাযোগ",
  "Footer navigation": "ফুটার নেভিগেশন",
  "Menu categories": "মেনু ক্যাটাগরি",
  "PizzaHub on X": "X-এ PizzaHub",
  "PizzaHub on Facebook": "ফেসবুকে PizzaHub",
  "PizzaHub on Instagram": "ইনস্টাগ্রামে PizzaHub",
  "PizzaHub on YouTube": "ইউটিউবে PizzaHub",
  "support@pizzahub.com": "support@pizzahub.com",
  "+880 1700-000000": "+৮৮০ ১৭০০-০০০০০০",
  "12 Mirpur Road, Dhaka 1216": "১২ মিরপুর রোড, ঢাকা ১২১৬",
  "Sat – Thu · 11:00 AM – 11:00 PM":
    "শনি – বৃহস্পতি · সকাল ১১টা – রাত ১১টা",
  "PizzaHub connects you with trusted local pizzerias — browse approved menus, place an order in seconds and follow it all the way to your door.":
    "PizzaHub আপনাকে যুক্ত করে বিশ্বস্ত স্থানীয় পিজ্জেরিয়ার সঙ্গে — অনুমোদিত মেনু ঘুরে দেখুন, কয়েক সেকেন্ডেই অর্ডার করুন আর আপনার দরজা পর্যন্ত পুরো যাত্রাটাই অনুসরণ করুন।",
  "© {year} PizzaHub. All rights reserved.":
    "© {year} PizzaHub। সর্বস্বত্ব সংরক্ষিত।",
  "Made with": "ভালোবাসা দিয়ে তৈরি",
  "for pizza lovers everywhere.": "সারা বিশ্বের পিজ্জা প্রেমীদের জন্য।",

  // Menu categories
  "Classic Pizzas": "ক্লাসিক পিজ্জা",
  "Vegetarian Pizzas": "নিরামিষ পিজ্জা",
  "Meat Lovers": "মাংসপ্রেমীদের পিজ্জা",
  "Specialty / Gourmet Pizzas": "স্পেশালিটি / প্রিমিয়াম পিজ্জা",
  "Sides & Appetizers": "সাইড ডিশ ও অ্যাপেটাইজার",
  "Beverages & Desserts": "পানীয় ও ডেজার্ট",
  Uncategorized: "ক্যাটাগরিবিহীন",

  // Menu item statuses
  Pending: "অপেক্ষমাণ",
  Approved: "অনুমোদিত",
  Rejected: "প্রত্যাখ্যাত",
  Inactive: "নিষ্ক্রিয়",

  // Order statuses
  Accepted: "গৃহীত",
  Shipped: "রওনা দিয়েছে",
  Delivered: "পৌঁছে গেছে",
  Cancelled: "বাতিল",

  // User statuses
  Active: "সক্রিয়",
  Blocked: "ব্লক করা",

  // Dashboard chrome & order actions
  "Back to dashboard": "ড্যাশবোর্ডে ফিরে যান",
  "Order accepted": "অর্ডার গৃহীত হয়েছে",
  "Order rejected": "অর্ডারটি প্রত্যাখ্যান করা হয়েছে",
  "Something went wrong": "কিছু একটা ভুল হয়েছে",
  "Rejecting...": "প্রত্যাখ্যান করা হচ্ছে...",
  Reject: "প্রত্যাখ্যান করুন",
  "Accepting...": "গ্রহণ করা হচ্ছে...",
  Accept: "গ্রহণ করুন",
};
