import type { Dictionary } from "@/lib/i18n/types";

/** Customer dashboard: overview, orders, profile settings, order & review dialogs. */
export const customer: Dictionary = {
  // Overview page
  "Welcome back, {firstName} 👋": "ফিরে আসায় স্বাগতম, {firstName} 👋",
  "Total Orders": "মোট অর্ডার",
  "Recent Orders": "সাম্প্রতিক অর্ডার",
  "Your latest pizza orders": "আপনার সর্বশেষ পিজ্জা অর্ডারগুলো",
  "View all": "সব দেখুন",
  "No orders yet": "এখনো কোনো অর্ডার দেওয়া হয়নি",
  "Browse the menu and place your first pizza order.":
    "মেনু ঘুরে দেখুন আর দিন আপনার প্রথম পিজ্জা অর্ডার।",
  "My Profile": "আমার প্রোফাইল",
  "Your account details and quick actions.":
    "আপনার অ্যাকাউন্টের তথ্য আর দ্রুত কাজগুলো।",
  "Order Breakdown": "অর্ডারের হিসাবনিকাশ",
  "How your orders are distributed across statuses.":
    "স্ট্যাটাস অনুযায়ী আপনার অর্ডারগুলোর বিন্যাস।",
  "Requested {date}": "অনুরোধ: {date}",

  // My Orders page
  "Rated {rating} out of 5 stars": "৫টির মধ্যে {rating} স্টার",
  "Your review is live": "আপনার রিভিউ প্রকাশিত হয়েছে",
  "Delivery date": "ডেলিভারির তারিখ",
  "Delivery address": "ডেলিভারির ঠিকানা",
  "Note:": "নোট:",
  "Track your pizza orders from request to delivery. You can cancel orders that are still pending, confirm delivery once shipped, and review delivered orders.":
    "অনুরোধ থেকে ডেলিভারি পর্যন্ত আপনার পিজ্জা অর্ডারগুলো এক জায়গা থেকেই অনুসরণ করুন। অপেক্ষমাণ অর্ডার বাতিল করুন, শিপ করা হলে ডেলিভারি নিশ্চিত করুন আর ডেলিভারি সম্পন্ন অর্ডারগুলোর রিভিউ দিন।",
  "Order history": "অর্ডারের খতিয়ান",
  "{total} orders · {pending} pending · {accepted} accepted · {shipped} shipped · {delivered} delivered · {rejected} rejected":
    "{total}টি অর্ডার · {pending}টি অপেক্ষমাণ · {accepted}টি গৃহীত · {shipped}টি রওনা হয়েছে · {delivered}টি পৌঁছে গেছে · {rejected}টি প্রত্যাখ্যাত",
  "{total} orders · {pending} pending · {accepted} accepted · {shipped} shipped · {delivered} delivered · {rejected} rejected · {cancelled} cancelled":
    "{total}টি অর্ডার · {pending}টি অপেক্ষমাণ · {accepted}টি গৃহীত · {shipped}টি রওনা হয়েছে · {delivered}টি পৌঁছে গেছে · {rejected}টি প্রত্যাখ্যাত · {cancelled}টি বাতিল",

  // Profile Settings page
  "Pizza Lover": "পিজ্জাপ্রেমী",
  "No email": "ইমেইল নেই",
  "Full name": "পুরো নাম",
  "Email address": "ইমেইল ঠিকানা",
  Role: "রোল",
  "Member since": "সদস্য হয়েছেন",
  "View your account details. Use the button below to update your name or profile image.":
    "আপনার অ্যাকাউন্টের তথ্য দেখুন। নাম বা প্রোফাইল ছবি আপডেট করতে নিচের বোতামটি ব্যবহার করুন।",
  "Back to Overview": "সারসংক্ষেপে ফিরে যান",
  "Your personal information as a PizzaHub customer.":
    "PizzaHub গ্রাহক হিসেবে আপনার ব্যক্তিগত তথ্য।",
  "Edit Profile": "প্রোফাইল এডিট করুন",
  "Verified email": "যাচাইকৃত ইমেইল",
  Account: "অ্যাকাউন্ট",
  "Your PizzaHub account status.": "আপনার PizzaHub অ্যাকাউন্টের অবস্থা।",
  Status: "স্ট্যাটাস",
  "Email verified": "ইমেইল যাচাই হয়েছে",
  Yes: "হ্যাঁ",
  No: "না",
  "Need to change something?": "কিছু বদলাতে ইচ্ছে করছে?",
  "Only your name and profile image can be edited from here. Your role, blocked status, and subscription are managed by the platform and cannot be changed through your profile.":
    "এখান থেকে শুধু আপনার নাম ও প্রোফাইল ছবি বদলানো যায়। আপনার রোল, ব্লক স্ট্যাটাস ও সাবস্ক্রিপশন প্ল্যাটফর্মই নিয়ন্ত্রণ করে — প্রোফাইল থেকে সেগুলো বদলানো যাবে না।",

  // Cancel order button
  "Order deleted": "অর্ডার মুছে ফেলা হয়েছে",
  "Could not cancel the order": "অর্ডারটি বাতিল করা যায়নি",
  "Cancel order": "অর্ডার বাতিল করুন",
  "Cancel Order?": "অর্ডারটি বাতিল করবেন?",
  "This will permanently delete your pending order. This cannot be undone.":
    "এতে আপনার অপেক্ষমাণ অর্ডারটি স্থায়ীভাবে মুছে যাবে। এই কাজ আর ফিরিয়ে আনা যাবে না।",
  "Keep order": "অর্ডারটি রাখুন",
  "Deleting...": "মুছে ফেলা হচ্ছে...",
  Confirm: "নিশ্চিত করুন",

  // Mark delivered button
  "Order marked as delivered. Enjoy your pizza!":
    "অর্ডারটি ডেলিভারি সম্পন্ন হিসেবে চিহ্নিত হয়েছে। পিজ্জাটি উপভোগ করুন!",
  "Could not mark the order as delivered":
    "অর্ডারটি ডেলিভারি সম্পন্ন হিসেবে চিহ্নিত করা যায়নি",
  "Mark as Delivered": "ডেলিভারি সম্পন্ন হিসেবে চিহ্নিত করুন",
  "Confirm delivery?": "ডেলিভারি নিশ্চিত করবেন?",
  "Confirm that you have received “{itemName}”. Once delivered, you can leave a rating and review for this order.":
    "আপনি “{itemName}” হাতে পেয়েছেন কি না নিশ্চিত করুন। ডেলিভারি নিশ্চিত হলে এই অর্ডারটির রেটিং ও রিভিউ দিতে পারবেন।",
  "Not yet": "এখনও না",
  "Confirming...": "নিশ্চিত করা হচ্ছে...",
  "Yes, delivered": "হ্যাঁ, পেয়েছি",

  // Edit profile dialog
  "Please choose an image file.": "অনুগ্রহ করে একটি ছবি ফাইল বেছে নিন।",
  "Image must be 10 MB or smaller.": "ছবির আকার ১০ MB বা তার কম হতে হবে।",
  "Name is required.": "নাম লিখুন।",
  "Image upload failed": "ছবি আপলোড করা যায়নি",
  "Please fix the highlighted fields": "অনুগ্রহ করে চিহ্নিত ঘরগুলো ঠিক করুন",
  "Profile updated": "প্রোফাইল আপডেট হয়েছে",
  "Something went wrong.": "কিছু একটা ভুল হয়েছে।",
  "Edit profile": "প্রোফাইল এডিট করুন",
  "Update your display name and profile image. Your role, blocked status, and subscription cannot be changed here.":
    "আপনার প্রদর্শিত নাম ও প্রোফাইল ছবি আপডেট করুন। রোল, ব্লক স্ট্যাটাস ও সাবস্ক্রিপশন এখান থেকে বদলানো যায় না।",
  "Your name": "আপনার নাম",
  "Your email cannot be changed here.":
    "এখান থেকে ইমেইল বদলানো যাবে না।",
  "Profile image": "প্রোফাইল ছবি",
  "Profile preview": "প্রোফাইল প্রিভিউ",
  "Current image": "বর্তমান ছবি",
  "Click to change image": "ছবি বদলাতে ক্লিক করুন",
  "Remove selected image": "নির্বাচিত ছবি সরান",
  "Click to upload a JPG, PNG or WEBP":
    "JPG, PNG বা WEBP ছবি আপলোড করতে ক্লিক করুন",
  Cancel: "বাতিল",
  "Saving…": "সেভ হচ্ছে…",
  "Save changes": "পরিবর্তন সেভ করুন",

  // Order form
  "Place an Order": "অর্ডার করুন",
  Quantity: "পরিমাণ",
  "Decrease quantity": "পরিমাণ কমান",
  "Increase quantity": "পরিমাণ বাড়ান",
  "Delivery Date": "ডেলিভারির তারিখ",
  "Delivery Address": "ডেলিভারির ঠিকানা",
  "House, road, area, city…": "বাড়ি, রোড, এলাকা, শহর…",
  "Message / Special Instructions": "বার্তা / বিশেষ নির্দেশনা",
  "(optional)": "(ঐচ্ছিক)",
  "Extra spicy, no onions…": "অতিরিক্ত ঝাল, পেঁয়াজ ছাড়া…",
  "Not ready to order yet? Keep it in your bag.":
    "এখনই অর্ডার করতে প্রস্তুত নন? ব্যাগে রেখে দিন।",
  "You'll be asked to sign in before your order is placed.":
    "অর্ডার দেওয়ার আগে আপনাকে সাইন ইন করতে বলা হবে।",

  // Checkout / payment dialog
  "Delivery date is required": "ডেলিভারির তারিখ লিখুন",
  "Delivery address is required": "ডেলিভারির ঠিকানা দেওয়া আবশ্যক",
  User: "ইউজার",
  "{role} cannot place orders": "{role} অর্ডার করতে পারেন না",
  "Name on card is required": "কার্ডে লেখা নাম আবশ্যক",
  "Card number is required": "কার্ড নম্বর আবশ্যক",
  "Expiry is required": "মেয়াদ আবশ্যক",
  "CVC is required": "CVC আবশ্যক",
  "Order placed successfully. Waiting for vendor approval.":
    "অর্ডার সফলভাবে দেওয়া হয়েছে। এখন রেস্টুরেন্টের অনুমোদনের অপেক্ষা।",
  "Could not place order": "অর্ডারটি দেওয়া যায়নি",
  "Place Order · {price}": "অর্ডার করুন · {price}",
  Checkout: "চেকআউট",
  "Test mode": "টেস্ট মোড",
  "Demo checkout — no real payment will be processed.":
    "ডেমো চেকআউট — কোনো প্রকৃত পেমেন্ট প্রক্রিয়া হবে না।",
  "Delivery order": "ডেলিভারি অর্ডার",
  Address: "ঠিকানা",
  Note: "নোট",
  "Pay with card": "কার্ড দিয়ে পেমেন্ট করুন",
  "Name on card": "কার্ডে লেখা নাম",
  "Full name on card": "কার্ডে লেখা পুরো নাম",
  "Card number": "কার্ড নম্বর",
  Expiry: "মেয়াদ",
  Total: "মোট",
  "Processing...": "প্রক্রিয়া চলছে...",
  "Pay {price}": "পরিশোধ করুন {price}",

  // Review dialog
  "Please select a star rating.": "অনুগ্রহ করে স্টার রেটিং বেছে নিন।",
  "Please write a short comment about your order.":
    "অনুগ্রহ করে আপনার অর্ডার সম্পর্কে দু-এক লাইন লিখুন।",
  "Comment must be {max} characters or less.":
    "মন্তব্য সর্বোচ্চ {max} অক্ষরের মধ্যে হতে হবে।",
  "Thanks! Your review is now live.": "ধন্যবাদ! আপনার রিভিউ এখন প্রকাশিত।",
  "Could not submit your review.": "আপনার রিভিউ জমা দেওয়া যায়নি।",
  "Write a review": "রিভিউ লিখুন",
  "Rate your order": "আপনার অর্ডারটি রেটিং দিন",
  "How was the {itemName}? Your review will appear on the home page for other pizza lovers.":
    "{itemName} কেমন ছিল? আপনার রিভিউ হোম পেজে অন্য পিজ্জাপ্রেমীরাও দেখতে পাবেন।",
  "Your rating": "আপনার রেটিং",
  "Star rating": "স্টার রেটিং",
  "1 star": "১ স্টার",
  "{count} stars": "{count} স্টার",
  "Your review": "আপনার রিভিউ",
  "Tell others what you liked about this pizza...":
    "এই পিজ্জার কোন দিকটি আপনার ভালো লেগেছে, অন্যদের জানান...",
  "Submitting...": "জমা দেওয়া হচ্ছে...",
  "Submit review": "রিভিউ জমা দিন",
};
