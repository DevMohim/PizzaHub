import type { Dictionary } from "@/lib/i18n/types";

/** Vendor dashboard, menu management, orders, subscription and settings. */
export const vendor: Dictionary = {
  // Overview page
  "Welcome back, {businessName} 👋": "ফিরে আসায় স্বাগতম, {businessName} 👋",
  "Your restaurant": "আপনার রেস্টুরেন্ট",
  "Total Menu Items": "মোট মেনু আইটেম",
  "Active Items": "সক্রিয় আইটেম",
  "Pending Orders": "অপেক্ষমাণ অর্ডার",
  "Accepted Orders": "গৃহীত অর্ডার",
  "Orders This Week": "চলতি সপ্তাহের অর্ডার",
  "Daily order volume across the last 7 days":
    "গত ৭ দিনে প্রতিদিনের অর্ডারের সংখ্যা",
  "Free Plan": "ফ্রি প্ল্যান",
  "Current Plan": "আপনার বর্তমান প্ল্যান",
  "Unlimited active menu items and Premium benefits.":
    "আনলিমিটেড সক্রিয় মেনু আইটেম আর প্রিমিয়াম সুবিধা।",
  "Free vendors can publish up to {limit} active menu items.":
    "ফ্রি প্ল্যানের রেস্টুরেন্টগুলো সর্বোচ্চ {limit}টি সক্রিয় মেনু আইটেম প্রকাশ করতে পারে।",
  "Unlimited active menu items": "আনলিমিটেড সক্রিয় মেনু আইটেম",
  "Up to {limit} active menu items": "সর্বোচ্চ {limit}টি সক্রিয় মেনু আইটেম",
  "Featured placement on homepage": "হোমপেজে ফিচার্ড জায়গা",
  "Standard menu placement": "সাধারণ মেনু অবস্থান",
  "Premium badge & featured placement": "প্রিমিয়াম ব্যাজ ও ফিচার্ড জায়গা",
  "Already Premium": "আপনি আগেই প্রিমিয়ামে আছেন",
  "Upgrade to Premium": "প্রিমিয়ামে আপগ্রেড করুন",
  "Recent Orders": "সাম্প্রতিক অর্ডার",
  "Latest customer orders for your items":
    "আপনার আইটেমগুলোর সাম্প্রতিক গ্রাহক অর্ডার",
  "View all": "সব দেখুন",
  "No orders yet.": "এখনো কোনো অর্ডার আসেনি।",
  Item: "আইটেম",
  Delivery: "ডেলিভারি",
  "Items by Category": "ক্যাটাগরি ধরে আইটেম",
  "How your menu is distributed across categories":
    "ক্যাটাগরিগুলোতে আপনার মেনু কীভাবে ছড়িয়ে আছে",

  // Menu items page
  "Manage your pizza listings. New items are reviewed by an admin before they appear on the menu.":
    "আপনার পিজ্জার তালিকা সামলান। নতুন আইটেম মেনুতে ওঠার আগে অ্যাডমিনের রিভিউ পেরোতে হয়।",
  "Total Items": "মোট আইটেম",
  "Pending Review": "রিভিউয়ের অপেক্ষায়",
  "Live on Menu": "মেনুতে সক্রিয়",
  "We couldn't load your menu items. Please check your connection and try again.":
    "আপনার মেনু আইটেমগুলো লোড করা যায়নি। ইন্টারনেট সংযোগ ঠিক আছে কি না দেখে আবার চেষ্টা করুন।",
  "No menu items yet": "এখনো কোনো মেনু আইটেম নেই",
  "Create your first pizza listing to start reaching customers.":
    "প্রথম পিজ্জার তালিকা বানিয়ে গ্রাহকদের কাছে পৌঁছে যান।",
  "Create a new pizza listing. Items are reviewed by an admin before they appear on the menu.":
    "নতুন একটি পিজ্জার তালিকা তৈরি করুন। আইটেম মেনুতে ওঠার আগে অ্যাডমিনের রিভিউ পেরোতে হয়।",

  // Customer orders page + action buttons
  "Review and manage orders placed for your menu items. Accept or reject pending orders, then mark accepted orders as shipped once they are ready.":
    "আপনার মেনু আইটেমের জন্য আসা অর্ডারগুলো দেখুন ও সামলান। অপেক্ষমাণ অর্ডার গ্রহণ বা প্রত্যাখ্যান করুন, তারপর গৃহীত অর্ডার প্রস্তুত হলে রওনা দিয়েছে বলে চিহ্নিত করুন।",
  "Orders for your items": "আপনার আইটেমের অর্ডারগুলো",
  "{total} orders · {pending} pending · {accepted} accepted · {shipped} shipped · {delivered} delivered · {rejected} rejected":
    "{total}টি অর্ডার · {pending}টি অপেক্ষমাণ · {accepted}টি গৃহীত · {shipped}টি রওনা হয়েছে · {delivered}টি পৌঁছে গেছে · {rejected}টি প্রত্যাখ্যাত",
  Message: "বার্তা",
  "Orders placed for your menu items will appear here.":
    "আপনার মেনু আইটেমের জন্য আসা অর্ডারগুলো এখানে দেখা যাবে।",
  "Failed to reject order": "অর্ডারটি প্রত্যাখ্যান করা যায়নি",
  "Order approved": "অর্ডার অনুমোদন করা হয়েছে",
  "Failed to approve order": "অর্ডারটি অনুমোদন করা যায়নি",
  "Approving...": "অনুমোদন করা হচ্ছে...",
  Approve: "অনুমোদন করুন",
  "Order marked as shipped": "অর্ডারটি রওনা দিয়েছে বলে চিহ্নিত হয়েছে",
  "Failed to mark as shipped": "রওনা দিয়েছে বলে চিহ্নিত করা যায়নি",
  "Shipping...": "রওনা দেওয়া হচ্ছে...",
  "Mark as Shipped": "রওনা দিয়েছে বলে চিহ্নিত করুন",

  // Profile settings
  "View your account details. Use the button below to update your name or profile image.":
    "আপনার অ্যাকাউন্টের তথ্য দেখুন। নাম বা প্রোফাইল ছবি আপডেট করতে নিচের বোতামটি ব্যবহার করুন।",
  "Your personal information as a PizzaHub customer.":
    "PizzaHub গ্রাহক হিসেবে আপনার ব্যক্তিগত তথ্য।",
  "Verified email": "যাচাইকৃত ইমেইল",
  "Full name": "পুরো নাম",
  "Email address": "ইমেইল ঠিকানা",
  "Member since": "সদস্য হয়েছেন",
  "Pizza Lover": "পিজ্জাপ্রেমী",
  "No email": "ইমেইল নেই",
  "Your PizzaHub account status.": "আপনার PizzaHub অ্যাকাউন্টের অবস্থা।",
  "Need to change something?": "কিছু বদলাতে ইচ্ছে করছে?",
  "Only your name and profile image can be edited from here. Your role, blocked status, and subscription are managed by the platform and cannot be changed through your profile.":
    "এখান থেকে শুধু আপনার নাম ও প্রোফাইল ছবি বদলানো যায়। আপনার রোল, ব্লক স্ট্যাটাস ও সাবস্ক্রিপশন প্ল্যাটফর্মই নিয়ন্ত্রণ করে — প্রোফাইল থেকে সেগুলো বদলানো যাবে না।",

  // Subscription page
  "Most popular": "সবচেয়ে জনপ্রিয়",
  forever: "চিরকালের জন্য",
  "/ month": "/ মাস",
  "Everything you need to get your pizzeria online.":
    "আপনার পিজ্জেরিয়াকে অনলাইনে আনতে যা যা দরকার, সবকিছু।",
  "Grow without limits and stand out from the competition.":
    "সীমাহীনভাবে এগিয়ে যান, প্রতিযোগীদের থেকে আলাদা হয়ে দাঁড়ান।",
  "Your current plan": "আপনার বর্তমান প্ল্যান",
  "Up to 3 active menu items": "সর্বোচ্চ ৩টি সক্রিয় মেনু আইটেম",
  "Basic vendor dashboard": "বেসিক রেস্টুরেন্ট ড্যাশবোর্ড",
  "Order management": "অর্ডার ব্যবস্থাপনা",
  "Premium vendor badge": "প্রিমিয়াম রেস্টুরেন্ট ব্যাজ",
  "Featured menu placement": "মেনুতে ফিচার্ড জায়গা",
  "All Free features": "ফ্রি প্ল্যানের সব সুবিধা",
  "Vendor plans": "রেস্টুরেন্টের প্ল্যান",
  "Choose the right plan for your pizzeria":
    "আপনার পিজ্জেরিয়ার জন্য পারফেক্ট প্ল্যানটি বেছে নিন",
  "Start free and upgrade any time. Upgrade to Premium to unlock unlimited menu items and featured placement.":
    "ফ্রিতে শুরু করুন, যখন খুশি আপগ্রেড করুন। আনলিমিটেড মেনু আইটেম আর ফিচার্ড জায়গা পেতে প্রিমিয়ামে আপগ্রেড করুন।",
  "What you get": "যা যা পাচ্ছেন",
  "Active menu items": "সক্রিয় মেনু আইটেম",
  "Up to 3": "সর্বোচ্চ ৩টি",
  Unlimited: "আনলিমিটেড",
  "Vendor dashboard": "রেস্টুরেন্ট ড্যাশবোর্ড",
  Included: "অন্তর্ভুক্ত",
  "Not included": "অন্তর্ভুক্ত নয়",
  "Cancel any time. Premium is billed monthly and can be cancelled whenever you like.":
    "যেকোনো সময় বাতিল করা যায়। প্রিমিয়ামের বিল হয় মাসে একবার, আর আপনি যখন খুশি বাতিল করতে পারেন।",

  // Subscription checkout + payment button
  "Back to subscription": "সাবস্ক্রিপশনে ফিরে যান",
  "Remove the item limit and get more visibility for your restaurant.":
    "আইটেমের সীমা তুলে দিন, আর আপনার রেস্টুরেন্টকে দিন আরও বেশি পরিচিতি।",
  "What you get with Premium": "প্রিমিয়ামে যা যা পাচ্ছেন",
  "Premium badge on your restaurant": "আপনার রেস্টুরেন্টে প্রিমিয়াম ব্যাজ",
  "Featured placement on the homepage and menu":
    "হোমপেজ ও মেনুতে ফিচার্ড জায়গা",
  "Priority review for new menu items":
    "নতুন মেনু আইটেমের জন্য অগ্রাধিকার রিভিউ",
  "Your Premium plan activates after Stripe confirms the payment. This usually takes a few seconds.":
    "Stripe পেমেন্ট নিশ্চিত করলেই আপনার প্রিমিয়াম প্ল্যান চালু হয়ে যাবে। সাধারণত কয়েক সেকেন্ড সময় লাগে।",
  "Order summary": "অর্ডার এক নজরে",
  "Checkout link not found. Please try again.":
    "চেকআউট লিংকটি পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
  "{plan} plan": "{plan} প্ল্যান",
  "Billed every {interval}": "প্রতি {interval} পরপর বিল হয়",
  month: "মাস",
  "Total today": "আজকের মোট",
  "Redirecting to Stripe...": "Stripe-এ নিয়ে যাওয়া হচ্ছে...",
  "Continue to payment": "পেমেন্টে এগিয়ে যান",
  "Secure payment by Stripe": "Stripe-এর নিরাপদ পেমেন্ট",

  // Menu delete dialog
  "Item Deleted": "আইটেম মুছে ফেলা হয়েছে",
  "Delete failed: {message}": "মুছে ফেলা যায়নি: {message}",
  "Delete {item}": "{item} মুছে ফেলুন",
  "Delete item": "আইটেম মুছে ফেলুন",
  "Delete menu?": "মেনুটি মুছে ফেলবেন?",
  "This will permanently delete this menu from storage.":
    "এতে এই মেনুটি স্টোরেজ থেকে স্থায়ীভাবে মুছে যাবে।",

  // Menu create/edit forms (shared validation and fields)
  "Please choose an image file.": "অনুগ্রহ করে একটি ছবি ফাইল বেছে নিন।",
  "Image must be 10 MB or smaller.": "ছবির আকার ১০ MB বা তার কম হতে হবে।",
  "Image upload failed": "ছবি আপলোড করা যায়নি",
  "Item name is required.": "আইটেমের নাম লিখুন।",
  "Please choose a category.": "অনুগ্রহ করে একটি ক্যাটাগরি বেছে নিন।",
  "Description is required.": "বিবরণ লিখুন।",
  "Price is required.": "দাম লিখুন।",
  "Enter a valid price greater than 0.": "০-এর বেশি একটি সঠিক দাম লিখুন।",
  "Location is required.": "লোকেশন লিখুন।",
  "An item image is required.": "একটি আইটেম ছবি আবশ্যক।",
  "Please fix the highlighted fields":
    "অনুগ্রহ করে চিহ্নিত ঘরগুলো ঠিক করুন",
  "Menu item updated and sent for review.":
    "মেনু আইটেম আপডেট হয়ে রিভিউয়ের জন্য পাঠানো হয়েছে।",
  "Something went wrong. Please try again.":
    "কিছু একটা ভুল হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
  "Edit {item}": "{item} এডিট করুন",
  "Edit item": "আইটেম এডিট করুন",
  "Edit menu item": "মেনু আইটেম এডিট করুন",
  "Item Name": "আইটেমের নাম",
  "e.g. Margherita Classic": "যেমন: Margherita Classic",
  "Select a category": "একটি ক্যাটাগরি বেছে নিন",
  "Describe the ingredients, taste, and size…":
    "উপাদান, স্বাদ ও আকারের বর্ণনা দিন…",
  "Price ($)": "দাম ($)",
  "e.g. 12.99": "যেমন: 12.99",
  "Location (area / city)": "লোকেশন (এলাকা / শহর)",
  "e.g. Dhanmondi, Dhaka": "যেমন: ধানমন্ডি, ঢাকা",
  "Item Image": "আইটেমের ছবি",
  "Menu item preview": "মেনু আইটেমের প্রিভিউ",
  "Current image": "বর্তমান ছবি",
  "Click to change image": "ছবি বদলাতে ক্লিক করুন",
  "Discard new image": "নতুন ছবি বাতিল করুন",
  "Keep the current image": "বর্তমান ছবিটিই রাখুন",
  "Click to upload a JPG, PNG or WEBP":
    "JPG, PNG বা WEBP ছবি আপলোড করতে ক্লিক করুন",
  "Saving...": "সেভ হচ্ছে...",
  "Save updates": "পরিবর্তন সেভ করুন",

  // New menu item form
  "Free plan allows up to {limit} active items. Upgrade to Premium to add more.":
    "ফ্রি প্ল্যানে সর্বোচ্চ {limit}টি সক্রিয় আইটেম রাখা যায়। আরও যোগ করতে প্রিমিয়ামে আপগ্রেড করুন।",
  "Menu item submitted for admin review.":
    "মেনু আইটেমটি অ্যাডমিনের রিভিউয়ের জন্য জমা দেওয়া হয়েছে।",
  "Item Details": "আইটেমের বিবরণ",
  "All fields are required. The image is uploaded to ImgBB.":
    "সব ঘর পূরণ করা আবশ্যক। ছবিটি ImgBB-তে আপলোড হয়।",
  "Selected image": "নির্বাচিত ছবি",
  "Remove selected image": "নির্বাচিত ছবি সরান",
  "Adding Menu Item": "মেনু আইটেম যোগ হচ্ছে",
  "Create Menu Item": "মেনু আইটেম তৈরি করুন",

  // Menu item card, plan progress, charts
  "No image": "ছবি নেই",
  "Active items used": "সক্রিয় আইটেম ব্যবহৃত",
  Orders: "অর্ডার",
  Items: "আইটেম",
};
