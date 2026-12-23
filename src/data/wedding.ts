/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — every name, date, venue, label and photo caption
 *  rendered on the site lives in this file. Edit here; components never
 *  hard-code copy.
 *
 *  ⚠️  Please verify before sharing the link:
 *   1. Myanmar spellings of all names (transliterated from the English you supplied).
 *   2. The English rendering of the venue (translated from the Myanmar you supplied).
 *   3. `MAP_URL` below — currently a Google Maps *search* placeholder.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { GalleryPhoto, WeddingData } from "@/types/wedding";

/** TODO(owner): replace with the venue's exact Google Maps share link. */
const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("အောင်သုခမင်္ဂလာခန်းမ ပြည်နယ်ဘိုးဘွားရိပ်သာ လွိုင်ကော်");

/** Myanmar Time (UTC+06:30). Always keep the explicit offset. */
const CEREMONY_START = "2026-12-30T08:00:00+06:30";
const CEREMONY_END = "2026-12-30T11:00:00+06:30";

const bride = { en: "Haymar Myo Myint", my: "ဟေမာမျိုးမြင့်" } as const;
const groom = { en: "Htet Hlaing Win", my: "ထက်လှိုင်ဝင်း" } as const;

/* ── Photos ───────────────────────────────────────────────────────────────── */

const p = {
  /* Session 1 — crimson & gold heritage attire, candlelit room */
  heritageStandingSeated: {
    id: "1b8a0710",
    alt: {
      en: "The couple in traditional crimson and gold attire — Haymar standing, Htet Hlaing Win seated — in a candlelit room with golden drapes.",
      my: "ဖယောင်းတိုင်မီးရောင် လင်းနေသော အခန်းတွင် နီရဲရောင်နှင့် ရွှေရောင် ရိုးရာဝတ်စုံ ဝတ်ဆင်ထားသော သတို့သမီးနှင့် သတို့သား",
    },
  },
  heritageHairOrnament: {
    id: "1b8a0717",
    alt: {
      en: "Htet Hlaing Win gently adjusting the golden hair ornament of Haymar, who is seated in a gilded chair.",
      my: "ရွှေရောင်ကုလားထိုင်ပေါ်တွင် ထိုင်နေသော ဟေမာမျိုးမြင့်၏ ဆံထုံးတန်ဆာကို ထက်လှိုင်ဝင်း ဖွဖွ ပြင်ဆင်ပေးနေပုံ",
    },
  },
  heritageFacing: {
    id: "1b8a0722",
    alt: {
      en: "Full-length portrait of the couple facing each other beside golden curtains and candelabras.",
      my: "ရွှေရောင်လိုက်ကာနှင့် ဖယောင်းတိုင်ခုံများအနီးတွင် မျက်နှာချင်းဆိုင် ရပ်နေသော သတို့သားနှင့် သတို့သမီး",
    },
  },
  heritageSideBySide: {
    id: "1b8a0729",
    alt: {
      en: "The couple side by side in embroidered crimson and gold, Htet Hlaing Win wearing a golden gaung baung, with candlelight behind them.",
      my: "ရွှေရောင်ခေါင်းပေါင်းနှင့် ပန်းထိုးဝတ်စုံများဖြင့် ဘေးချင်းယှဉ် ရပ်နေသော သတို့သားနှင့် သတို့သမီး၊ နောက်ခံတွင် ဖယောင်းတိုင်မီးရောင်",
    },
    focus: "50% 18%",
  },
  heritageClose: {
    id: "1b8a0730",
    alt: {
      en: "Htet Hlaing Win leaning close to Haymar, who smiles with her eyes closed while holding a golden bouquet.",
      my: "ရွှေရောင်ပန်းစည်း ကိုင်ကာ မျက်လုံးမှိတ်၍ ပြုံးနေသော ဟေမာမျိုးမြင့်အနားသို့ ထက်လှိုင်ဝင်း ကပ်ယှဉ်နေပုံ",
    },
    focus: "50% 15%",
  },
  heritageWindowRoom: {
    id: "1b8a0739",
    alt: {
      en: "The couple sharing a quiet moment by tall windows in an antique room with a golden gramophone.",
      my: "ရှေးဟန်အခန်းရှိ ပြတင်းပေါက်ကြီးများအနီး ရွှေရောင်ဓာတ်စက်ဘေးတွင် အတူရှိနေသော သတို့သားနှင့် သတို့သမီး",
    },
    focus: "50% 15%",
  },
  heritageTallWindow: {
    id: "1b8a0743",
    alt: {
      en: "Full-length portrait of the couple standing together by a tall window in the heritage room.",
      my: "မြင့်မားသော ပြတင်းပေါက်အနီးတွင် ရိုးရာဝတ်စုံဖြင့် အတူရပ်နေသော သတို့သားနှင့် သတို့သမီး",
    },
  },
  heritageArchedWindow: {
    id: "1b8a0747",
    alt: {
      en: "The couple in a tender embrace before a bright arched window.",
      my: "အလင်းရောင် ဖြာနေသော ခုံးပြတင်းပေါက်ရှေ့တွင် ပွေ့ဖက်ထားသော သတို့သားနှင့် သတို့သမီး",
    },
  },
  heritageFlowers: {
    id: "1b8a0756",
    alt: {
      en: "Haymar and Htet Hlaing Win in traditional attire, surrounded by white chrysanthemums and draped ivory silk.",
      my: "ဖြူဖွေးသော ပန်းများနှင့် ပိုးထည်လိုက်ကာများကြားတွင် ရိုးရာဝတ်စုံဖြင့် သတို့သမီးနှင့် သတို့သား",
    },
  },

  /* Session 2 — ivory lace gown & pale grey suit, bright studio */
  bridalHoldingHands: {
    id: "1b8a0765",
    alt: {
      en: "Full-length portrait of Haymar in a lace ball gown and Htet Hlaing Win in a pale grey suit, holding hands among white flowers.",
      my: "လေ့စ်ဂါဝန်ဖြူ ဝတ်ဆင်ထားသော ဟေမာမျိုးမြင့်နှင့် မီးခိုးနုရောင် ဝတ်စုံ ဝတ်ထားသော ထက်လှိုင်ဝင်း လက်တွဲရပ်နေပုံ",
    },
  },
  bridalRing: {
    id: "1b8a0774",
    alt: {
      en: "Haymar smiling as she shows her ring, while Htet Hlaing Win raises a bouquet behind her.",
      my: "လက်စွပ်ကို ပြုံးရွှင်စွာ ပြသနေသော ဟေမာမျိုးမြင့်နှင့် နောက်မှ ပန်းစည်းကို မြှောက်ကိုင်ထားသော ထက်လှိုင်ဝင်း",
    },
  },
  bridalHeart: {
    id: "1b8a0775",
    alt: {
      en: "The couple smiling side by side, Haymar shaping a heart with her hands.",
      my: "လက်ဖြင့် နှလုံးသားပုံ ပြုလုပ်ထားသော ဟေမာမျိုးမြင့်နှင့် ဘေးတွင် ပြုံးရွှင်နေသော ထက်လှိုင်ဝင်း",
    },
  },
  bridalEmbrace: {
    id: "1b8a0776",
    alt: {
      en: "The couple in a joyful embrace, Haymar holding a small bouquet in her flowing white gown.",
      my: "ဂါဝန်ဖြူဖြင့် ပန်းစည်းလေး ကိုင်ကာ ပျော်ရွှင်စွာ ပွေ့ဖက်ထားသော သတို့သမီးနှင့် သတို့သား",
    },
  },
  bridalFromBehind: {
    id: "1b8a0779",
    alt: {
      en: "Htet Hlaing Win embracing Haymar from behind as she holds a bouquet of lily of the valley.",
      my: "ပန်းစည်း ကိုင်ထားသော ဟေမာမျိုးမြင့်ကို နောက်မှ ဖက်ထားသော ထက်လှိုင်ဝင်း",
    },
  },
  bridalCloseUp: {
    id: "1b8a0780",
    alt: {
      en: "Close portrait of the couple smiling, Haymar wearing a delicate tiara.",
      my: "သရဖူလေး ဆောင်းထားသော ဟေမာမျိုးမြင့်နှင့် ထက်လှိုင်ဝင်းတို့ ပြုံးရွှင်နေသော အနီးကပ်ပုံ",
    },
  },
  bridePortrait: {
    id: "1b8a0786",
    alt: {
      en: "Haymar Myo Myint in a long-sleeved lace ball gown and tiara.",
      my: "လက်ရှည်လေ့စ်ဂါဝန်နှင့် သရဖူ ဆင်ယင်ထားသော ဟေမာမျိုးမြင့်",
    },
  },
  groomPortrait: {
    id: "1b8a0788",
    alt: {
      en: "Htet Hlaing Win in a pale grey double-breasted suit.",
      my: "မီးခိုးနုရောင် ဝတ်စုံဖြင့် ထက်လှိုင်ဝင်း",
    },
  },
  bridalReaching: {
    id: "1b8a0790",
    alt: {
      en: "Htet Hlaing Win and Haymar reaching for each other's hands in soft window light.",
      my: "နူးညံ့သော အလင်းရောင်အောက်တွင် လက်ချင်း ဆက်ကိုင်နေသော သတို့သားနှင့် သတို့သမီး",
    },
  },
  bridalSunlit: {
    id: "1b8a0802",
    alt: {
      en: "The couple close together in a sunlit studio, Haymar holding a white bouquet.",
      my: "နေရောင်ဖြာသော စတူဒီယိုတွင် ပန်းစည်းဖြူ ကိုင်ကာ ကပ်ယှဉ် ရပ်နေသော သတို့သမီးနှင့် သတို့သား",
    },
  },
  bridalVeil: {
    id: "1b8a0808",
    alt: {
      en: "Haymar in her veil and long-trained gown, embraced by Htet Hlaing Win in a sunlit studio.",
      my: "မင်္ဂလာပဝါနှင့် ဂါဝန်ရှည် ဝတ်ဆင်ထားသော ဟေမာမျိုးမြင့်ကို ထက်လှိုင်ဝင်း ပွေ့ဖက်ထားပုံ",
    },
  },
  bridalGreeneryTender: {
    id: "1b8a0810",
    alt: {
      en: "The couple sharing a tender moment beside cascading greenery and candles.",
      my: "စိမ်းလန်းသော အပင်များနှင့် ဖယောင်းတိုင်များအနီး ချစ်ခင်စွာ အတူရှိနေသော သတို့သားနှင့် သတို့သမီး",
    },
  },
  bridalGreenerySmile: {
    id: "1b8a0816",
    alt: {
      en: "The couple smiling among cascading greenery, Haymar holding a bouquet of lily of the valley.",
      my: "စိမ်းလန်းသော အပင်များကြားတွင် ပန်းစည်း ကိုင်ကာ ပြုံးရွှင်နေသော သတို့သမီးနှင့် သတို့သား",
    },
  },

  /* Session 3 — pink & maroon traditional attire, gilded carved mural */
  giltSeatedStanding: {
    id: "1b8a0840",
    alt: {
      en: "Haymar seated on a gilded bench and Htet Hlaing Win standing, both in pink and maroon traditional attire, before a golden carved mural.",
      my: "ရွှေရောင် ပန်းပုနံရံရှေ့တွင် ပန်းရောင်နှင့် နီညိုရောင် ရိုးရာဝတ်စုံ ဝတ်ဆင်ထားသော သတို့သမီးနှင့် သတို့သား",
    },
  },
  giltOfferingHand: {
    id: "1b8a0841",
    alt: {
      en: "Htet Hlaing Win offering his hand to Haymar, seated on a gilded bench among golden ornaments.",
      my: "ရွှေရောင် အဆင်တန်ဆာများကြားတွင် ထိုင်နေသော ဟေမာမျိုးမြင့်ကို ထက်လှိုင်ဝင်း လက်ကမ်းပေးနေပုံ",
    },
  },
  giltReclining: {
    id: "1b8a0843",
    alt: {
      en: "The couple reclining together, Haymar holding a woven fan and Htet Hlaing Win an oil lantern.",
      my: "ယပ်တောင် ကိုင်ထားသော ဟေမာမျိုးမြင့်နှင့် မီးအိမ် ကိုင်ထားသော ထက်လှိုင်ဝင်း အတူ ထိုင်နေပုံ",
    },
  },
  giltGaze: {
    id: "1b8a0847",
    alt: {
      en: "Htet Hlaing Win gently touching Haymar's chin as she gazes up at him.",
      my: "ဟေမာမျိုးမြင့်၏ မေးဖျားကို ထက်လှိုင်ဝင်း ဖွဖွ ကိုင်ထားပြီး သူမက မော့ကြည့်နေပုံ",
    },
  },
  giltLantern: {
    id: "1b8a0856",
    alt: {
      en: "Htet Hlaing Win leaning in toward Haymar, a glowing lantern between them.",
      my: "မီးအိမ်လေး၏ အလင်းရောင်ကြားတွင် ဟေမာမျိုးမြင့်ဆီသို့ ကိုင်းညွတ်နေသော ထက်လှိုင်ဝင်း",
    },
  },
  giltParasolCouple: {
    id: "1b8a0864",
    alt: {
      en: "The couple standing before the golden mural, Haymar holding a red parasol.",
      my: "ရွှေရောင်နံရံရှေ့တွင် ထီးနီ ကိုင်ထားသော ဟေမာမျိုးမြင့်နှင့် ထက်လှိုင်ဝင်း",
    },
  },
  giltParasolBride: {
    id: "1b8a0869",
    alt: {
      en: "Haymar smiling beneath a red parasol among gilded ornaments.",
      my: "ရွှေရောင် အဆင်တန်ဆာများကြားတွင် ထီးနီအောက်မှ ပြုံးနေသော ဟေမာမျိုးမြင့်",
    },
  },
  giltGroom: {
    id: "1b8a0874",
    alt: {
      en: "Htet Hlaing Win in pink traditional attire before the golden carved mural.",
      my: "ရွှေရောင် ပန်းပုနံရံရှေ့တွင် ပန်းရောင် ရိုးရာဝတ်စုံဖြင့် ထက်လှိုင်ဝင်း",
    },
  },
  giltSilhouette: {
    id: "1b8a0877",
    alt: {
      en: "Silhouette of the couple face to face, with an inset spotlight of them beneath a red parasol.",
      my: "မျက်နှာချင်းဆိုင်နေသော အရိပ်ပုံနှင့် ထီးနီအောက်ရှိ သတို့သားနှင့် သတို့သမီး",
    },
  },
  giltRespect: {
    id: "1b8a0888",
    alt: {
      en: "The couple seated with palms pressed together in respect, before a golden carved backdrop and traditional offerings.",
      my: "ရွှေရောင်နောက်ခံရှေ့တွင် ရိုးရာ ကန်တော့ပွဲများနှင့်အတူ လက်အုပ်ချီ ထိုင်နေသော သတို့သားနှင့် သတို့သမီး",
    },
  },
} as const satisfies Record<string, GalleryPhoto>;

/* ── Site data ────────────────────────────────────────────────────────────── */

export const wedding = {
  couple: { bride, groom },

  portraits: [
    {
      role: "bride",
      roleLabel: { en: "The Bride", my: "သတို့သမီး" },
      photo: p.bridePortrait,
      parents: {
        label: { en: "Daughter of", my: "တို့၏ သမီး" },
        father: { en: "U Myo Myint Khaing", my: "ဦးမျိုးမြင့်ခိုင်" },
        mother: { en: "Daw Kyi Kyi Hlaing", my: "ဒေါ်ကြည်ကြည်လှိုင်" },
      },
    },
    {
      role: "groom",
      roleLabel: { en: "The Groom", my: "သတို့သား" },
      photo: p.groomPortrait,
      parents: {
        label: { en: "Son of", my: "တို့၏ သား" },
        father: { en: "U Han Win Aung", my: "ဦးဟန်ဝင်းအောင်" },
        mother: { en: "Daw Thida Tint", my: "ဒေါ်သီတာတင့်" },
      },
    },
  ],

  invitation: {
    en: "Together with our families, we joyfully request the honour of your presence at our wedding ceremony.",
    my: "ကျွန်ုပ်တို့နှစ်ဦး၏ မင်္ဂလာအခမ်းအနားသို့ ကြွရောက်ချီးမြှင့်ပေးပါရန် မိသားစုများနှင့်အတူ လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်။",
  },

  blessing: {
    en: "With the blessings of our parents, two hearts begin one journey — and it would mean the world to share it with you.",
    my: "မိဘနှစ်ပါး၏ ကောင်းချီးမင်္ဂလာဖြင့် နှလုံးသားနှစ်ခု ဘဝခရီးတစ်ခုတည်းကို စတင်ပါတော့မည်။ ထိုမင်္ဂလာအစကို သင်နှင့်အတူ ဆင်နွှဲလိုပါသည်။",
  },

  countdownTarget: CEREMONY_START,

  heroDate: { en: "30 · 12 · 2026", my: "၃၀ · ၁၂ · ၂၀၂၆" },

  events: [
    {
      id: "wedding-ceremony",
      title: { en: "Wedding Ceremony", my: "မင်္ဂလာအခမ်းအနား" },
      start: CEREMONY_START,
      end: CEREMONY_END,
      date: {
        en: "Wednesday, 30 December 2026",
        my: "၂၀၂၆ ခုနှစ်၊ ဒီဇင်ဘာလ ၃၀ ရက်၊ ဗုဒ္ဓဟူးနေ့",
      },
      time: {
        en: "8:00 AM – 11:00 AM (Myanmar Time)",
        my: "နံနက် ၈:၀၀ နာရီမှ ၁၁:၀၀ နာရီအထိ (မြန်မာစံတော်ချိန်)",
      },
      venue: {
        name: { en: "Aung Thukha Wedding Hall", my: "အောင်သုခမင်္ဂလာခန်းမ" },
        address: {
          en: "State Home for the Aged, Loikaw",
          my: "ပြည်နယ်ဘိုးဘွားရိပ်သာ၊ လွိုင်ကော်မြို့။",
        },
        mapUrl: MAP_URL,
      },
    },
  ],

  hero: {
    portrait: p.heritageClose,
    landscape: p.heritageWindowRoom,
  },

  gallery: [
    {
      id: "heritage",
      title: { en: "Candlelit Heritage", my: "ရှမ်းရိုးရာ ဝတ်စုံ" },
      photos: [
        p.heritageSideBySide,
        p.heritageClose,
        p.heritageHairOrnament,
        p.heritageStandingSeated,
        p.heritageWindowRoom,
        p.heritageFacing,
        p.heritageTallWindow,
        p.heritageArchedWindow,
        p.heritageFlowers,
      ],
    },
    {
      id: "bridal",
      title: { en: "Ivory Romance", my: "အနောက်တိုင်း ဝတ်စုံ" },
      photos: [
        p.bridalCloseUp,
        p.bridalHoldingHands,
        p.bridalRing,
        p.bridalHeart,
        p.bridalEmbrace,
        p.bridalFromBehind,
        p.bridalSunlit,
        p.bridePortrait,
        p.groomPortrait,
        p.bridalVeil,
        p.bridalReaching,
        p.bridalGreeneryTender,
        p.bridalGreenerySmile,
      ],
    },
    {
      id: "gilded",
      title: { en: "Gilded Traditions", my: "ရိုးရာ ယဉ်ကျေးမှု ဝတ်စုံ" },
      photos: [
        p.giltSeatedStanding,
        p.giltGaze,
        p.giltLantern,
        p.giltOfferingHand,
        p.giltReclining,
        p.giltSilhouette,
        p.giltParasolCouple,
        p.giltParasolBride,
        p.giltGroom,
        p.giltRespect,
      ],
    },
  ],

  nav: [
    { href: "#invitation", label: { en: "Invitation", my: "ဖိတ်ကြားလွှာ" } },
    { href: "#countdown", label: { en: "Countdown", my: "ရက်ရေတွက်" } },
    { href: "#ceremony", label: { en: "Ceremony", my: "အခမ်းအနား" } },
    { href: "#gallery", label: { en: "Gallery", my: "ဓာတ်ပုံများ" } },
  ],

  ui: {
    skipToContent: { en: "Skip to main content", my: "အဓိကအကြောင်းအရာသို့ ကျော်သွားရန်" },
    languageSwitch: { en: "မြန်မာ", my: "English" },
    languageSwitchLabel: {
      en: "View this invitation in Myanmar",
      my: "ဤဖိတ်စာကို အင်္ဂလိပ်ဘာသာဖြင့် ကြည့်ရန်",
    },
    heroEyebrow: { en: "Together with their families", my: "မင်္ဂလာ ဖိတ်ကြားလွှာ" },
    scrollCue: { en: "Scroll to the invitation", my: "ဖိတ်ကြားလွှာသို့" },
    invitationEyebrow: { en: "You are invited", my: "လေးစားစွာ ဖိတ်ကြားအပ်ပါသည်" },
    invitationTitle: { en: "Our Wedding Invitation", my: "မင်္ဂလာ ဖိတ်ကြားလွှာ" },
    countdownEyebrow: { en: "Until we say “I do”", my: "မင်္ဂလာနေ့ ရောက်ရန်" },
    countdownTitle: { en: "Counting Down to Our Day", my: "မင်္ဂလာနေ့သို့ ရက်ရေတွက်ခြင်း" },
    countdownUnits: {
      en: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
      my: { days: "ရက်", hours: "နာရီ", minutes: "မိနစ်", seconds: "စက္ကန့်" },
    },
    countdownCompleteTitle: {
      en: "Our wedding day is here",
      my: "မင်္ဂလာနေ့ ရောက်ရှိလာပါပြီ",
    },
    countdownCompleteBody: {
      en: "Thank you for celebrating this blessed day with us.",
      my: "ဤမင်္ဂလာနေ့ကို အတူတကွ ဆင်နွှဲပေးသည့်အတွက် ကျေးဇူးအထူးတင်ပါသည်။",
    },
    ceremonyEyebrow: { en: "Save the date", my: "နေ့ရက်ကို မှတ်သားထားပါ" },
    ceremonyTitle: { en: "The Wedding Day", my: "မင်္ဂလာနေ့" },
    dateLabel: { en: "Date", my: "နေ့စွဲ" },
    timeLabel: { en: "Time", my: "အချိန်" },
    venueLabel: { en: "Venue", my: "နေရာ" },
    timeZoneNote: { en: "In your local time:", my: "သင့်ဒေသစံတော်ချိန်ဖြင့် —" },
    viewMap: { en: "Open in Google Maps", my: "Google Maps တွင် ကြည့်ရန်" },
    addToCalendar: { en: "Add to Google Calendar", my: "Google Calendar သို့ ထည့်ရန်" },
    downloadIcs: { en: "Apple / Outlook (.ics)", my: "Apple / Outlook (.ics)" },
    galleryEyebrow: { en: "Pre-wedding portraits", my: "မင်္ဂလာဓာတ်ပုံများ" },
    galleryTitle: { en: "Our Gallery", my: "ဓာတ်ပုံ ပြခန်း" },
    openPhoto: { en: "Open photo", my: "ဓာတ်ပုံကို ဖွင့်ရန်" },
    lightboxLabel: { en: "Photo viewer", my: "ဓာတ်ပုံ ကြည့်ရှုရန်" },
    close: { en: "Close photo viewer", my: "ပိတ်ရန်" },
    previous: { en: "Previous photo", my: "ယခင် ဓာတ်ပုံ" },
    next: { en: "Next photo", my: "နောက် ဓာတ်ပုံ" },
    footerThanks: {
      en: "With love and gratitude",
      my: "ချစ်ခြင်းမေတ္တာနှင့် ကျေးဇူးတင်ခြင်းများစွာဖြင့်",
    },
    backToTop: { en: "Back to top", my: "အပေါ်သို့" },
  },

  site: {
    title: {
      en: "Haymar & Htet Hlaing Win — Wedding Invitation · 30.12.2026",
      my: "ဟေမာမျိုးမြင့် နှင့် ထက်လှိုင်ဝင်း — မင်္ဂလာဖိတ်ကြားလွှာ",
    },
    description: {
      en: "Join Haymar Myo Myint and Htet Hlaing Win for their wedding ceremony on 30 December 2026 at Aung Thukha Wedding Hall, Loikaw.",
      my: "၂၀၂၆ ခုနှစ်၊ ဒီဇင်ဘာလ ၃၀ ရက်နေ့တွင် လွိုင်ကော်မြို့၊ အောင်သုခမင်္ဂလာခန်းမ၌ ကျင်းပမည့် ဟေမာမျိုးမြင့်နှင့် ထက်လှိုင်ဝင်းတို့၏ မင်္ဂလာအခမ်းအနား",
    },
    /** TODO(owner): set to the production URL once deployed (used for link previews). */
    url: "",
  },
} as const satisfies WeddingData;
