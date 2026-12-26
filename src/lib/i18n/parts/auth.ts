import type { Dictionary } from "@/lib/i18n/types";

/** Auth pages, login/register forms, error/404 pages and payment result pages. */
export const auth: Dictionary = {
  // Auth layout — brand panel
  "Order fresh from local pizzerias": "স্থানীয় পিজ্জেরিয়ার টাটকা স্বাদ অর্ডার করুন",
  "Track every order in real time": "রিয়েল টাইমে প্রতিটি অর্ডার অনুসরণ করুন",
  "Grow your restaurant with a vendor dashboard":
    "রেস্টুরেন্ট ড্যাশবোর্ড দিয়ে আপনার পিজ্জেরিয়াকে এগিয়ে নিন",
  "Hot, fresh & delivered to your door.": "গরম-টাটকা পিজ্জা, সোজা আপনার দোরগোড়ায়।",
  "Join PizzaHub to explore menus from local restaurants, place orders in seconds, or run your own pizzeria online.":
    "স্থানীয় রেস্টুরেন্টের মেনু ঘুরে দেখতে, কয়েক সেকেন্ডে অর্ডার দিতে কিংবা নিজের পিজ্জেরিয়া অনলাইনে চালাতে PizzaHub-এ যোগ দিন।",

  // Login page / AuthCard
  "Welcome back": "আবারও স্বাগতম",
  "Sign in to your PizzaHub account.": "আপনার PizzaHub অ্যাকাউন্টে সাইন ইন করুন।",
  "New to PizzaHub?": "PizzaHub-এ নতুন?",
  "Create an account": "অ্যাকাউন্ট খুলুন",

  // Register page
  "Create your account": "নিজের অ্যাকাউন্ট গড়ে নিন",
  "Join PizzaHub as a customer or vendor — it's free.":
    "গ্রাহক বা রেস্টুরেন্ট — যেভাবেই হোক, PizzaHub-এ যোগ দেওয়া সম্পূর্ণ ফ্রি।",
  "Already have an account?": "আগেই অ্যাকাউন্ট আছে?",

  // Login form
  "Please fill in all fields": "অনুগ্রহ করে সব ঘর পূরণ করুন",
  "Invalid email or password": "ইমেইল বা পাসওয়ার্ড সঠিক নয়",
  "Signed in successfully!": "সফলভাবে সাইন ইন হয়েছে!",
  "Something went wrong. Please try again.":
    "কিছু একটা ভুল হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
  "Google sign-in failed": "Google দিয়ে সাইন ইন করা যায়নি",
  "Google sign-in failed. Please try again.":
    "Google দিয়ে সাইন ইন করা যায়নি। আবার চেষ্টা করুন।",
  "Continue with Google": "Google দিয়ে চালিয়ে যান",
  "or continue with email": "অথবা ইমেইল দিয়ে চালিয়ে যান",
  Email: "ইমেইল",
  Password: "পাসওয়ার্ড",
  "Hide password": "পাসওয়ার্ড লুকান",
  "Show password": "পাসওয়ার্ড দেখুন",
  "Signing in…": "সাইন ইন হচ্ছে…",

  // Register form
  "Order pizza": "পিজ্জা অর্ডার",
  "Sell pizza": "পিজ্জা বিক্রি",
  "Profile Image (optional)": "প্রোফাইল ছবি (ঐচ্ছিক)",
  "Profile preview": "প্রোফাইল প্রিভিউ",
  "Selected image": "নির্বাচিত ছবি",
  "Click to change image": "ছবি বদলাতে ক্লিক করুন",
  "Remove selected image": "নির্বাচিত ছবি সরান",
  "Click to upload a JPG, PNG or WEBP":
    "JPG, PNG বা WEBP ছবি আপলোড করতে ক্লিক করুন",
  "Register as": "নিবন্ধনের ধরন",
  "Restaurant Name": "রেস্টুরেন্টের নাম",
  "e.g. RC Pizzeria": "যেমন: RC Pizzeria",
  "Full Name": "পুরো নাম",
  "e.g. John Doe": "যেমন: আরিফ হোসেন",
  "Confirm Password": "পাসওয়ার্ড আবার লিখুন",
  "Creating account…": "অ্যাকাউন্ট তৈরি হচ্ছে…",
  "Create Account": "অ্যাকাউন্ট তৈরি করুন",
  "Image upload failed": "ছবি আপলোড করা যায়নি",
  "Failed to create account": "অ্যাকাউন্ট তৈরি করা যায়নি",
  "Welcome to PizzaHub 🍕": "PizzaHub-এ স্বাগতম 🍕",

  // Register validation messages (keys returned by lib/validation/register.ts)
  "Full name is required": "পুরো নাম লিখুন",
  "Email is required": "ইমেইল লিখুন",
  "Enter a valid email address": "সঠিক ইমেইল ঠিকানা লিখুন",
  "Password is required": "পাসওয়ার্ড লিখুন",
  "Password must be at least 6 characters":
    "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে",
  "Password must contain an uppercase letter":
    "পাসওয়ার্ডে অন্তত একটি বড় হাতের ইংরেজি অক্ষর থাকতে হবে",
  "Password must contain a lowercase letter":
    "পাসওয়ার্ডে অন্তত একটি ছোট হাতের ইংরেজি অক্ষর থাকতে হবে",
  "Please confirm your password": "অনুগ্রহ করে পাসওয়ার্ডটি আবার লিখুন",
  "Passwords do not match": "দুটি পাসওয়ার্ড মিলছে না",
  "Restaurant name is required.": "রেস্টুরেন্টের নাম লিখুন।",

  // Not-found page
  "Error 404": "ত্রুটি ৪০৪",
  "Oops! This slice is missing": "উফ! এই স্লাইসটি আর খুঁজে পাওয়া যাচ্ছে না",
  "The page you are looking for may have been moved, removed, or never existed. Let's get you back to something delicious.":
    "আপনি যে পেজটি খুঁজছেন, সেটি সরানো হয়েছে, মুছে ফেলা হয়েছে, কিংবা কখনোই ছিল না। চলুন, ফিরে যাই এক টুকরো স্বাদের কাছে।",
  "Back to Home": "হোমে ফিরে যান",
  "Go back": "পেছনে যান",

  // Error page
  "Our kitchen hit a snag": "আমাদের রান্নাঘরে একটু হোঁচট খেয়েছে",
  "An unexpected error occurred while loading this page. Please try again, or head back home.":
    "এই পেজটি লোড করার সময় অপ্রত্যাশিত একটি সমস্যা হয়েছে। আবার চেষ্টা করুন, কিংবা হোমে ফিরে যান।",
  "Error ID: {digest}": "ত্রুটি আইডি: {digest}",
  "Try again": "আবার চেষ্টা করুন",

  // Payment success page
  Payment: "পেমেন্ট",
  successful: "সফল হয়েছে",
  "Payment confirmed": "পেমেন্ট নিশ্চিত হয়েছে",
  "Your PizzaHub Premium subscription payment was completed. Your plan is now":
    "আপনার PizzaHub প্রিমিয়াম সাবস্ক্রিপশনের পেমেন্ট সম্পন্ন হয়েছে। আপনার প্ল্যান এখন",
  active: "সক্রিয়",
  "— enjoy unlimited menu items, the Premium badge and featured placement for your restaurant.":
    "— উপভোগ করুন আনলিমিটেড মেনু আইটেম, প্রিমিয়াম ব্যাজ আর আপনার রেস্টুরেন্টের জন্য ফিচার্ড প্লেসমেন্ট।",
  Plan: "প্ল্যান",
  "{plan} plan": "{plan} প্ল্যান",
  Amount: "পরিমাণ",
  Billing: "বিলিং",
  Monthly: "মাসিক",
  "Go to Vendor Dashboard": "রেস্টুরেন্ট ড্যাশবোর্ডে যান",
  "Back to Menu": "মেনুতে ফিরে যান",
  "A receipt and confirmation will be sent to your registered email address.":
    "রিসিট ও নিশ্চিতকরণের বার্তা পাঠানো হবে আপনার নিবন্ধিত ইমেইল ঠিকানায়।",

  // Payment cancel page
  "Payment cancelled": "পেমেন্ট সম্পন্ন হয়নি",
  "We couldn't complete your payment, so your PizzaHub Premium subscription was not activated. No charge was made — you can retry the upgrade anytime.":
    "পেমেন্টটি আমরা সম্পন্ন করতে পারিনি, তাই আপনার PizzaHub প্রিমিয়াম সাবস্ক্রিপশন চালু হয়নি। কোনো টাকা কাটা হয়নি — যখন খুশি আবার আপগ্রেডের চেষ্টা করতে পারেন।",
  "If you believe this was a mistake, contact our support team and we'll help you get your subscription sorted out.":
    "এটি ভুলবশত হয়েছে বলে মনে হলে আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন — আপনার সাবস্ক্রিপশনটি গুছিয়ে দিতে আমরা পাশে আছি।",
  "Back to Subscription": "সাবস্ক্রিপশনে ফিরে যান",
  "Go to Browse Menu": "মেনু ঘুরে দেখুন",
};
