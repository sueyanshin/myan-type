export type QuoteLength = "short" | "medium" | "long";

export interface MyanmarQuote {
  id: string;
  text: string;
  source: string;
  meaning: string;
  length: QuoteLength;
}

/**
 * Curated Myanmar proverbs (စကားပုံများ), traditional sayings, and everyday
 * literary passages, segmented at natural word/phrase boundaries for smooth typing flow.
 */
export const MYANMAR_QUOTES: MyanmarQuote[] = [
  // Short quotes (q1 - q14)
  {
    id: "q1",
    text: "ဖြည်းဖြည်း သွားတော့ ခရီး တွင်တယ်",
    source: "မြန်မာ စကားပုံ",
    meaning: "Slow and steady makes good progress on a journey.",
    length: "short",
  },
  {
    id: "q2",
    text: "ပညာ ရွှေအိုး လူ မခိုး",
    source: "မြန်မာ စကားပုံ",
    meaning: "Knowledge is a pot of gold that no one can steal.",
    length: "short",
  },
  {
    id: "q3",
    text: "စိတ် ရှိက ဖြစ်နိုင်သည်",
    source: "မြန်မာ ဆိုရိုးစကား",
    meaning: "Where there is a will, there is a way.",
    length: "short",
  },
  {
    id: "q4",
    text: "ကြိုးစား အားထုတ်မှု ရှိလျှင် အောင်မြင်မှု ရရှိ နိုင်ပါသည်",
    source: "နေ့စဉ် သုံး စကား",
    meaning: "With effort and perseverance, success can be achieved.",
    length: "short",
  },
  {
    id: "q5",
    text: "မသိလျှင် မေး မစင်လျှင် ဆေး",
    source: "မြန်မာ စကားပုံ",
    meaning: "If you do not know, ask; if something is not clean, wash it.",
    length: "short",
  },
  {
    id: "q6",
    text: "အစ ကောင်းမှ အနှောင်း သေချာ",
    source: "မြန်မာ စကားပုံ",
    meaning: "A good beginning ensures a solid ending.",
    length: "short",
  },
  {
    id: "q7",
    text: "သစ်တစ်ပင် ကောင်း ငှက်တစ်သောင်း နား",
    source: "မြန်မာ စကားပုံ",
    meaning: "One sturdy tree provides shelter for ten thousand birds.",
    length: "short",
  },
  {
    id: "q8",
    text: "ကံ ကို ယုံ၍ ဆူးပုံ မနင်းနှင့်",
    source: "မြန်မာ စကားပုံ",
    meaning: "Do not step into a bed of thorns merely trusting in luck.",
    length: "short",
  },
  {
    id: "q9",
    text: "ဝီရိယ ရှိသူ အတွက် မဖြစ်နိုင်သည် မရှိ",
    source: "ဆိုရိုး စကား",
    meaning: "For the diligent, nothing is impossible.",
    length: "short",
  },
  {
    id: "q10",
    text: "ရေ များ ရေ နိုင် မီး များ မီး နိုင်",
    source: "မြန်မာ စကားပုံ",
    meaning: "Abundant water prevails over fire, and strong fire over water; strength in numbers.",
    length: "short",
  },
  {
    id: "q11",
    text: "အချိန် နှင့် ဒီရေ သည် လူ ကို မစောင့်",
    source: "မြန်မာ ဆိုရိုးစကား",
    meaning: "Time and tide wait for no one.",
    length: "short",
  },
  {
    id: "q12",
    text: "မင်္ဂလာ ရှိသော မနက်ခင်း ဖြစ်ပါစေ",
    source: "နေ့စဉ် နှုတ်ခွန်းဆက်",
    meaning: "May you have a blessed and pleasant morning.",
    length: "short",
  },
  {
    id: "q13",
    text: "စည်းလုံးခြင်း သည် အင်အား ဖြစ်သည်",
    source: "မြန်မာ ဆိုရိုးစကား",
    meaning: "Unity is strength.",
    length: "short",
  },
  {
    id: "q14",
    text: "အမှား မှ သင်ခန်းစာ ယူတတ် ရမည်",
    source: "နေ့စဉ် သုံး စကား",
    meaning: "One must learn lessons from mistakes.",
    length: "short",
  },

  // Medium quotes (q15 - q26)
  {
    id: "q15",
    text: "တစ်ယောက် အားနှင့် ယူသော် မရ တစ်သောင်း အားနှင့် ယူသော် ရ၏",
    source: "မြန်မာ စကားပုံ",
    meaning: "What one cannot lift alone, ten thousand working together can.",
    length: "medium",
  },
  {
    id: "q16",
    text: "အလိမ္မာ စာမှာ ရှိသည် စာဖတ်ခြင်း သည် အသိပညာ တိုးပွား စေသည်",
    source: "စာပေ ဆိုရိုး",
    meaning: "Wisdom resides in books; reading expands one's knowledge.",
    length: "medium",
  },
  {
    id: "q17",
    text: "မနက်ခင်း နေရောင်ခြည် နှင့် အတူ လန်းဆန်း တက်ကြွစွာ နေ့သစ် ကို စတင် ကြပါစို့",
    source: "နေ့စဉ် နှုတ်ခွန်းဆက်",
    meaning: "Let us begin the new day refreshed and energized with the morning sun.",
    length: "medium",
  },
  {
    id: "q18",
    text: "နေ့စဉ် မြန်မာ စာရိုက် လေ့ကျင့်ခြင်း ဖြင့် လက်ကွက် ကျွမ်းကျင်မှု နှင့် တိကျမှု တိုးတက် လာပါလိမ့်မည်",
    source: "စာရိုက် လေ့ကျင့်ခန်း",
    meaning: "Daily Myanmar typing practice will improve both keyboard fluency and accuracy.",
    length: "medium",
  },
  {
    id: "q19",
    text: "တောင် မြင့်ပေမယ့် လမ်း ရှိရင် ရောက်နိုင်တယ် ပညာ ခက်ပေမယ့် လေ့လာရင် တတ်နိုင်တယ်",
    source: "ပညာရေး ဆိုရိုး",
    meaning: "Though a mountain is high, a path leads to the top; though a subject is hard, study brings mastery.",
    length: "medium",
  },
  {
    id: "q20",
    text: "မိမိ ကိုယ်ကို ယုံကြည်မှု ရှိပြီး ဇွဲ လုံ့လ ဖြင့် ရှေ့ဆက် လျှောက်လှမ်း သင့်ပါသည်",
    source: "စိတ်ဓာတ် ခွန်အား",
    meaning: "Have confidence in yourself and keep moving forward with perseverance and diligence.",
    length: "medium",
  },
  {
    id: "q21",
    text: "စကား ပြောရာတွင် ယဉ်ကျေး ချိုသာစွာ ပြောဆိုခြင်း သည် မိတ်ဆွေ ကောင်းများ တိုးပွား စေသည်",
    source: "လူမှု ဆက်ဆံရေး",
    meaning: "Speaking politely and kindly helps cultivate good friendships.",
    length: "medium",
  },
  {
    id: "q22",
    text: "မိုးရွာသော နေ့များတွင် လက်ဖက်ရည် ပူပူလေး သောက်ရင်း စာအုပ် ဖတ်ရသည်မှာ အလွန် စိတ်ချမ်းသာ ဖွယ် ဖြစ်သည်",
    source: "နေ့စဉ် ဘဝ",
    meaning: "Reading a book with a warm cup of tea on rainy days brings quiet joy.",
    length: "medium",
  },
  {
    id: "q23",
    text: "ကျန်းမာခြင်း သည် လာဘ်ကြီး တစ်ပါး ဖြစ်သောကြောင့် နေ့စဉ် ကိုယ်လက် လှုပ်ရှားမှု ပြုလုပ် သင့်သည်",
    source: "ကျန်းမာရေး အကြံပြုချက်",
    meaning: "Good health is the greatest blessing, so daily physical exercise is worthwhile.",
    length: "medium",
  },
  {
    id: "q24",
    text: "အခက်အခဲ များ ကြုံတွေ့ ရသည့် အခါ စိတ်မပျက်ဘဲ တည်ငြိမ်စွာ ဖြေရှင်း နိုင်ရန် ကြိုးစား ပါ",
    source: "ဘဝ အတွေးအမြင်",
    meaning: "When facing difficulties, do not lose heart; strive to resolve them calmly.",
    length: "medium",
  },
  {
    id: "q25",
    text: "နည်းပညာ ခေတ်တွင် အချက်အလက် များကို မှန်ကန် မြန်ဆန်စွာ ရှာဖွေ စိစစ် နိုင်ခြင်း သည် အရေးကြီးသည်",
    source: "ဒစ်ဂျစ်တယ် ခေတ်",
    meaning: "In the age of technology, finding and verifying information quickly and accurately is essential.",
    length: "medium",
  },
  {
    id: "q26",
    text: "သူတစ်ပါး အပေါ် စာနာ ထောက်ထား တတ်သော စိတ်ထား သည် လူ့အဖွဲ့အစည်း ကို ပိုမို လှပ စေပါသည်",
    source: "လူမှု ကျင့်ဝတ်",
    meaning: "Empathy and consideration for others make society more harmonious.",
    length: "medium",
  },

  // Long quotes (q27 - q36)
  {
    id: "q27",
    text: "မြန်မာ ဘာသာစကား နှင့် စာပေ သည် နှစ်ပေါင်း များစွာ တည်တံ့ ခိုင်မြဲ ခဲ့သော ယဉ်ကျေးမှု အမွေအနှစ် ဖြစ်သည် ယနေ့ ခေတ်တွင် ဒစ်ဂျစ်တယ် နည်းပညာ နှင့် အတူ စာရိုက် ကျွမ်းကျင်ခြင်း သည် အလွန် အရေးပါ လာသည်",
    source: "စာပေ နှင့် နည်းပညာ",
    meaning: "Myanmar language and literature are enduring cultural heritages; in today's digital era, typing fluency has become essential.",
    length: "long",
  },
  {
    id: "q28",
    text: "ပုဂံ မြို့ဟောင်း ၏ နေဝင်ချိန် အလှ နှင့် ဧရာဝတီ မြစ်ကမ်းဘေး မှ လေညင်း တို့သည် ခရီးသွား များ၏ စိတ်နှလုံး ကို အေးချမ်း စေပါသည် သဘာဝ အလှတရား ကို ထိန်းသိမ်း စောင့်ရှောက်ခြင်း သည် အနာဂတ် မျိုးဆက်သစ် များအတွက် တာဝန် တစ်ရပ် ဖြစ်သည်",
    source: "မြန်မာ့ ရှုခင်း",
    meaning: "Bagan's sunset beauty and breezes by the Ayeyarwady bring peace to travelers; preserving nature is our duty for future generations.",
    length: "long",
  },
  {
    id: "q29",
    text: "စာရိုက် မြန်နှုန်း တိုးတက် လိုလျှင် အစပိုင်းတွင် အမြန်နှုန်း ထက် တိကျ မှန်ကန်မှု ကို ပိုမို ဦးစားပေး သင့်သည် လက်ချောင်း များ၏ နေရာ ကို မှန်မှန်ကန်ကန် မှတ်မိ သွားသည့် အခါ မြန်နှုန်း သည် အလိုအလျောက် တိုးတက် လာပါလိမ့်မည်",
    source: "စာရိုက် နည်းလမ်း",
    meaning: "To improve typing speed, prioritize accuracy over speed at first; once finger placement becomes automatic, speed naturally follows.",
    length: "long",
  },
  {
    id: "q30",
    text: "သင်္ကြန် ပွဲတော် သည် မြန်မာ့ ရိုးရာ နှစ်သစ်ကူး ပွဲတော် ဖြစ်ပြီး တစ်ဦး နှင့် တစ်ဦး ချစ်ခင် ရင်းနှီးစွာ ရေကစား ကြသည် မုန့်လုံးရေပေါ် နှင့် စတုဒိသာ ကျွေးမွေး လှူဒါန်းခြင်း တို့သည် ချစ်စရာ ကောင်းသော ဓလေ့ များ ဖြစ်ကြသည်",
    source: "မြန်မာ့ ရိုးရာ ပွဲတော်",
    meaning: "Thingyan is the traditional Myanmar New Year water festival, marked by joyful water-splashing and generous charity feasts.",
    length: "long",
  },
  {
    id: "q31",
    text: "အင်းလေး ကန် ၏ တောင်တန်း များ ဝန်းရံ ထားသော ရှုခင်း နှင့် ခြေထောက် ဖြင့် လှေလှော် ကြသော အင်းသား များ၏ လူနေမှု ဘဝ သည် ထူးခြား လှပ ပါသည် မနက်စောစော ရေပေါ် စျေး တွင် ရောင်းဝယ် ဖောက်ကား နေကြပုံ မှာ စိတ်ဝင်စား ဖွယ် ကောင်းလှသည်",
    source: "အင်းလေး ခရီးစဉ်",
    meaning: "Surrounded by mountains, Inle Lake's leg-rowing boatmen and lively morning floating markets showcase a unique and scenic way of life.",
    length: "long",
  },
  {
    id: "q32",
    text: "ပညာ ရှာဖွေ လေ့လာခြင်း သည် ကျောင်းသား ဘဝ တွင်သာ ပြီးဆုံး သွားသည် မဟုတ်ဘဲ တစ်သက်တာ လုံး ဆက်လက် လေ့လာ သင်ယူ နေရမည့် လုပ်ငန်းစဉ် ဖြစ်သည် နေ့စဉ် အသစ်အဆန်း များကို စူးစမ်း လေ့လာခြင်း ဖြင့် အတွေးအခေါ် ပိုမို ကျယ်ပြန့် လာနိုင်သည်",
    source: "တစ်သက်တာ သင်ယူမှု",
    meaning: "Learning does not end with school days; it is a lifelong journey where daily curiosity broadens our perspective.",
    length: "long",
  },
  {
    id: "q33",
    text: "ရန်ကုန် မြို့၏ မနက်ခင်း လမ်းမ များ ပေါ်တွင် အလုပ် သွားသူ များ ကျောင်းသွားသူ များ နှင့် စျေးသည် များဖြင့် သက်ဝင် လှုပ်ရှား နေသည် လမ်းဘေး လက်ဖက်ရည်ဆိုင် လေးများ တွင် မိတ်ဆွေ များ စုဝေး စကားပြော နေကြပုံ မှာ ရန်ကုန် ၏ နေ့စဉ် မြင်ကွင်း တစ်ခု ဖြစ်သည်",
    source: "ရန်ကုန် မနက်ခင်း",
    meaning: "Yangon's morning streets bustle with commuters, students, and vendors, while friends gather at neighborhood teahouses.",
    length: "long",
  },
  {
    id: "q34",
    text: "အလုပ် တစ်ခု ကို စနစ်တကျ အချိန် ဇယား ဆွဲ၍ လုပ်ဆောင်ခြင်း သည် စိတ်ဖိစီးမှု ကို လျော့နည်း စေပြီး ရလဒ် ကောင်းများ ရရှိ စေသည် အရေးကြီးသော အလုပ် များကို ဦးစားပေး စာရင်း ပြုစုကာ တစ်ဆင့်ချင်း ပြီးမြောက် အောင် ဆောင်ရွက် သင့်သည်",
    source: "အချိန် စီမံခန့်ခွဲမှု",
    meaning: "Working systematically with a clear schedule reduces stress and yields better results by tackling priorities step by step.",
    length: "long",
  },
  {
    id: "q35",
    text: "မြန်မာ ယူနီကုဒ် စနစ် ကို မှန်ကန်စွာ အသုံးပြုခြင်း ဖြင့် စာရွက်စာတမ်း များ ဝက်ဘ်ဆိုက် များ နှင့် မိုဘိုင်း အက်ပ် များတွင် စာလုံး ပုံပျက်ခြင်း မရှိဘဲ တစ်ပြေးညီ ဖတ်ရှု နိုင်မည် ဖြစ်သည် ယူနီကုဒ် လက်ကွက် ကို ကျွမ်းကျင်စွာ ရိုက်နိုင်ခြင်း သည် များစွာ အထောက်အကူ ပြုသည်",
    source: "မြန်မာ ယူနီကုဒ်",
    meaning: "Using Myanmar Unicode properly ensures consistent text across documents, websites, and mobile apps without font corruption.",
    length: "long",
  },
  {
    id: "q36",
    text: "စာကြည့်တိုက် တစ်ခု သည် မြို့ရွာ တစ်ခု ၏ အသိပညာ ဗဟိုချက် ဖြစ်သည် လူငယ် များ အားလပ်ချိန် တွင် စာအုပ် စာပေ များ ငှားရမ်း ဖတ်ရှု နိုင်ရန် စာကြည့်တိုက် များကို ဝိုင်းဝန်း ပံ့ပိုး ထိန်းသိမ်း ကြရမည် ဖြစ်သည်",
    source: "စာဖတ် ယဉ်ကျေးမှု",
    meaning: "A library is the knowledge hub of a community; supporting and preserving libraries helps young people read and grow.",
    length: "long",
  },
];
