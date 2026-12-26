import type { Dictionary } from "@/lib/i18n/types";

/** Browse Menu page, filters, item cards/gallery and item details. */
export const browse: Dictionary = {
  // Browse menu hero
  "Fresh from the oven": "ওভেন থেকে সদ্য গরম",
  "Browse Our Menu": "স্বাদে ভরপুর আমাদের মেনু",
  "Explore approved pizzas and sides from local pizzerias. Search by name, filter by category or location, and find your next favorite.":
    "স্থানীয় পিজ্জেরিয়ার অনুমোদিত পিজ্জা আর সাইড ডিশগুলো ঘুরে দেখুন। নাম ধরে খুঁজুন, ক্যাটাগরি বা লোকেশন ধরে ফিল্টার করুন — আর খুঁজে নিন আপনার পরের প্রিয় স্বাদ।",

  // Load errors
  "Couldn't load the menu": "মেনু লোড করা যায়নি",
  "We couldn't load the menu right now. Please refresh and try again.":
    "এই মুহূর্তে মেনুটি লোড করা যাচ্ছে না। পেজটি রিফ্রেশ করে আবার চেষ্টা করুন।",
  "We couldn't load the menu right now. Please try again.":
    "এই মুহূর্তে মেনুটি লোড করা যাচ্ছে না। আবার চেষ্টা করুন।",
  "Couldn't load the item": "আইটেমটি লোড করা যায়নি",
  "We couldn't load this item right now. Please refresh and try again.":
    "এই মুহূর্তে আইটেমটি লোড করা যাচ্ছে না। পেজটি রিফ্রেশ করে আবার চেষ্টা করুন।",

  // Item details page
  "Item not found": "খুঁজে পাওয়া গেল না আইটেমটি",
  "This menu item doesn't exist or may have been removed by the vendor.":
    "এই মেনু আইটেমটি আর নেই, অথবা রেস্টুরেন্ট সম্ভবত এটি সরিয়ে ফেলেছে।",
  "Back to Browse Menu": "মেনু পাতায় ফিরে যান",
  Description: "বিবরণ",
  Vendor: "রেস্টুরেন্ট",
  "Local Pizzeria": "স্থানীয় পিজ্জেরিয়া",
  Available: "পাওয়া যাচ্ছে",

  // Menu browser states
  "No matching items": "মিলছে না কোনো আইটেম",
  "No items found": "কোনো আইটেম পাওয়া যায়নি",
  "Nothing matches your search. Try a different name, category or location.":
    "আপনার খোঁজার সাথে মেলে এমন কিছু নেই। অন্য নাম, ক্যাটাগরি বা লোকেশন দিয়ে চেষ্টা করে দেখুন।",
  "Check back soon — new pizzas are added daily.":
    "একটু পরে আবার চোখ বুলান — রোজই নতুন পিজ্জা যোগ হচ্ছে।",
  Showing: "দেখানো হচ্ছে",
  item: "আইটেম",
  items: "আইটেম",
  "Updating results…": "ফলাফল হালনাগাদ হচ্ছে…",
  "Clear filters": "ফিল্টার মুছে ফেলুন",

  // Menu card
  "View Details": "বিস্তারিত দেখুন",

  // Menu filters
  "All Categories": "সব ক্যাটাগরি",
  "All Locations": "সব লোকেশন",
  "Newest first": "নতুন আগে",
  "Price: Low to High": "দাম: কম থেকে বেশি",
  "Price: High to Low": "দাম: বেশি থেকে কম",
  "Search pizza by name…": "নাম লিখে পিজ্জা খুঁজুন…",
  "Search menu by name": "নাম দিয়ে মেনু খুঁজুন",
  "Filter by category": "ক্যাটাগরি ধরে ফিল্টার করুন",
  "Filter by location": "লোকেশন ধরে ফিল্টার করুন",
  "Sort menu items": "মেনু আইটেম সাজান",
  "Sort by": "সাজানোর ধরন",

  // Item gallery
  "No image available": "ছবি নেই",
  "View image {n}": "{n} নম্বর ছবিটি দেখুন",

  // Add to bag
  "Add to Bag": "ব্যাগে যোগ করুন",
  "Decrease quantity": "পরিমাণ কমান",
  "Increase quantity": "পরিমাণ বাড়ান",
  "{role} isn't able to save items": "{role} ব্যাগে আইটেম রাখতে পারেন না",
  "{quantity} × {item} added to your bag":
    "আপনার ব্যাগে {quantity} × {item} যোগ হয়েছে",
};
