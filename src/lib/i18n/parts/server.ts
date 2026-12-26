import type { Dictionary } from "@/lib/i18n/types";

/**
 * Messages returned by the Express API (and the upload route). Client code
 * passes `error.message` through `t()` so server-side feedback also switches
 * to Bangla.
 */
export const server: Dictionary = {
  "Unsupported image type. Use JPG, PNG, or WEBP.":
    "এই ধরনের ছবি সমর্থন করে না। JPG, PNG বা WEBP ব্যবহার করুন।",
  "Image is required": "ছবি আবশ্যক",
  "Image upload failed": "ছবি আপলোড করা যায়নি",
  "Invalid category": "ক্যাটাগরি সঠিক নয়",
  "At least one item image is required": "অন্তত একটি আইটেম ছবি আবশ্যক",
  "Item name, description and location are required":
    "আইটেমের নাম, বিবরণ ও লোকেশন আবশ্যক",
  "Price must be a positive number": "দাম অবশ্যই একটি ধনাত্মক সংখ্যা হতে হবে",
  "Admin accounts cannot be blocked": "অ্যাডমিন অ্যাকাউন্ট ব্লক করা যায় না",
  "Comment is required": "মন্তব্য লিখুন",
  "Delivery address is required": "ডেলিভারির ঠিকানা দেওয়া আবশ্যক",
  "Delivery date cannot be in the past":
    "ডেলিভারির তারিখ অতীতে হতে পারে না",
  Forbidden: "অনুমতি নেই",
  "Invalid delivery date": "ডেলিভারির তারিখ সঠিক নয়",
  "Invalid item ID": "আইটেম আইডি সঠিক নয়",
  "Invalid order ID": "অর্ডার আইডি সঠিক নয়",
  "Invalid plan": "প্ল্যান সঠিক নয়",
  "Invalid status": "স্ট্যাটাস সঠিক নয়",
  "Invalid user ID": "ইউজার আইডি সঠিক নয়",
  "Item submitted for admin review":
    "আইটেমটি অ্যাডমিনের রিভিউয়ের জন্য জমা হয়েছে",
  "Item updated and sent for review":
    "আইটেম আপডেট হয়ে রিভিউয়ের জন্য পাঠানো হয়েছে",
  "Menu item approved": "মেনু আইটেম অনুমোদিত হয়েছে",
  "Menu item deleted": "মেনু আইটেম মুছে ফেলা হয়েছে",
  "Menu item made inactive": "মেনু আইটেম নিষ্ক্রিয় করা হয়েছে",
  "Menu item not found": "মেনু আইটেম পাওয়া যায়নি",
  "Menu item rejected": "মেনু আইটেম প্রত্যাখ্যান করা হয়েছে",
  "Name must be at least 2 characters": "নাম অন্তত ২ অক্ষরের হতে হবে",
  "Nothing to update": "আপডেট করার মতো কিছু নেই",
  "Only approved items can be activated or deactivated":
    "শুধু অনুমোদিত আইটেম চালু বা বন্ধ করা যায়",
  "Only approved items can be made inactive":
    "শুধু অনুমোদিত আইটেম নিষ্ক্রিয় করা যায়",
  "Only pending orders can be deleted": "শুধু অপেক্ষমাণ অর্ডার মুছে ফেলা যায়",
  "Order deleted": "অর্ডার মুছে ফেলা হয়েছে",
  "Order delivered": "অর্ডার ডেলিভারি সম্পন্ন হয়েছে",
  "Order not found": "অর্ডার পাওয়া যায়নি",
  "Order placed successfully": "অর্ডার সফলভাবে দেওয়া হয়েছে",
  "Order shipped": "অর্ডার রওনা দিয়েছে",
  "Profile updated": "প্রোফাইল আপডেট হয়েছে",
  "Rating must be a whole number between 1 and 5":
    "রেটিং ১ থেকে ৫-এর মধ্যে একটি পূর্ণসংখ্যা হতে হবে",
  "Review submitted successfully": "রিভিউ সফলভাবে জমা হয়েছে",
  "Route not found": "রুট পাওয়া যায়নি",
  "Server configuration error": "সার্ভার কনফিগারেশনে সমস্যা",
  "Something went wrong": "কিছু একটা ভুল হয়েছে",
  "The assistant couldn't answer that. Please try rephrasing.":
    "অ্যাসিস্ট্যান্ট এটির উত্তর দিতে পারল না। একটু অন্যভাবে লিখে চেষ্টা করুন।",
  "This item is not available": "এই আইটেমটি এখন পাওয়া যাচ্ছে না",
  "This item's vendor is not available":
    "এই আইটেমের রেস্টুরেন্টটি এখন পাওয়া যাচ্ছে না",
  "Too many messages — please wait a moment and try again.":
    "অনেক বেশি বার্তা পাঠানো হয়েছে — একটু অপেক্ষা করে আবার চেষ্টা করুন।",
  "User not found": "ইউজার পাওয়া যায়নি",
  "You already have an active order for this item on this date":
    "এই তারিখে এই আইটেমের জন্য আপনার একটি সক্রিয় অর্ডার আগেই আছে",
  "You already have an active Premium plan":
    "আপনার আগেই একটি সক্রিয় প্রিমিয়াম প্ল্যান আছে",
  "You can only change your own items":
    "আপনি শুধু নিজের আইটেমগুলোই বদলাতে পারবেন",
  "You can only delete your own items":
    "আপনি শুধু নিজের আইটেমগুলোই মুছে ফেলতে পারবেন",
  "You can only delete your own orders":
    "আপনি শুধু নিজের অর্ডারগুলোই মুছে ফেলতে পারবেন",
  "You can only edit your own items":
    "আপনি শুধু নিজের আইটেমগুলোই এডিট করতে পারবেন",
  "You can only manage your own orders":
    "আপনি শুধু নিজের অর্ডারগুলোই সামলাতে পারবেন",
  "You can only review your own orders":
    "আপনি শুধু নিজের অর্ডারগুলোই রিভিউ করতে পারবেন",
  "You can only update your own orders":
    "আপনি শুধু নিজের অর্ডারগুলোই আপডেট করতে পারবেন",
  "You can only view your own order review":
    "আপনি শুধু নিজের অর্ডারের রিভিউটিই দেখতে পারবেন",
  "You can review an order only after it is delivered":
    "অর্ডার ডেলিভারি সম্পন্ন হলেই আপনি রিভিউ দিতে পারবেন",
  "You cannot block or unblock yourself":
    "আপনি নিজেকে ব্লক বা আনব্লক করতে পারবেন না",
  "You cannot order your own item": "নিজের আইটেম অর্ডার করা যায় না",
  "You have already reviewed this order":
    "আপনি ইতিমধ্যেই এই অর্ডারটির রিভিউ দিয়েছেন",
  "Item activated": "আইটেম চালু করা হয়েছে",
  "Item deactivated": "আইটেম বন্ধ করা হয়েছে",
  "User blocked": "ইউজার ব্লক করা হয়েছে",
  "User unblocked": "ইউজার আনব্লক করা হয়েছে",
  "Free plan allows 3 active items. Upgrade to Premium to activate more.":
    "ফ্রি প্ল্যানে সর্বোচ্চ ৩টি আইটেম চালু রাখা যায়। আরও চালু করতে প্রিমিয়ামে আপগ্রেড করুন।",
  "This vendor has reached the free plan limit of 3 active items":
    "এই রেস্টুরেন্টটি ফ্রি প্ল্যানের ৩টি সক্রিয় আইটেমের সীমায় পৌঁছে গেছে",
  "The assistant is unavailable right now. Please try again later.":
    "অ্যাসিস্ট্যান্টটি এই মুহূর্তে পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।",
  "Please send a valid question (1-10 messages, up to 1000 characters each).":
    "অনুগ্রহ করে একটি সঠিক প্রশ্ন পাঠান (১–১০টি বার্তা, প্রতিটি সর্বোচ্চ ১০০০ অক্ষর)।",
  "Unknown vendor": "অজানা রেস্টুরেন্ট",
  "Invalid email or password": "ইমেইল বা পাসওয়ার্ড সঠিক নয়",
  "User already exists": "এই ইমেইল দিয়ে আগেই একটি অ্যাকাউন্ট আছে",
  "User already exists. You may need to verify your email.":
    "এই ইমেইল দিয়ে আগেই একটি অ্যাকাউন্ট আছে। হয়তো ইমেইলটি যাচাই করতে হবে।",
  "Failed to create account": "অ্যাকাউন্ট তৈরি করা যায়নি",
  "Invalid password": "পাসওয়ার্ড সঠিক নয়",
  "Password too short": "পাসওয়ার্ডটি খুব ছোট",
  "Email is not verified": "ইমেইলটি যাচাই করা হয়নি",
  "Too many requests. Please try again later.":
    "অনেক বেশি অনুরোধ এসেছে। একটু পরে আবার চেষ্টা করুন।",
  "The live menu is temporarily unavailable.":
    "লাইভ মেনুটি এই মুহূর্তে পাওয়া যাচ্ছে না।",
};
