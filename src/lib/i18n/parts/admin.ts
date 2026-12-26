import type { Dictionary } from "@/lib/i18n/types";

/** Admin dashboard: overview, users, menu items and transactions. */
export const admin: Dictionary = {
  // Admin overview
  "Review menu submissions": "মেনু সাবমিশন রিভিউ করুন",
  "Approve or reject pending items from vendors.":
    "রেস্টুরেন্টগুলোর অপেক্ষমাণ আইটেম অনুমোদন বা প্রত্যাখ্যান করুন।",
  "Manage users": "ইউজার ব্যবস্থাপনা",
  "Search, filter by role, and block or unblock accounts.":
    "খুঁজুন, রোল ধরে ফিল্টার করুন, আর অ্যাকাউন্ট ব্লক বা আনব্লক করুন।",
  "View transactions": "লেনদেন দেখুন",
  "Check vendor plans, amounts, and payment status.":
    "রেস্টুরেন্টের প্ল্যান, পরিমাণ আর পেমেন্টের অবস্থা দেখে নিন।",
  "Admin Overview": "এক নজরে অ্যাডমিন প্যানেল",
  "Welcome, {name}. Platform summary for users, vendors, menu items, and transactions.":
    "স্বাগতম, {name}। ইউজার, রেস্টুরেন্ট, মেনু আইটেম ও লেনদেনের প্ল্যাটফর্ম সারসংক্ষেপ।",
  "{count} menu items waiting for review":
    "{count}টি মেনু আইটেম রিভিউয়ের অপেক্ষায়",
  "Vendor submissions need your approval before they appear publicly.":
    "পাবলিকে ওঠার আগে রেস্টুরেন্টগুলোর সাবমিশন আপনার অনুমোদন পেতে হবে।",
  "Review now": "এখনই রিভিউ করুন",
  "Registered users": "নিবন্ধিত ইউজার",
  Vendors: "রেস্টুরেন্ট",
  Customers: "গ্রাহক",
  "Menu items": "মেনু আইটেম",
  "Pending menu items": "অপেক্ষমাণ মেনু আইটেম",

  // Manage users page
  "Couldn't load users. Check the terminal for the error.":
    "ইউজার লোড করা যায়নি। ভুলটি টার্মিনালে দেখে নিন।",
  "View details, search by name or email, filter by role, and block or unblock accounts. Blocked users lose access to protected features.":
    "বিস্তারিত দেখুন, নাম বা ইমেইল ধরে খুঁজুন, রোল ধরে ফিল্টার করুন আর অ্যাকাউন্ট ব্লক বা আনব্লক করুন। ব্লক করা ইউজাররা সুরক্ষিত সুবিধাগুলো ব্যবহার করতে পারে না।",
  "All Users": "সব ইউজারের তালিকা",
  "{total} users · {blocked} blocked":
    "{total} জন ইউজার · {blocked} জন ব্লক করা",
  "{count} shown": "{count}টি দেখানো হচ্ছে",
  User: "ইউজার",
  Role: "রোল",
  Status: "স্ট্যাটাস",
  Joined: "যোগদান",
  Actions: "অ্যাকশন",
  "No users found": "কোনো ইউজার পাওয়া যায়নি",
  "Not matching with your filter. Change filter and try again":
    "আপনার ফিল্টারের সাথে মেলে এমন কেউ নেই। ফিল্টার বদলে আবার চেষ্টা করুন",
  "Registered users will appear here as soon as they sign up.":
    "নতুন ইউজাররা নিবন্ধন করলেই এখানে দেখা যাবে।",

  // Manage menu items page
  "Couldn't load menu items. Check the terminal for the error.":
    "মেনু আইটেম লোড করা যায়নি। ভুলটি টার্মিনালে দেখে নিন।",
  "View, search, and filter every submission. Review pending items, then approve or reject them, change the status of published items, or delete inappropriate ones.":
    "প্রতিটি সাবমিশন দেখুন, খুঁজুন ও ফিল্টার করুন। অপেক্ষমাণ আইটেম রিভিউ করে অনুমোদন বা প্রত্যাখ্যান করুন, প্রকাশিত আইটেমের স্ট্যাটাস বদলান, কিংবা অনুপযুক্ত আইটেম মুছে ফেলুন।",
  "Couldn't load menu items": "মেনু আইটেম লোড করা যায়নি",

  // Transactions
  Paid: "পরিশোধিত",
  Failed: "ব্যর্থ",
  Refunded: "ফেরত দেওয়া হয়েছে",
  Unknown: "অজানা",
  "Total collected": "মোট আদায়",
  "{count} verified payment on record":
    "রেকর্ডে {count}টি যাচাইকৃত পেমেন্ট আছে",
  "{count} verified payments on record":
    "রেকর্ডে {count}টি যাচাইকৃত পেমেন্ট আছে",
  "Successful payments": "সফল পেমেন্ট",
  "of {count} transaction": "মোট {count}টি লেনদেনের মধ্যে",
  "of {count} transactions": "মোট {count}টি লেনদেনের মধ্যে",
  "Awaiting confirmation": "নিশ্চিত হওয়ার অপেক্ষায়",
  "No pending payments": "কোনো অপেক্ষমাণ পেমেন্ট নেই",
  "{amount} pending webhook": "{amount} ওয়েবহুকের অপেক্ষায়",
  "Needs attention": "একটু নজর দিন",
  "No failed or refunded payments": "ব্যর্থ বা ফেরত দেওয়া কোনো পেমেন্ট নেই",
  "{amount} failed or refunded": "{amount} ব্যর্থ বা ফেরত দেওয়া হয়েছে",
  "Could not load transactions right now.":
    "এই মুহূর্তে লেনদেন লোড করা যাচ্ছে না।",
  "Read-only": "শুধু দেখার জন্য",
  "Review vendor subscription payments verified through Stripe. Payment records can't be edited or marked successful from this dashboard.":
    "Stripe-এর মাধ্যমে যাচাই করা রেস্টুরেন্টের সাবস্ক্রিপশন পেমেন্টগুলো দেখুন। এই ড্যাশবোর্ড থেকে পেমেন্টের রেকর্ড বদলানো বা সফল হিসেবে চিহ্নিত করা যায় না।",
  "Stripe verified": "Stripe যাচাইকৃত",
  "Latest {date}": "সর্বশেষ {date}",
  "No payments yet": "এখনো কোনো পেমেন্ট নেই",
  "Couldn't load transactions": "লেনদেন লোড করা যায়নি",
  "Payment history": "পেমেন্টের খতিয়ান",
  "Server-verified vendor subscription transactions.":
    "সার্ভারে যাচাই করা রেস্টুরেন্ট সাবস্ক্রিপশন লেনদেন।",
  "{count} paid": "{count}টি পরিশোধিত",
  "{count} pending": "{count}টি অপেক্ষমাণ",
  Plan: "প্ল্যান",
  Amount: "পরিমাণ",
  Transaction: "লেনদেন",
  Date: "তারিখ",
  "Unknown vendor": "অজানা রেস্টুরেন্ট",
  "Auto-renewing": "স্বয়ংক্রিয় নবায়ন",
  "One-time": "এককালীন",
  "Showing {count} transaction": "{count}টি লেনদেন দেখানো হচ্ছে",
  "Showing {count} transactions": "{count}টি লেনদেন দেখানো হচ্ছে",
  "Newest first": "নতুন আগে",
  "No transactions yet": "এখনো কোনো লেনদেন নেই",
  "Vendor subscription payments will appear here after Stripe confirms a checkout.":
    "Stripe চেকআউট নিশ্চিত করলে রেস্টুরেন্টের সাবস্ক্রিপশন পেমেন্ট এখানে দেখা যাবে।",
  "Read-only records.": "শুধু দেখার রেকর্ড।",
  "Subscription payments are confirmed by server-verified Stripe webhooks. Admins can't edit transactions or mark a payment successful.":
    "সাবস্ক্রিপশন পেমেন্ট নিশ্চিত হয় সার্ভারে যাচাই করা Stripe ওয়েবহুকের মাধ্যমে। অ্যাডমিনরা লেনদেন বদলাতে বা পেমেন্ট সফল হিসেবে চিহ্নিত করতে পারেন না।",

  // Delete menu item dialog
  "Item delete successfully": "আইটেম সফলভাবে মুছে ফেলা হয়েছে",
  Delete: "মুছে ফেলুন",
  "Delete chat?": "মেনু আইটেমটি মুছে ফেলবেন?",
  "This will permanently delete this menu item from your database.":
    "এতে আপনার ডেটাবেস থেকে এই মেনু আইটেমটি স্থায়ীভাবে মুছে যাবে।",
  Cancel: "বাতিল",
  Confirm: "নিশ্চিত করুন",

  // Menu item row actions
  "Approve {name}": "{name} অনুমোদন করুন",
  "Item approved": "আইটেম অনুমোদিত হয়েছে",
  "Approve failed": "অনুমোদন করা যায়নি",
  Approve: "অনুমোদন করুন",
  "Reject {name}": "{name} প্রত্যাখ্যান করুন",
  "Item rejected": "আইটেম প্রত্যাখ্যান করা হয়েছে",
  "Reject failed": "প্রত্যাখ্যান করা যায়নি",
  "Make {name} inactive": "{name} নিষ্ক্রিয় করুন",
  "Item is now inactive": "আইটেমটি এখন নিষ্ক্রিয়",
  "Make inactive failed": "নিষ্ক্রিয় করা যায়নি",
  "Make Inactive": "নিষ্ক্রিয় করুন",
  "Make {name} active": "{name} সক্রিয় করুন",
  "Item is now active": "আইটেমটি এখন সক্রিয়",
  "Make active failed": "সক্রিয় করা যায়নি",
  "Make Active": "সক্রিয় করুন",

  // Menu items filters
  "All status": "সব স্ট্যাটাস",
  "Active (live)": "সক্রিয় (লাইভ)",
  Newest: "নতুন",
  Oldest: "পুরোনো",
  "Price: low to high": "দাম: কম থেকে বেশি",
  "Price: high to low": "দাম: বেশি থেকে কম",
  "Name: A to Z": "নাম: A থেকে Z",
  "Search by item name, description, location, or vendor":
    "আইটেমের নাম, বিবরণ, লোকেশন বা রেস্টুরেন্ট ধরে খুঁজুন",
  Sort: "সাজান",
  Reset: "রিসেট",
  Category: "ক্যাটাগরি",
  "All categories": "সব ক্যাটাগরি",
  "All vendors": "সব রেস্টুরেন্ট",
  "Loading...": "লোড হচ্ছে...",
  "{count} / {total} items found":
    "{total}টির মধ্যে {count}টি আইটেম পাওয়া গেছে",

  // Menu items manager
  "All Submissions": "সব জমা দেওয়া আইটেম",
  "Page {page} of {totalPages} · {total} items":
    "পৃষ্ঠা {page} / {totalPages} · মোট {total}টি আইটেম",
  "Menu Item": "মেনু আইটেম",
  Location: "লোকেশন",
  "Previous page": "আগের পৃষ্ঠা",
  "Next page": "পরের পৃষ্ঠা",
  "No matching menu items": "মিলে যাওয়া কোনো মেনু আইটেম নেই",
  "No menu items found": "কোনো মেনু আইটেম পাওয়া যায়নি",
  "No Item found, Change filter and try later":
    "কোনো আইটেম পাওয়া যায়নি। ফিল্টার বদলে একটু পরে আবার দেখুন",
  "There is no menu to show।": "দেখানোর মতো কোনো মেনু নেই।",

  // User row actions
  "User blocked successfully": "ইউজারটি সফলভাবে ব্লক করা হয়েছে",
  "Failed to block user": "ইউজারকে ব্লক করা যায়নি",
  "User unblocked successfully": "ইউজারটি সফলভাবে আনব্লক করা হয়েছে",
  "Failed to unblock user": "ইউজারকে আনব্লক করা যায়নি",
  "View {name}": "{name}-কে দেখুন",
  View: "দেখুন",
  "Unblock {name}": "{name}-কে আনব্লক করুন",
  "Block {name}": "{name}-কে ব্লক করুন",
  Unblock: "আনব্লক",
  Block: "ব্লক",

  // Users filters
  "All Roles": "সব রোল",
  "All Statuses": "সব স্ট্যাটাস",
  "Search by name or email…": "নাম বা ইমেইল দিয়ে খুঁজুন…",
  "Search users by name or email": "নাম বা ইমেইল ধরে ইউজার খুঁজুন",
  "Filter by role": "রোল ধরে ফিল্টার করুন",
  "Filter by status": "স্ট্যাটাস ধরে ফিল্টার করুন",
  "Filtering users…": "ইউজার ফিল্টার হচ্ছে…",
  "{count} user": "{count} জন ইউজার",
  "{count} users": "{count} জন ইউজার",
};
