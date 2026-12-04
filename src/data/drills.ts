export type DrillId = "consonants" | "medials" | "vowels" | "numbers";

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
