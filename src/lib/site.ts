export const SITE_NAME = "MyanType";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://myantype.app");

export const SITE_TITLE =
  "MyanType — Free Myanmar Unicode Typing Practice & Speed Test";

export const SITE_DESCRIPTION =
  "Practice Myanmar Unicode typing online like Monkeytype. Built-in Myanmar3 / Pyidaungsu QWERTY keyboard, System IME support, live WPM & Syllables Per Minute (SPM), proverbs, and guided drills.";

export const SITE_KEYWORDS = [
  "Myanmar typing practice",
  "Myanmar typing test",
  "Burmese typing practice",
  "Burmese typing speed test",
  "Myanmar Unicode typing",
  "Pyidaungsu keyboard practice",
  "Myanmar3 typing practice",
  "Myanmar WPM test",
  "Monkeytype Myanmar",
  "မြန်မာစာရိုက် လေ့ကျင့်",
  "မြန်မာစာရိုက် မြန်နှုန်း",
  "မြန်မာ ယူနီကုဒ် စာရိုက်",
  "ပြည်ထောင်စု လက်ကွက်",
];
