export type DrillId =
  | "consonants"
  | "medials"
  | "vowels"
  | "codas"
  | "stacked"
  | "shift-keys"
  | "specials"
  | "numbers";

export interface DrillLesson {
  id: DrillId;
  label: string;
  myanmarLabel: string;
  description: string;
  tokens: string[];
}

export const DRILL_LESSONS: DrillLesson[] = [
  {
    id: "consonants",
    label: "Consonants",
    myanmarLabel: "ဗျည်း ၃၃ လုံး",
    description: "Practice all 33 basic Myanmar consonants in order and random mixes.",
    tokens: [
      "က", "ခ", "ဂ", "ဃ", "င",
      "စ", "ဆ", "ဇ", "ဈ", "ည",
      "ဋ", "ဌ", "ဍ", "ဎ", "ဏ",
      "တ", "ထ", "ဒ", "ဓ", "န",
      "ပ", "ဖ", "ဗ", "ဘ", "မ",
      "ယ", "ရ", "လ", "ဝ", "သ",
      "ဟ", "ဠ", "အ",
    ],
  },
  {
    id: "medials",
    label: "Medials",
    myanmarLabel: "ဗျည်းတွဲများ",
    description: "Drill ya-pin (ျ), ya-yit (ြ), wa-hswe (ွ), and ha-hto (ှ) combinations.",
    tokens: [
      "ကျ", "ကြ", "ကွ", "ကျွ", "ကြွ",
      "ချ", "ခြ", "ခွ", "ချွ", "ခြွ",
      "ပျ", "ပြ", "ပွ", "ဖျ", "ဖြ",
      "မျ", "မြ", "မွ", "မျှ", "မြွ",
      "ရွ", "လှ", "မွှ", "သျှ", "နွှ",
      "ညှ", "ငှ", "ဝှ", "ပျံ", "ကြံ",
    ],
  },
  {
    id: "vowels",
    label: "Vowels & Tones",
    myanmarLabel: "သရနှင့် အသံနေ",
    description: "Build fluency with vowel diacritics, asat (်), aukmyit (့), and visarga (း).",
    tokens: [
      "က", "ကာ", "ကား", "ကိ", "ကီ", "ကီး",
      "ကု", "ကူ", "ကူး", "ကေ", "ကေး", "ကဲ",
      "ကော", "ကော်", "ကော့", "ကံ", "ကန်", "ကန်း",
      "မာ", "မား", "မိ", "မီ", "မီး", "မု",
      "မူ", "မေ", "မေး", "မဲ", "မော", "မော်",
      "စာ", "စား", "စိ", "စီ", "စု", "စူ",
      "စေ", "စေး", "စဲ", "စော", "စော်", "စံ",
    ],
  },
  {
    id: "codas",
    label: "Codas (Asat)",
    myanmarLabel: "အသတ်များ",
    description: "Master final consonant rhymes (က် င် စ် ည် တ် န် ပ် မ် ယ်) using the f (်) key.",
    tokens: [
      "လက်", "သက်", "မင်", "တင်", "စစ်", "နှစ်",
      "သည်", "မည်", "သတ်", "ဖတ်", "ကန်", "မန်",
      "ကပ်", "တပ်", "လမ်း", "စမ်း", "တယ်", "လယ်",
      "ကောင်း", "ကျောင်း", "မြန်", "မှန်", "ချစ်", "သစ်",
      "ပန်း", "ထမင်း", "အိမ်", "စိမ်း", "ဆိုင်", "နိုင်",
    ],
  },
  {
    id: "stacked",
    label: "Stacked",
    myanmarLabel: "ပါဌ်ဆင့်",
    description: "Practice virama stacking (Shift+F / ္) and kinzi (င်္) clusters.",
    tokens: [
      "မင်္ဂလာ", "သင်္ကြန်", "ကမ္ဘာ", "မန္တလေး", "စက္ကူ", "ပစ္စည်း",
      "အန္တရာယ်", "သတ္တဝါ", "ဒုက္ခ", "သုခ", "မိတ္တူ", "ကိစ္စ",
      "ဥက္ကဋ္ဌ", "ပြဋ္ဌာန်း", "ကဏ္ဍ", "သင်္ဘော", "ဗုဒ္ဓဟူး", "တနင်္ဂနွေ",
      "တနင်္လာ", "အင်္ဂါ", "စက္ကန့်", "သတ္တု", "ဝိဇ္ဇာ", "ဣန္ဒြေ",
      "ဇမ္ဗူ", "မေတ္တာ", "သတ္တိ", "ပုစ္ဆာ",
    ],
  },
  {
    id: "shift-keys",
    label: "Shift Keys",
    myanmarLabel: "Shift လက်ကွက်",
    description: "Train tricky Shift-layer consonants (ရ ဂ ဝ ယ ဗ ဒ ဓ ဇ ဈ ဃ ဌ ဏ ဉ).",
    tokens: [
      "ရ", "ဂ", "ဝ", "ယ", "ဗ", "ဒ", "ဓ",
      "ဈ", "ဇ", "ဃ", "ဌ", "ဏ", "ဉ", "ဦ",
      "ရေ", "ရန်", "ဂီတ", "ဂုဏ်", "ဝယ်", "ဝင်",
      "ယူ", "ယုံ", "ဗဟို", "ဒီနေ့", "ဓာတ်", "ဈေး",
      "ဇာတ်", "ဌာန", "ဉာဏ်", "ဦးစီး",
    ],
  },
  {
    id: "specials",
    label: "Specials",
    myanmarLabel: "သီးသန့်သရနှင့် ပုဒ်မ",
    description: "Practice independent vowels (ဣ ဤ ဥ ဧ ဩ ဪ), ligatures (၏ ၍ ၌ ၎င်း), and ၊ ။.",
    tokens: [
      "ဣန္ဒြေ", "ဤသို့", "ဥတု", "ဦးလေး", "ဧကန်", "ဩဝါဒ",
      "ဪ", "၏", "၍", "၌", "၎င်း", "ဿ",
      "စာ၊", "ပြီး။", "မင်္ဂလာပါ။", "ဟုတ်ကဲ့၊", "သွားမည်။",
      "ကောင်းပြီ၊", "ကျေးဇူးပါ။", "သို့သော်၊", "ဖြစ်သည်။",
    ],
  },
  {
    id: "numbers",
    label: "Numbers",
    myanmarLabel: "မြန်မာဂဏန်း",
    description: "Master Myanmar numerals (၀–၉) and common multi-digit numbers.",
    tokens: [
      "၀", "၁", "၂", "၃", "၄", "၅", "၆", "၇", "၈", "၉",
      "၁၀", "၁၅", "၂၀", "၂၅", "၃၀", "၄၅", "၅၀", "၆၀",
      "၇၅", "၈၀", "၉၉", "၁၀၀", "၂၅၀", "၅၀၀", "၁၀၀၀", "၂၀၂၆",
    ],
  },
];
