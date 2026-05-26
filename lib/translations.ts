export type LanguageCode = "en" | "ur" | "ps" | "pa" | "hko";

export type Translation = {
  languageName: string;
  shortName: string;
  dir: "ltr" | "rtl";
  brand: {
    name: string;
    logoMark: string;
    owner: string;
    city: string;
    country: string;
    phoneDisplay: string;
    email: string;
    officeAddress: string;
  };
  meta: {
    title: string;
    description: string;
  };
  nav: Array<{ label: string; href: string }>;
  common: {
    whatsapp: string;
    viewProperties: string;
    contactOnWhatsApp: string;
    priceOnCall: string;
    area: string;
    whatsappInquiry: string;
  };
  whatsappMessages: {
    general: string;
    property: (propertyTitle: string) => string;
    form: (fields: {
      name: string;
      phone: string;
      propertyType: string;
      message: string;
    }) => string;
  };
  hero: {
    imageAlt: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    ownerEyebrow: string;
    ownerCopy: string;
    propertyTypes: string;
    localAreas: string;
  };
  about: {
    imageAlt: string;
    eyebrow: string;
    title: string;
    copy: string;
    highlights: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    copy: string;
    items: string[];
    itemCopy: string;
  };
  properties: {
    eyebrow: string;
    title: string;
    copy: string;
    items: Array<{
      title: string;
      location: string;
      area: string;
      description: string;
    }>;
  };
  reasons: {
    eyebrow: string;
    title: string;
    items: string[];
  };
  areas: {
    eyebrow: string;
    title: string;
    items: string[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    imageAlt: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    copy: string;
    details: {
      name: string;
      phone: string;
      email: string;
      office: string;
    };
    mapTitle: string;
    mapCopy: string;
    form: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      propertyType: string;
      propertyTypes: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      note: string;
    };
  };
  footer: {
    copy: string;
    copyrightPrefix: string;
    rights: string;
  };
};

export const languageOptions: Array<{
  code: LanguageCode;
  label: string;
}> = [
  { code: "en", label: "English" },
  { code: "ur", label: "اردو" },
  { code: "ps", label: "پښتو" },
  { code: "pa", label: "پنجابی" },
  { code: "hko", label: "ہندکو" }
];

const brandEnglish = {
  name: "Rana Estates Abbottabad",
  logoMark: "RE",
  owner: "Rana Aqeel Zafar",
  city: "Abbottabad",
  country: "Pakistan",
  phoneDisplay: "Phone/WhatsApp will be added soon",
  email: "Email will be added soon",
  officeAddress: "Office address will be added soon"
};

// Review Hindko translation with a native Abbottabad/Hindko speaker before publishing.
export const translations: Record<LanguageCode, Translation> = {
  en: {
    languageName: "English",
    shortName: "EN",
    dir: "ltr",
    brand: brandEnglish,
    meta: {
      title: "Rana Estates Abbottabad | Trusted Property Dealer in Abbottabad",
      description:
        "Premium real estate services for plots, houses, commercial property and land investment in Abbottabad, Pakistan."
    },
    nav: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Properties", href: "#properties" },
      { label: "Services", href: "#services" },
      { label: "Areas", href: "#areas" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact", href: "#contact" }
    ],
    common: {
      whatsapp: "WhatsApp",
      viewProperties: "View Properties",
      contactOnWhatsApp: "Contact on WhatsApp",
      priceOnCall: "Price on call",
      area: "Area",
      whatsappInquiry: "WhatsApp Inquiry"
    },
    whatsappMessages: {
      general:
        "Hello Rana Estates Abbottabad, I am interested in your property services in Abbottabad.",
      property: (propertyTitle) =>
        `Hello Rana Estates Abbottabad, I am interested in: ${propertyTitle}. Please send me more details.`,
      form: ({ name, phone, propertyType, message }) =>
        `Hello Rana Estates Abbottabad, I want to submit a property inquiry.\nName: ${name}\nPhone: ${phone}\nProperty type: ${propertyType}\nMessage: ${message}`
    },
    hero: {
      imageAlt: "Luxury property with mountain-inspired setting",
      eyebrow: "Property consulting in Abbottabad, Pakistan",
      title: "Trusted Property Dealer in Abbottabad",
      subtitle:
        "Buy, sell and invest in plots, houses, commercial property and land with confidence.",
      ownerEyebrow: "Owner",
      ownerCopy:
        "Honest property guidance, site visit support and local market knowledge for buyers, sellers and investors.",
      propertyTypes: "Property types",
      localAreas: "Local areas"
    },
    about: {
      imageAlt: "Modern real estate interior",
      eyebrow: "About",
      title: "Personal guidance for serious property decisions.",
      copy:
        "Rana Aqeel Zafar is a trusted local property consultant in Abbottabad, helping buyers, sellers and investors with honest guidance, verified options and local market knowledge.",
      highlights: [
        "Verified options",
        "Local knowledge",
        "Site visits",
        "Clear communication"
      ]
    },
    services: {
      eyebrow: "Services",
      title: "Real estate support from search to settlement",
      copy:
        "Elegant, practical property services for families, investors and business owners in Abbottabad.",
      items: [
        "Property Buying",
        "Property Selling",
        "Residential Plots",
        "Houses & Villas",
        "Commercial Property",
        "Land Investment",
        "Rental Support",
        "Documentation Guidance"
      ],
      itemCopy:
        "Focused advice, local insight and clear next steps for each property requirement."
    },
    properties: {
      eyebrow: "Featured Properties",
      title: "Sample listings ready for owner review",
      copy:
        "These static placeholders make the site ready now, while staying easy to replace with live listings later.",
      items: [
        {
          title: "5 Marla Plot in Abbottabad",
          location: "Mandian, Abbottabad",
          area: "5 Marla",
          description:
            "A practical residential plot option near local facilities, suitable for building a family home."
        },
        {
          title: "10 Marla House for Sale",
          location: "Abbottabad Cantt",
          area: "10 Marla",
          description:
            "Elegant family house sample listing with spacious planning and a refined residential feel."
        },
        {
          title: "1 Kanal Residential Plot",
          location: "Township, Abbottabad",
          area: "1 Kanal",
          description:
            "Premium residential land placeholder for buyers planning a larger private residence."
        },
        {
          title: "Commercial Shop",
          location: "Mansehra Road",
          area: "Commercial Unit",
          description:
            "Sample commercial opportunity positioned for visibility, footfall and long-term value."
        },
        {
          title: "Farmhouse Land near Abbottabad",
          location: "Qalandarabad",
          area: "Land Parcel",
          description:
            "Scenic land option for farmhouse concepts, weekend retreats or future investment planning."
        },
        {
          title: "Investment Plot near Main Road",
          location: "Supply, Abbottabad",
          area: "Investment Plot",
          description:
            "Road-access plot placeholder created for investors seeking a strong local location."
        }
      ]
    },
    reasons: {
      eyebrow: "Why Choose Us",
      title: "A local partner for confident decisions",
      items: [
        "Local Abbottabad expertise",
        "Transparent dealing",
        "Verified listings",
        "Site visit support",
        "Fast buyer/seller matching",
        "Professional documentation guidance"
      ]
    },
    areas: {
      eyebrow: "Areas We Cover",
      title: "Abbottabad neighborhoods and nearby investment pockets.",
      items: [
        "Abbottabad Cantt",
        "Mandian",
        "Jhangi",
        "Mansehra Road",
        "PMA Road",
        "Supply",
        "Salhad",
        "Nawan Shehr",
        "Qalandarabad",
        "Township",
        "Abbottabad Heights"
      ]
    },
    gallery: {
      eyebrow: "Gallery",
      title: "A refined visual feel for homes, land and mountain city living",
      imageAlt: "Real estate gallery"
    },
    contact: {
      eyebrow: "Contact",
      title: "Speak with Rana Aqeel Zafar",
      copy:
        "Share your property requirement and the team can follow up with suitable buying, selling or investment options.",
      details: {
        name: "Name",
        phone: "Phone/WhatsApp",
        email: "Email",
        office: "Office"
      },
      mapTitle: "Google Map Placeholder",
      mapCopy: "Office location embed can be added after the address is final.",
      form: {
        name: "Name",
        namePlaceholder: "Your name",
        phone: "Phone",
        phonePlaceholder: "Your phone",
        propertyType: "Property type",
        propertyTypes: [
          "Plot",
          "House",
          "Commercial Property",
          "Land Investment",
          "Rental"
        ],
        message: "Message",
        messagePlaceholder: "Tell us what you are looking for",
        submit: "Submit Inquiry",
        note: "Form UI only. Backend or email delivery can be connected later."
      }
    },
    footer: {
      copy: "Professional real estate services in Abbottabad, Pakistan.",
      copyrightPrefix: "Copyright",
      rights: "All rights reserved."
    }
  },
  ur: {
    languageName: "Urdu",
    shortName: "اردو",
    dir: "rtl",
    brand: {
      name: "رانا اسٹیٹس ایبٹ آباد",
      logoMark: "RE",
      owner: "رانا عقیل ظفر",
      city: "ایبٹ آباد",
      country: "پاکستان",
      phoneDisplay: "فون/واٹس ایپ جلد شامل کیا جائے گا",
      email: "ای میل جلد شامل کی جائے گی",
      officeAddress: "دفتر کا پتہ جلد شامل کیا جائے گا"
    },
    meta: {
      title: "رانا اسٹیٹس ایبٹ آباد | ایبٹ آباد میں قابل اعتماد پراپرٹی ڈیلر",
      description:
        "ایبٹ آباد، پاکستان میں پلاٹس، گھروں، کمرشل پراپرٹی اور زمین کی سرمایہ کاری کے لیے پریمیم رئیل اسٹیٹ خدمات۔"
    },
    nav: [
      { label: "ہوم", href: "#home" },
      { label: "تعارف", href: "#about" },
      { label: "پراپرٹیز", href: "#properties" },
      { label: "خدمات", href: "#services" },
      { label: "علاقے", href: "#areas" },
      { label: "گیلری", href: "#gallery" },
      { label: "رابطہ", href: "#contact" }
    ],
    common: {
      whatsapp: "واٹس ایپ",
      viewProperties: "پراپرٹیز دیکھیں",
      contactOnWhatsApp: "واٹس ایپ پر رابطہ کریں",
      priceOnCall: "قیمت کال پر",
      area: "رقبہ",
      whatsappInquiry: "واٹس ایپ انکوائری"
    },
    whatsappMessages: {
      general:
        "Hello Rana Estates Abbottabad, I am interested in your property services in Abbottabad.",
      property: (propertyTitle) =>
        `Hello Rana Estates Abbottabad, I am interested in: ${propertyTitle}. Please send me more details.`,
      form: ({ name, phone, propertyType, message }) =>
        `Hello Rana Estates Abbottabad, I want to submit a property inquiry.\nName: ${name}\nPhone: ${phone}\nProperty type: ${propertyType}\nMessage: ${message}`
    },
    hero: {
      imageAlt: "پہاڑی ماحول کے ساتھ خوبصورت لگژری پراپرٹی",
      eyebrow: "ایبٹ آباد، پاکستان میں پراپرٹی مشاورت",
      title: "ایبٹ آباد میں قابل اعتماد پراپرٹی ڈیلر",
      subtitle:
        "پلاٹس، گھروں، کمرشل پراپرٹی اور زمین کی خرید، فروخت اور سرمایہ کاری اعتماد کے ساتھ کریں۔",
      ownerEyebrow: "مالک",
      ownerCopy:
        "خریداروں، فروخت کنندگان اور سرمایہ کاروں کے لیے دیانت دار رہنمائی، سائٹ وزٹ سپورٹ اور مقامی مارکیٹ کا علم۔",
      propertyTypes: "پراپرٹی اقسام",
      localAreas: "مقامی علاقے"
    },
    about: {
      imageAlt: "جدید رئیل اسٹیٹ اندرونی منظر",
      eyebrow: "تعارف",
      title: "اہم پراپرٹی فیصلوں کے لیے ذاتی رہنمائی۔",
      copy:
        "رانا عقیل ظفر ایبٹ آباد کے قابل اعتماد مقامی پراپرٹی کنسلٹنٹ ہیں، جو خریداروں، فروخت کنندگان اور سرمایہ کاروں کو دیانت دار رہنمائی، تصدیق شدہ آپشنز اور مقامی مارکیٹ کے علم کے ساتھ مدد فراہم کرتے ہیں۔",
      highlights: [
        "تصدیق شدہ آپشنز",
        "مقامی معلومات",
        "سائٹ وزٹس",
        "واضح رابطہ"
      ]
    },
    services: {
      eyebrow: "خدمات",
      title: "تلاش سے تکمیل تک رئیل اسٹیٹ سپورٹ",
      copy:
        "ایبٹ آباد میں خاندانوں، سرمایہ کاروں اور کاروباری مالکان کے لیے باوقار اور عملی پراپرٹی خدمات۔",
      items: [
        "پراپرٹی خریداری",
        "پراپرٹی فروخت",
        "رہائشی پلاٹس",
        "گھر اور ولاز",
        "کمرشل پراپرٹی",
        "زمین میں سرمایہ کاری",
        "رینٹل سپورٹ",
        "دستاویزات کی رہنمائی"
      ],
      itemCopy:
        "ہر پراپرٹی ضرورت کے لیے focused advice، مقامی بصیرت اور واضح اگلے اقدامات۔"
    },
    properties: {
      eyebrow: "نمایاں پراپرٹیز",
      title: "مالک کے جائزے کے لیے تیار نمونہ لسٹنگز",
      copy:
        "یہ جامد پلیس ہولڈرز ویب سائٹ کو ابھی تیار بناتے ہیں، جبکہ بعد میں لائیو لسٹنگز سے بدلنا آسان رہتا ہے۔",
      items: [
        {
          title: "ایبٹ آباد میں 5 مرلہ پلاٹ",
          location: "منڈیاں، ایبٹ آباد",
          area: "5 مرلہ",
          description:
            "مقامی سہولیات کے قریب ایک عملی رہائشی پلاٹ، فیملی گھر بنانے کے لیے موزوں۔"
        },
        {
          title: "10 مرلہ گھر برائے فروخت",
          location: "ایبٹ آباد کینٹ",
          area: "10 مرلہ",
          description:
            "کشادہ پلاننگ اور نفیس رہائشی احساس کے ساتھ ایک خوبصورت فیملی گھر کی نمونہ لسٹنگ۔"
        },
        {
          title: "1 کنال رہائشی پلاٹ",
          location: "ٹاؤن شپ، ایبٹ آباد",
          area: "1 کنال",
          description:
            "بڑے ذاتی گھر کی منصوبہ بندی کرنے والے خریداروں کے لیے پریمیم رہائشی زمین کا پلیس ہولڈر۔"
        },
        {
          title: "کمرشل دکان",
          location: "مانسہرہ روڈ",
          area: "کمرشل یونٹ",
          description:
            "نمایاں مقام، آمدورفت اور طویل مدتی قدر کے لیے تیار نمونہ کمرشل موقع۔"
        },
        {
          title: "ایبٹ آباد کے قریب فارم ہاؤس زمین",
          location: "قلندر آباد",
          area: "زمین کا ٹکڑا",
          description:
            "فارم ہاؤس، ویک اینڈ ریٹریٹ یا مستقبل کی سرمایہ کاری کے لیے خوبصورت زمینی آپشن۔"
        },
        {
          title: "مین روڈ کے قریب سرمایہ کاری پلاٹ",
          location: "سپلائی، ایبٹ آباد",
          area: "سرمایہ کاری پلاٹ",
          description:
            "مقامی مضبوط لوکیشن کے خواہشمند سرمایہ کاروں کے لیے روڈ ایکسس پلاٹ پلیس ہولڈر۔"
        }
      ]
    },
    reasons: {
      eyebrow: "ہمیں کیوں منتخب کریں",
      title: "پراعتماد فیصلوں کے لیے مقامی پارٹنر",
      items: [
        "ایبٹ آباد کی مقامی مہارت",
        "شفاف ڈیلنگ",
        "تصدیق شدہ لسٹنگز",
        "سائٹ وزٹ سپورٹ",
        "تیز buyer/seller matching",
        "پیشہ ورانہ دستاویزی رہنمائی"
      ]
    },
    areas: {
      eyebrow: "ہمارے علاقے",
      title: "ایبٹ آباد کے محلے اور قریبی سرمایہ کاری مقامات۔",
      items: [
        "ایبٹ آباد کینٹ",
        "منڈیاں",
        "جھنگی",
        "مانسہرہ روڈ",
        "پی ایم اے روڈ",
        "سپلائی",
        "سلہڈ",
        "نواں شہر",
        "قلندر آباد",
        "ٹاؤن شپ",
        "ایبٹ آباد ہائٹس"
      ]
    },
    gallery: {
      eyebrow: "گیلری",
      title: "گھروں، زمین اور پہاڑی شہر کی زندگی کے لیے نفیس بصری انداز",
      imageAlt: "رئیل اسٹیٹ گیلری"
    },
    contact: {
      eyebrow: "رابطہ",
      title: "رانا عقیل ظفر سے بات کریں",
      copy:
        "اپنی پراپرٹی کی ضرورت شیئر کریں، ٹیم مناسب خرید، فروخت یا سرمایہ کاری آپشنز کے ساتھ فالو اپ کر سکتی ہے۔",
      details: {
        name: "نام",
        phone: "فون/واٹس ایپ",
        email: "ای میل",
        office: "دفتر"
      },
      mapTitle: "گوگل میپ پلیس ہولڈر",
      mapCopy: "دفتر کا پتہ فائنل ہونے کے بعد لوکیشن ایمبیڈ شامل کیا جا سکتا ہے۔",
      form: {
        name: "نام",
        namePlaceholder: "آپ کا نام",
        phone: "فون",
        phonePlaceholder: "آپ کا فون",
        propertyType: "پراپرٹی کی قسم",
        propertyTypes: ["پلاٹ", "گھر", "کمرشل پراپرٹی", "زمین سرمایہ کاری", "رینٹل"],
        message: "پیغام",
        messagePlaceholder: "بتائیں آپ کیا تلاش کر رہے ہیں",
        submit: "انکوائری بھیجیں",
        note: "فارم صرف UI ہے۔ backend یا email delivery بعد میں جوڑی جا سکتی ہے۔"
      }
    },
    footer: {
      copy: "ایبٹ آباد، پاکستان میں پیشہ ورانہ رئیل اسٹیٹ خدمات۔",
      copyrightPrefix: "کاپی رائٹ",
      rights: "تمام حقوق محفوظ ہیں۔"
    }
  },
  ps: {
    languageName: "Pashto",
    shortName: "پښتو",
    dir: "rtl",
    brand: {
      name: "رانا اسټېټس ایبټ آباد",
      logoMark: "RE",
      owner: "رانا عقیل ظفر",
      city: "ایبټ آباد",
      country: "پاکستان",
      phoneDisplay: "فون/واټس اپ به ژر ورزیات شي",
      email: "ایمیل به ژر ورزیات شي",
      officeAddress: "د دفتر پته به ژر ورزیاته شي"
    },
    meta: {
      title: "رانا اسټېټس ایبټ آباد | په ایبټ آباد کې د باور وړ پراپرټي ډیلر",
      description:
        "په ایبټ آباد، پاکستان کې د پلاټونو، کورونو، تجارتي ملکیت او ځمکې پانګونې لپاره غوره رئیل اسټېټ خدمتونه."
    },
    nav: [
      { label: "کور", href: "#home" },
      { label: "زموږ په اړه", href: "#about" },
      { label: "پراپرټۍ", href: "#properties" },
      { label: "خدمتونه", href: "#services" },
      { label: "سیمې", href: "#areas" },
      { label: "ګیلري", href: "#gallery" },
      { label: "اړیکه", href: "#contact" }
    ],
    common: {
      whatsapp: "واټس اپ",
      viewProperties: "پراپرټۍ وګورئ",
      contactOnWhatsApp: "په واټس اپ اړیکه ونیسئ",
      priceOnCall: "بیه په زنګ",
      area: "رقبه",
      whatsappInquiry: "واټس اپ پوښتنه"
    },
    whatsappMessages: {
      general:
        "Hello Rana Estates Abbottabad, I am interested in your property services in Abbottabad.",
      property: (propertyTitle) =>
        `Hello Rana Estates Abbottabad, I am interested in: ${propertyTitle}. Please send me more details.`,
      form: ({ name, phone, propertyType, message }) =>
        `Hello Rana Estates Abbottabad, I want to submit a property inquiry.\nName: ${name}\nPhone: ${phone}\nProperty type: ${propertyType}\nMessage: ${message}`
    },
    hero: {
      imageAlt: "د غرني چاپېریال سره ښکلې لوکس پراپرټي",
      eyebrow: "په ایبټ آباد، پاکستان کې د پراپرټۍ مشوره",
      title: "په ایبټ آباد کې د باور وړ پراپرټي ډیلر",
      subtitle:
        "پلاټونه، کورونه، تجارتي پراپرټي او ځمکه په باور سره واخلئ، وپلورئ او پانګونه وکړئ.",
      ownerEyebrow: "مالک",
      ownerCopy:
        "د پېرودونکو، پلورونکو او پانګوالو لپاره رښتینې لارښوونه، د ساحې لیدنې ملاتړ او د ځایي بازار پوهه.",
      propertyTypes: "د پراپرټۍ ډولونه",
      localAreas: "ځايي سیمې"
    },
    about: {
      imageAlt: "د عصري رئیل اسټېټ داخلي منظر",
      eyebrow: "زموږ په اړه",
      title: "د مهمو پراپرټي پرېکړو لپاره شخصي لارښوونه.",
      copy:
        "رانا عقیل ظفر په ایبټ آباد کې د باور وړ ځایي پراپرټي مشاور دی، چې پېرودونکو، پلورونکو او پانګوالو ته په رښتینې لارښوونه، تایید شوو انتخابونو او ځایي بازار پوهه کې مرسته کوي.",
      highlights: ["تایید شوي انتخابونه", "ځايي پوهه", "سایټ لیدنې", "روښانه اړیکه"]
    },
    services: {
      eyebrow: "خدمتونه",
      title: "له لټون څخه تر بشپړې معاملې پورې رئیل اسټېټ ملاتړ",
      copy:
        "په ایبټ آباد کې د کورنیو، پانګوالو او سوداګرو لپاره ښکلي او عملي پراپرټي خدمتونه.",
      items: [
        "د پراپرټۍ پېرود",
        "د پراپرټۍ پلور",
        "رهایشي پلاټونه",
        "کورونه او ولاوې",
        "تجارتي پراپرټي",
        "د ځمکې پانګونه",
        "د کرایې ملاتړ",
        "د اسنادو لارښوونه"
      ],
      itemCopy:
        "د هرې پراپرټۍ اړتیا لپاره متمرکزه مشوره، ځایي پوهه او روښانه راتلونکي ګامونه."
    },
    properties: {
      eyebrow: "غوره پراپرټۍ",
      title: "د مالک د کتنې لپاره چمتو نمونې لسټنګونه",
      copy:
        "دا ثابت ځای ناستي سایټ اوس چمتو کوي، او وروسته یې په ژوندیو لسټنګونو بدلول اسانه دي.",
      items: [
        {
          title: "په ایبټ آباد کې 5 مرله پلاټ",
          location: "مندیان، ایبټ آباد",
          area: "5 مرله",
          description:
            "د ځايي اسانتیاوو ترڅنګ عملي رهایشي پلاټ، د کورنۍ کور جوړولو لپاره مناسب."
        },
        {
          title: "10 مرله کور د خرڅلاو لپاره",
          location: "ایبټ آباد کینټ",
          area: "10 مرله",
          description:
            "د پراخ پلان او نفیس رهایشي احساس سره د کورنۍ کور نمونې لسټنګ."
        },
        {
          title: "1 کنال رهایشي پلاټ",
          location: "ټاون شپ، ایبټ آباد",
          area: "1 کنال",
          description:
            "د لوی شخصي کور لپاره د پېرودونکو لپاره پریمیم رهایشي ځمکې ځای ناستی."
        },
        {
          title: "تجارتي دوکان",
          location: "مانسهره روډ",
          area: "تجارتي یونټ",
          description:
            "د ښکاره موقعیت، تګ راتګ او اوږدمهاله ارزښت لپاره د تجارتي فرصت نمونه."
        },
        {
          title: "ایبټ آباد ته نږدې فارم هاوس ځمکه",
          location: "قلندر آباد",
          area: "د ځمکې برخه",
          description:
            "د فارم هاوس، د رخصتۍ ځای یا راتلونکې پانګونې لپاره ښکلی ځمکنی انتخاب."
        },
        {
          title: "اصلي سړک ته نږدې پانګونې پلاټ",
          location: "سپلائی، ایبټ آباد",
          area: "پانګونې پلاټ",
          description:
            "د پانګوالو لپاره د سړک لاسرسي پلاټ چې قوي ځايي موقعیت غواړي."
        }
      ]
    },
    reasons: {
      eyebrow: "ولې موږ",
      title: "د ډاډمنو پرېکړو لپاره ځایي ملګری",
      items: [
        "د ایبټ آباد ځایي تجربه",
        "شفافه معامله",
        "تایید شوي لسټنګونه",
        "د سایټ لیدنې ملاتړ",
        "چټک د پېرودونکي/پلورونکي برابرول",
        "مسلکي اسنادي لارښوونه"
      ]
    },
    areas: {
      eyebrow: "زموږ پوښل شوې سیمې",
      title: "د ایبټ آباد محلې او نږدې د پانګونې ځایونه.",
      items: [
        "ایبټ آباد کینټ",
        "مندیان",
        "جهانګي",
        "مانسهره روډ",
        "PMA روډ",
        "سپلائی",
        "سلھڈ",
        "نواں شہر",
        "قلندر آباد",
        "ټاون شپ",
        "ایبټ آباد هایټس"
      ]
    },
    gallery: {
      eyebrow: "ګیلري",
      title: "د کورونو، ځمکې او غرني ښار ژوند لپاره نفیس لید",
      imageAlt: "رئیل اسټېټ ګیلري"
    },
    contact: {
      eyebrow: "اړیکه",
      title: "له رانا عقیل ظفر سره خبرې وکړئ",
      copy:
        "خپله د پراپرټۍ اړتیا شریکه کړئ، ټیم به د مناسب پېرود، پلور یا پانګونې انتخابونو سره اړیکه ونیسي.",
      details: {
        name: "نوم",
        phone: "فون/واټس اپ",
        email: "ایمیل",
        office: "دفتر"
      },
      mapTitle: "د ګوګل نقشې ځای ناستی",
      mapCopy: "د دفتر پته تر وروستي کېدو وروسته د موقعیت امبېډ ورزیاتېدای شي.",
      form: {
        name: "نوم",
        namePlaceholder: "ستاسو نوم",
        phone: "فون",
        phonePlaceholder: "ستاسو فون",
        propertyType: "د پراپرټۍ ډول",
        propertyTypes: ["پلاټ", "کور", "تجارتي پراپرټي", "د ځمکې پانګونه", "کرایه"],
        message: "پیغام",
        messagePlaceholder: "ووایاست څه لټوئ",
        submit: "پوښتنه ولېږئ",
        note: "فورم یوازې UI دی. backend یا email delivery وروسته نښلول کېدای شي."
      }
    },
    footer: {
      copy: "په ایبټ آباد، پاکستان کې مسلکي رئیل اسټېټ خدمتونه.",
      copyrightPrefix: "کاپي رایټ",
      rights: "ټول حقوق خوندي دي."
    }
  },
  pa: {
    languageName: "Punjabi",
    shortName: "پنجابی",
    dir: "rtl",
    brand: {
      name: "رانا اسٹیٹس ایبٹ آباد",
      logoMark: "RE",
      owner: "رانا عقیل ظفر",
      city: "ایبٹ آباد",
      country: "پاکستان",
      phoneDisplay: "فون/واٹس ایپ جلد شامل کیتا جائے گا",
      email: "ای میل جلد شامل کیتی جائے گی",
      officeAddress: "دفتر دا پتہ جلد شامل کیتا جائے گا"
    },
    meta: {
      title: "رانا اسٹیٹس ایبٹ آباد | ایبٹ آباد وچ قابل اعتماد پراپرٹی ڈیلر",
      description:
        "ایبٹ آباد، پاکستان وچ پلاٹاں، گھراں، کمرشل پراپرٹی تے زمین دی سرمایہ کاری لئی پریمیم رئیل اسٹیٹ خدمات۔"
    },
    nav: [
      { label: "ہوم", href: "#home" },
      { label: "تعارف", href: "#about" },
      { label: "پراپرٹیز", href: "#properties" },
      { label: "خدمات", href: "#services" },
      { label: "علاقے", href: "#areas" },
      { label: "گیلری", href: "#gallery" },
      { label: "رابطہ", href: "#contact" }
    ],
    common: {
      whatsapp: "واٹس ایپ",
      viewProperties: "پراپرٹیز ویکھو",
      contactOnWhatsApp: "واٹس ایپ تے رابطہ کرو",
      priceOnCall: "قیمت کال تے",
      area: "رقبہ",
      whatsappInquiry: "واٹس ایپ انکوائری"
    },
    whatsappMessages: {
      general:
        "Hello Rana Estates Abbottabad, I am interested in your property services in Abbottabad.",
      property: (propertyTitle) =>
        `Hello Rana Estates Abbottabad, I am interested in: ${propertyTitle}. Please send me more details.`,
      form: ({ name, phone, propertyType, message }) =>
        `Hello Rana Estates Abbottabad, I want to submit a property inquiry.\nName: ${name}\nPhone: ${phone}\nProperty type: ${propertyType}\nMessage: ${message}`
    },
    hero: {
      imageAlt: "پہاڑی ماحول نال خوبصورت لگژری پراپرٹی",
      eyebrow: "ایبٹ آباد، پاکستان وچ پراپرٹی مشاورت",
      title: "ایبٹ آباد وچ قابل اعتماد پراپرٹی ڈیلر",
      subtitle:
        "پلاٹ، گھر، کمرشل پراپرٹی تے زمین دی خرید، فروخت تے سرمایہ کاری اعتماد نال کرو۔",
      ownerEyebrow: "مالک",
      ownerCopy:
        "خریداراں، ویچن والیاں تے سرمایہ کاراں لئی ایماندار رہنمائی، سائٹ وزٹ سپورٹ تے مقامی مارکیٹ دا علم۔",
      propertyTypes: "پراپرٹی اقسام",
      localAreas: "مقامی علاقے"
    },
    about: {
      imageAlt: "جدید رئیل اسٹیٹ اندرونی منظر",
      eyebrow: "تعارف",
      title: "اہم پراپرٹی فیصلے لئی ذاتی رہنمائی۔",
      copy:
        "رانا عقیل ظفر ایبٹ آباد دے قابل اعتماد مقامی پراپرٹی کنسلٹنٹ نیں، جو خریداراں، ویچن والیاں تے سرمایہ کاراں نوں ایماندار رہنمائی، تصدیق شدہ آپشنز تے مقامی مارکیٹ دے علم نال مدد دیندے نیں۔",
      highlights: ["تصدیق شدہ آپشنز", "مقامی علم", "سائٹ وزٹس", "صاف رابطہ"]
    },
    services: {
      eyebrow: "خدمات",
      title: "تلاش توں تکمیل تک رئیل اسٹیٹ سپورٹ",
      copy:
        "ایبٹ آباد وچ خاندانوں، سرمایہ کاراں تے کاروباری مالکان لئی نفیس تے عملی پراپرٹی خدمات۔",
      items: [
        "پراپرٹی خریداری",
        "پراپرٹی فروخت",
        "رہائشی پلاٹ",
        "گھر تے ولاز",
        "کمرشل پراپرٹی",
        "زمین سرمایہ کاری",
        "رینٹل سپورٹ",
        "دستاویزات دی رہنمائی"
      ],
      itemCopy:
        "ہر پراپرٹی ضرورت لئی focused advice، مقامی سمجھ تے واضح اگلے قدم۔"
    },
    properties: {
      eyebrow: "نمایاں پراپرٹیز",
      title: "مالک دے جائزے لئی تیار نمونہ لسٹنگز",
      copy:
        "ایہ static placeholders ویب سائٹ نوں ہن تیار کردے نیں، تے بعد وچ live listings نال بدلنا آسان رہندا اے۔",
      items: [
        {
          title: "ایبٹ آباد وچ 5 مرلہ پلاٹ",
          location: "منڈیاں، ایبٹ آباد",
          area: "5 مرلہ",
          description:
            "مقامی سہولتاں دے نیڑے عملی رہائشی پلاٹ، فیملی گھر بناؤن لئی مناسب۔"
        },
        {
          title: "10 مرلہ گھر برائے فروخت",
          location: "ایبٹ آباد کینٹ",
          area: "10 مرلہ",
          description:
            "کشادہ پلاننگ تے نفیس رہائشی احساس نال خوبصورت فیملی گھر دی نمونہ لسٹنگ۔"
        },
        {
          title: "1 کنال رہائشی پلاٹ",
          location: "ٹاؤن شپ، ایبٹ آباد",
          area: "1 کنال",
          description:
            "وڈا نجی گھر بناؤن والے خریداراں لئی پریمیم رہائشی زمین دا placeholder۔"
        },
        {
          title: "کمرشل دکان",
          location: "مانسہرہ روڈ",
          area: "کمرشل یونٹ",
          description:
            "visibility، footfall تے لمبی مدت دی value لئی تیار نمونہ کمرشل موقع۔"
        },
        {
          title: "ایبٹ آباد دے نیڑے فارم ہاؤس زمین",
          location: "قلندر آباد",
          area: "زمین دا ٹکڑا",
          description:
            "فارم ہاؤس، weekend retreat یا مستقبل دی سرمایہ کاری لئی خوبصورت زمینی آپشن۔"
        },
        {
          title: "مین روڈ دے نیڑے سرمایہ کاری پلاٹ",
          location: "سپلائی، ایبٹ آباد",
          area: "سرمایہ کاری پلاٹ",
          description:
            "مضبوط مقامی لوکیشن چاہن والے سرمایہ کاراں لئی road-access پلاٹ placeholder۔"
        }
      ]
    },
    reasons: {
      eyebrow: "سانوں کیوں چنو",
      title: "پراعتماد فیصلے لئی مقامی پارٹنر",
      items: [
        "ایبٹ آباد دی مقامی مہارت",
        "شفاف ڈیلنگ",
        "تصدیق شدہ لسٹنگز",
        "سائٹ وزٹ سپورٹ",
        "تیز buyer/seller matching",
        "پیشہ ورانہ دستاویزی رہنمائی"
      ]
    },
    areas: {
      eyebrow: "ساڈے علاقے",
      title: "ایبٹ آباد دے محلے تے نیڑے دے سرمایہ کاری pocket.",
      items: [
        "ایبٹ آباد کینٹ",
        "منڈیاں",
        "جھنگی",
        "مانسہرہ روڈ",
        "پی ایم اے روڈ",
        "سپلائی",
        "سلہڈ",
        "نواں شہر",
        "قلندر آباد",
        "ٹاؤن شپ",
        "ایبٹ آباد ہائٹس"
      ]
    },
    gallery: {
      eyebrow: "گیلری",
      title: "گھراں، زمین تے پہاڑی شہر دی زندگی لئی نفیس visual feel",
      imageAlt: "رئیل اسٹیٹ گیلری"
    },
    contact: {
      eyebrow: "رابطہ",
      title: "رانا عقیل ظفر نال گل کرو",
      copy:
        "اپنی پراپرٹی دی ضرورت شیئر کرو، ٹیم مناسب خرید، فروخت یا سرمایہ کاری options نال follow up کر سکدی اے۔",
      details: {
        name: "نام",
        phone: "فون/واٹس ایپ",
        email: "ای میل",
        office: "دفتر"
      },
      mapTitle: "گوگل میپ پلیس ہولڈر",
      mapCopy: "دفتر دا پتہ final ہون توں بعد location embed شامل کیتا جا سکدا اے۔",
      form: {
        name: "نام",
        namePlaceholder: "تہاڈا نام",
        phone: "فون",
        phonePlaceholder: "تہاڈا فون",
        propertyType: "پراپرٹی قسم",
        propertyTypes: ["پلاٹ", "گھر", "کمرشل پراپرٹی", "زمین سرمایہ کاری", "رینٹل"],
        message: "پیغام",
        messagePlaceholder: "دسو تسی کی لبھ رہے او",
        submit: "انکوائری بھیجو",
        note: "فارم صرف UI اے۔ backend یا email delivery بعد وچ جوڑی جا سکدی اے۔"
      }
    },
    footer: {
      copy: "ایبٹ آباد، پاکستان وچ پیشہ ورانہ رئیل اسٹیٹ خدمات۔",
      copyrightPrefix: "کاپی رائٹ",
      rights: "سارے حقوق محفوظ نیں۔"
    }
  },
  hko: {
    languageName: "Hindko",
    shortName: "ہندکو",
    dir: "rtl",
    brand: {
      name: "رانا اسٹیٹس ایبٹ آباد",
      logoMark: "RE",
      owner: "رانا عقیل ظفر",
      city: "ایبٹ آباد",
      country: "پاکستان",
      phoneDisplay: "فون/واٹس ایپ جلد شامل کیتا ویسی",
      email: "ای میل جلد شامل کیتی ویسی",
      officeAddress: "دفتر دا پتہ جلد شامل کیتا ویسی"
    },
    meta: {
      title: "رانا اسٹیٹس ایبٹ آباد | ایبٹ آباد وچ قابل اعتماد پراپرٹی ڈیلر",
      description:
        "ایبٹ آباد، پاکستان وچ پلاٹاں، گھراں، کمرشل پراپرٹی تے زمین دی سرمایہ کاری واسطے پریمیم رئیل اسٹیٹ خدمات۔"
    },
    nav: [
      { label: "ہوم", href: "#home" },
      { label: "تعارف", href: "#about" },
      { label: "پراپرٹیز", href: "#properties" },
      { label: "خدمات", href: "#services" },
      { label: "علاقے", href: "#areas" },
      { label: "گیلری", href: "#gallery" },
      { label: "رابطہ", href: "#contact" }
    ],
    common: {
      whatsapp: "واٹس ایپ",
      viewProperties: "پراپرٹیز ویکھو",
      contactOnWhatsApp: "واٹس ایپ تے رابطہ کرو",
      priceOnCall: "قیمت کال تے",
      area: "رقبہ",
      whatsappInquiry: "واٹس ایپ انکوائری"
    },
    whatsappMessages: {
      general:
        "Hello Rana Estates Abbottabad, I am interested in your property services in Abbottabad.",
      property: (propertyTitle) =>
        `Hello Rana Estates Abbottabad, I am interested in: ${propertyTitle}. Please send me more details.`,
      form: ({ name, phone, propertyType, message }) =>
        `Hello Rana Estates Abbottabad, I want to submit a property inquiry.\nName: ${name}\nPhone: ${phone}\nProperty type: ${propertyType}\nMessage: ${message}`
    },
    hero: {
      imageAlt: "پہاڑی ماحول نال خوبصورت لگژری پراپرٹی",
      eyebrow: "ایبٹ آباد، پاکستان وچ پراپرٹی مشاورت",
      title: "ایبٹ آباد وچ قابل اعتماد پراپرٹی ڈیلر",
      subtitle:
        "پلاٹ، گھر، کمرشل پراپرٹی تے زمین دی خرید، فروخت تے سرمایہ کاری اعتماد نال کرو۔",
      ownerEyebrow: "مالک",
      ownerCopy:
        "خریداراں، ویچن والیاں تے سرمایہ کاراں واسطے ایماندار رہنمائی، سائٹ وزٹ سپورٹ تے مقامی مارکیٹ دا علم۔",
      propertyTypes: "پراپرٹی اقسام",
      localAreas: "مقامی علاقے"
    },
    about: {
      imageAlt: "جدید رئیل اسٹیٹ اندرونی منظر",
      eyebrow: "تعارف",
      title: "اہم پراپرٹی فیصلے واسطے ذاتی رہنمائی۔",
      copy:
        "رانا عقیل ظفر ایبٹ آباد دے قابل اعتماد مقامی پراپرٹی کنسلٹنٹ نیں، جہڑے خریداراں، ویچن والیاں تے سرمایہ کاراں نوں ایماندار رہنمائی، تصدیق شدہ آپشنز تے مقامی مارکیٹ دے علم نال مدد دیندے نیں۔",
      highlights: ["تصدیق شدہ آپشنز", "مقامی علم", "سائٹ وزٹس", "صاف رابطہ"]
    },
    services: {
      eyebrow: "خدمات",
      title: "تلاش توں settlement تک رئیل اسٹیٹ سپورٹ",
      copy:
        "ایبٹ آباد وچ خاندانوں، سرمایہ کاراں تے کاروباری مالکان واسطے نفیس تے عملی پراپرٹی خدمات۔",
      items: [
        "پراپرٹی خریداری",
        "پراپرٹی فروخت",
        "رہائشی پلاٹ",
        "گھر تے ولاز",
        "کمرشل پراپرٹی",
        "زمین سرمایہ کاری",
        "رینٹل سپورٹ",
        "دستاویزات دی رہنمائی"
      ],
      itemCopy:
        "ہر پراپرٹی ضرورت واسطے focused advice، مقامی سمجھ تے صاف اگلے قدم۔"
    },
    properties: {
      eyebrow: "نمایاں پراپرٹیز",
      title: "مالک دے جائزے واسطے تیار نمونہ لسٹنگز",
      copy:
        "ایہ static placeholders ویب سائٹ نوں ہن تیار کردے نیں، تے بعد وچ live listings نال بدلنا آسان رہندا اے۔",
      items: [
        {
          title: "ایبٹ آباد وچ 5 مرلہ پلاٹ",
          location: "منڈیاں، ایبٹ آباد",
          area: "5 مرلہ",
          description:
            "مقامی سہولتاں دے نیڑے عملی رہائشی پلاٹ، فیملی گھر بناؤن واسطے مناسب۔"
        },
        {
          title: "10 مرلہ گھر برائے فروخت",
          location: "ایبٹ آباد کینٹ",
          area: "10 مرلہ",
          description:
            "کشادہ پلاننگ تے نفیس رہائشی احساس نال خوبصورت فیملی گھر دی نمونہ لسٹنگ۔"
        },
        {
          title: "1 کنال رہائشی پلاٹ",
          location: "ٹاؤن شپ، ایبٹ آباد",
          area: "1 کنال",
          description:
            "وڈا نجی گھر بناؤن والے خریداراں واسطے پریمیم رہائشی زمین دا placeholder۔"
        },
        {
          title: "کمرشل دکان",
          location: "مانسہرہ روڈ",
          area: "کمرشل یونٹ",
          description:
            "نمایاں مقام، آمدورفت تے لمبی مدت دی value واسطے تیار نمونہ کمرشل موقع۔"
        },
        {
          title: "ایبٹ آباد دے نیڑے فارم ہاؤس زمین",
          location: "قلندر آباد",
          area: "زمین دا ٹکڑا",
          description:
            "فارم ہاؤس، weekend retreat یا مستقبل دی سرمایہ کاری واسطے خوبصورت زمینی آپشن۔"
        },
        {
          title: "مین روڈ دے نیڑے سرمایہ کاری پلاٹ",
          location: "سپلائی، ایبٹ آباد",
          area: "سرمایہ کاری پلاٹ",
          description:
            "مضبوط مقامی لوکیشن چاہن والے سرمایہ کاراں واسطے road-access پلاٹ placeholder۔"
        }
      ]
    },
    reasons: {
      eyebrow: "ساڈے نال کیوں",
      title: "پراعتماد فیصلے واسطے مقامی پارٹنر",
      items: [
        "ایبٹ آباد دی مقامی مہارت",
        "شفاف ڈیلنگ",
        "تصدیق شدہ لسٹنگز",
        "سائٹ وزٹ سپورٹ",
        "تیز buyer/seller matching",
        "پیشہ ورانہ دستاویزی رہنمائی"
      ]
    },
    areas: {
      eyebrow: "ساڈے علاقے",
      title: "ایبٹ آباد دے محلے تے نیڑے دے سرمایہ کاری pocket.",
      items: [
        "ایبٹ آباد کینٹ",
        "منڈیاں",
        "جھنگی",
        "مانسہرہ روڈ",
        "پی ایم اے روڈ",
        "سپلائی",
        "سلہڈ",
        "نواں شہر",
        "قلندر آباد",
        "ٹاؤن شپ",
        "ایبٹ آباد ہائٹس"
      ]
    },
    gallery: {
      eyebrow: "گیلری",
      title: "گھراں، زمین تے پہاڑی شہر دی زندگی واسطے نفیس visual feel",
      imageAlt: "رئیل اسٹیٹ گیلری"
    },
    contact: {
      eyebrow: "رابطہ",
      title: "رانا عقیل ظفر نال گل کرو",
      copy:
        "اپنی پراپرٹی دی ضرورت دسو، ٹیم مناسب خرید، فروخت یا سرمایہ کاری options نال follow up کر سکدی اے۔",
      details: {
        name: "نام",
        phone: "فون/واٹس ایپ",
        email: "ای میل",
        office: "دفتر"
      },
      mapTitle: "گوگل میپ پلیس ہولڈر",
      mapCopy: "دفتر دا پتہ final ہون توں بعد location embed شامل کیتا جا سکدا اے۔",
      form: {
        name: "نام",
        namePlaceholder: "تہاڈا نام",
        phone: "فون",
        phonePlaceholder: "تہاڈا فون",
        propertyType: "پراپرٹی قسم",
        propertyTypes: ["پلاٹ", "گھر", "کمرشل پراپرٹی", "زمین سرمایہ کاری", "رینٹل"],
        message: "پیغام",
        messagePlaceholder: "دسو تسی کی لبھدے او",
        submit: "انکوائری بھیجو",
        note: "فارم صرف UI اے۔ backend یا email delivery بعد وچ جوڑی جا سکدی اے۔"
      }
    },
    footer: {
      copy: "ایبٹ آباد، پاکستان وچ پیشہ ورانہ رئیل اسٹیٹ خدمات۔",
      copyrightPrefix: "کاپی رائٹ",
      rights: "سارے حقوق محفوظ نیں۔"
    }
  }
};
