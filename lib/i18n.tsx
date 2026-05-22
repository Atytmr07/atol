"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Locale = "tr" | "en";
export const DEFAULT_LOCALE: Locale = "tr";

type Paragraph = { text: string; accent: string };
type SolutionItem = { title: string; blurb: string; tags: string[] };
type ProcessStep = { title: string; desc: string };
type Testimonial = { quote: string; author: string; role: string };
type StatItem = { number: string; label: string };
type FieldDef = { label: string; placeholder: string };
type Founder = {
  name: string;
  role: string;
  bio: string;
  tagline: string;
  initials: string;
  image?: string;
  socials: { label: string; href: string }[];
};

type Dict = {
  nav: {
    solutions: string;
    who: string;
    references: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    langLabel: string;
  };
  hero: {
    eyebrow: string;
    subhead: string;
    desc: string;
    primaryCta: string;
    secondaryCta: string;
    now: string;
    year: string;
    scroll: string;
    ribbonLeft: string;
    ribbonRight: string;
  };
  marquee: string[];
  solutions: {
    eyebrow: string;
    titleA: string;
    titleAccent: string;
    titleB: string;
    desc: string;
    items: SolutionItem[];
  };
  who: {
    eyebrow: string;
    paragraphs: Paragraph[];
    pills: string[];
    stats: StatItem[];
    foundersEyebrow: string;
    foundersTitleA: string;
    foundersTitleAccent: string;
    foundersTitleB: string;
    foundersDesc: string;
    founders: Founder[];
  };
  process: {
    eyebrow: string;
    titleA: string;
    titleAccent: string;
    stepLabel: string;
    steps: ProcessStep[];
  };
  references: {
    eyebrow: string;
    titleA: string;
    titleAccent: string;
    brandCursor: string;
    testimonials: Testimonial[];
  };
  contact: {
    eyebrow: string;
    titleA: string;
    titleAccent: string;
    titleB: string;
    titleC: string;
    desc: string;
    emailLabel: string;
    phoneLabel: string;
    studioLabel: string;
    studioValue: string;
    fields: {
      name: FieldDef;
      email: FieldDef;
      company: FieldDef;
      budget: FieldDef;
      message: FieldDef;
    };
    privacyA: string;
    privacyLink: string;
    privacyB: string;
    submit: string;
    sending: string;
    sent: string;
    outro: string;
    footerCopy: string;
  };
};

export const dict: Record<Locale, Dict> = {
  tr: {
    nav: {
      solutions: "Çözümlerimiz",
      who: "Biz Kimiz",
      references: "Referanslarımız",
      contact: "İletişim",
      cta: "Projeni Konuşalım",
      openMenu: "Menüyü aç",
      closeMenu: "Menüyü kapat",
      langLabel: "Dil"
    },
    hero: {
      eyebrow: "Yeni projeler için müsaitiz",
      subhead:
        "Dijital ürünleri yeniden tanımlıyoruz.",
      desc: "Marka, ürün ve teknoloji kesişiminde — deneyim odaklı dijital çözümler tasarlıyor ve inşa ediyoruz.",
      primaryCta: "Çözümlerimizi Gör",
      secondaryCta: "Konuşalım",
      now: "Şu an",
      year: "Yıl",
      scroll: "kaydır",
      ribbonLeft: "ATOL · Digital Media Studio · EST. 2025",
      ribbonRight: "Experience · Identity · Engineering"
    },
    marquee: [
      "Marka Sistemleri",
      "Ürün Tasarımı",
      "Frontend Mühendisliği",
      "Motion & Etkileşim",
      "Yaratıcı Yönetim",
      "Web Deneyimleri",
      "Strateji",
      "AI Entegrasyonu"
    ],
    solutions: {
      eyebrow: "Çözümlerimiz",
      titleA: "Dijital ürünleri ",
      titleAccent: "tasarlıyor, kodluyor",
      titleB: "ve büyütüyoruz.",
      desc: "ATOL, strateji, tasarım ve mühendislik disiplinlerini tek bir ekipte birleştirir. Her proje, deneyim ekonomisinin bir parçası olarak ele alınır.",
      items: [
        {
          title: "Marka & Kimlik Sistemleri",
          blurb:
            "Hikâyeden tipografiye, logodan dijital sese kadar uçtan uca kimlik sistemleri. Tutarlı, ölçeklenebilir ve unutulmaz.",
          tags: ["Strateji", "Tasarım", "Yönerge"]
        },
        {
          title: "Dijital Ürün Tasarımı",
          blurb:
            "Karmaşık iş akışlarını sezgisel, hızlı ve insan odaklı dijital ürünlere dönüştürüyoruz.",
          tags: ["UX", "UI", "Prototip"]
        },
        {
          title: "Deneysel Web Deneyimleri",
          blurb:
            "60FPS animasyonlar, mikro-etkileşimler ve sahne sahne kurgulanan, ödüllü kalibreli web siteleri.",
          tags: ["Motion", "Next.js", "WebGL"]
        },
        {
          title: "Frontend & Platform Mühendisliği",
          blurb:
            "Modern, performant ve sürdürülebilir frontend mimarileri. Tasarımı satır satır kusursuz koda dönüştürüyoruz.",
          tags: ["Next.js", "React", "Edge"]
        },
        {
          title: "AI Entegre Ürünler",
          blurb:
            "Yapay zekâyı ürün deneyiminin bir parçası olarak — gösteriş için değil, gerçek değer için tasarlıyoruz.",
          tags: ["LLM", "Agent", "Otomasyon"]
        },
        {
          title: "İçerik & Sosyal Sistemler",
          blurb:
            "Marka sesini ölçeklendiren, motion-first içerik sistemleri ve kampanya altyapıları.",
          tags: ["Content", "Social", "Reels"]
        }
      ]
    },
    who: {
      eyebrow: "Biz Kimiz",
      paragraphs: [
        {
          text: "ATOL, {accent} tasarlayan ve inşa eden bağımsız bir dijital medya stüdyosudur. Marka, tasarım ve mühendisliği tek bir disiplinde birleştiriyoruz.",
          accent: "deneyim odaklı dijital ürünler"
        },
        {
          text: "Bizim için dijital olmak; sadece bir web sitesi yapmak değil; her piksele, her geçişe, her milisaniyeye — duygusu, ritmi ve niyeti olan bir {accent} kazandırmaktır.",
          accent: "bütüncül deneyim"
        },
        {
          text: "Stratejiyi tasarımdan, tasarımı koddan ayırmıyoruz. İlk konsept eskizinden son üretim hattına kadar tek bir ekip, tek bir akış. Bu yüzden ATOL ile çıkan iş, kâğıt üstünde değil — gerçek dünyada çalışır.",
          accent: ""
        },
        {
          text: "Çalıştığımız ekipler bizden hız, netlik ve karakter bekliyor. Biz de bu üçünü her projeye taşıyoruz — büyük markalar için, yeni girişimler için, ve dünyayı biraz daha iyi tasarlamak isteyen herkes için.",
          accent: ""
        }
      ],
      pills: ["Strateji", "Tasarım", "Motion", "Mühendislik", "AI"],
      stats: [
        { number: "08+", label: "yıllık deneyim" },
        { number: "40+", label: "tamamlanan proje" },
        { number: "12", label: "ülke" },
        { number: "100%", label: "özveri" }
      ],
      foundersEyebrow: "Kurucular",
      foundersTitleA: "Bu işin ",
      foundersTitleAccent: "arkasındaki",
      foundersTitleB: " ekip.",
      foundersDesc:
        "ATOL'u kuran iki ortak — tasarım hassasiyeti ile mühendislik disiplinini aynı masada birleştiriyor. Her projeyi başından sonuna kadar bizzat yürütüyoruz.",
      founders: [
        {
          name: "Atay Tümer",
          role: "Co-Founder · Design & Creative Direction",
          tagline: "Marka, ürün ve mikro-deneyim tasarımı.",
          bio: "Marka kimliklerinden 60FPS arayüzlere kadar — pikselin arkasındaki niyetle ilgileniyor. Tasarımın ölçülebilir, hızlı ve duygu uyandıran olması gerektiğine inanıyor. Strateji, görsel sistem ve motion tarafının başında.",
          initials: "AT",
          image: "/team/atay.jpg",
          socials: [
            { label: "LinkedIn", href: "#" },
            { label: "Behance", href: "#" },
            { label: "Twitter", href: "#" }
          ]
        },
        {
          name: "Tolga Meriç",
          role: "Co-Founder · Engineering & Platform",
          tagline: "Modern web mimarisi ve performans.",
          bio: "Tasarımı satır satır koda çeviren mühendis. Next.js, edge runtime ve AI entegre ürünlerinde derinleşmiş. Performansı bir feature olarak gören, 60FPS'yi sıfırlanamaz baseline kabul eden bir ekip kurucusu.",
          initials: "TM",
          image: "/team/tolga.jpg",
          socials: [
            { label: "LinkedIn", href: "#" },
            { label: "GitHub", href: "#" },
            { label: "Twitter", href: "#" }
          ]
        }
      ]
    },
    process: {
      eyebrow: "Süreç",
      titleA: "Briefden lansmana kadar — ",
      titleAccent: "tek bir akış.",
      stepLabel: "Adım",
      steps: [
        {
          title: "Keşif & Strateji",
          desc: "İhtiyaçları, kitleyi ve hedefleri netleştiriyoruz. Çıktısı: yaratıcı brief ve ürün haritası."
        },
        {
          title: "Konsept & Tasarım",
          desc: "Marka sesinden tipografiye, akıştan moodboarda — tasarım dilini katmanlar halinde inşa ediyoruz."
        },
        {
          title: "Prototip & Motion",
          desc: "Statik tasarımı animasyonla canlandırıp, kullanıcı testleriyle hipotezleri doğruluyoruz."
        },
        {
          title: "Mühendislik",
          desc: "Modern stack üzerinde performant, ölçeklenebilir ve sürdürülebilir frontend mimarisi."
        },
        {
          title: "Lansman & Büyüme",
          desc: "Ölçümleme, A/B testleri ve sürekli iyileştirme ile ürünün canlı bir organizma gibi büyümesi."
        }
      ]
    },
    references: {
      eyebrow: "Referanslarımız",
      titleA: "Birlikte çalıştığımız ",
      titleAccent: "markalar.",
      brandCursor: "MARKA",
      testimonials: [
        {
          quote:
            "ATOL ekibi, briefimizi bizden daha iyi anladı. Çıkan iş hem ödüllere koşturulacak kadar güzel hem de gerçek dünyada çalıştı.",
          author: "Defne K.",
          role: "Brand Lead · Northwave"
        },
        {
          quote:
            "Tasarım ve mühendislik tek bir akış gibi yürüdü. 60FPS arayüzler artık bizim için standart oldu.",
          author: "Mert A.",
          role: "CTO · Voltaic"
        }
      ]
    },
    contact: {
      eyebrow: "İletişim",
      titleA: "Bir ",
      titleAccent: "fikir mi",
      titleB: " var?",
      titleC: "Anlat.",
      desc: "Yeni projeler, ortaklıklar veya sadece bir kahve için — bize ulaş. 24 saat içinde dönüyoruz.",
      emailLabel: "E-posta",
      phoneLabel: "Telefon",
      studioLabel: "Stüdyo",
      studioValue: "Karaköy, İstanbul · Türkiye",
      fields: {
        name: { label: "Adın", placeholder: "Adın Soyadın" },
        email: { label: "E-posta", placeholder: "seninadres@ornek.com" },
        company: { label: "Şirket", placeholder: "Markan / Şirketin" },
        budget: { label: "Bütçe", placeholder: "Yaklaşık bütçe (opsiyonel)" },
        message: { label: "Proje", placeholder: "Birkaç cümle ile fikrinden bahset…" }
      },
      privacyA: "Formu göndererek ",
      privacyLink: "gizlilik politikamızı",
      privacyB: " kabul etmiş olursun.",
      submit: "Mesaj Gönder",
      sending: "Gönderiliyor…",
      sent: "Gönderildi · Teşekkürler",
      outro: "LET’S BUILD.",
      footerCopy: "© 2025 ATOL Studio — Tüm hakları saklıdır."
    }
  },
  en: {
    nav: {
      solutions: "Solutions",
      who: "About",
      references: "Work",
      contact: "Contact",
      cta: "Start a project",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      langLabel: "Lang"
    },
    hero: {
      eyebrow: "Available for new projects",
      subhead: "Redefining digital products.",
      desc:
        "At the intersection of brand, product and technology — we design and build experience-first digital solutions.",
      primaryCta: "See our solutions",
      secondaryCta: "Let's talk",
      now: "Now",
      year: "Year",
      scroll: "scroll",
      ribbonLeft: "ATOL · Digital Media Studio · EST. 2025",
      ribbonRight: "Experience · Identity · Engineering"
    },
    marquee: [
      "Brand Systems",
      "Product Design",
      "Frontend Engineering",
      "Motion & Interaction",
      "Creative Direction",
      "Web Experiences",
      "Strategy",
      "AI Integration"
    ],
    solutions: {
      eyebrow: "Solutions",
      titleA: "We design, code ",
      titleAccent: "and ship",
      titleB: "digital products that scale.",
      desc:
        "ATOL unifies strategy, design and engineering under a single roof. Every project is treated as part of the experience economy.",
      items: [
        {
          title: "Brand & Identity Systems",
          blurb:
            "End-to-end identity systems — from story to typography, from logo to sonic identity. Consistent, scalable, unforgettable.",
          tags: ["Strategy", "Design", "Guidelines"]
        },
        {
          title: "Digital Product Design",
          blurb:
            "We turn complex workflows into intuitive, fast, human-centered digital products.",
          tags: ["UX", "UI", "Prototype"]
        },
        {
          title: "Experimental Web",
          blurb:
            "60FPS animation, micro-interactions and scene-by-scene craft — award-grade web experiences.",
          tags: ["Motion", "Next.js", "WebGL"]
        },
        {
          title: "Frontend & Platform Engineering",
          blurb:
            "Modern, performant and sustainable frontend architectures. We translate design into pixel-perfect code.",
          tags: ["Next.js", "React", "Edge"]
        },
        {
          title: "AI-Native Products",
          blurb:
            "AI woven into the product itself — built for genuine value, not the demo.",
          tags: ["LLM", "Agent", "Automation"]
        },
        {
          title: "Content & Social Systems",
          blurb:
            "Motion-first content systems and campaign rails that scale your brand voice.",
          tags: ["Content", "Social", "Reels"]
        }
      ]
    },
    who: {
      eyebrow: "About",
      paragraphs: [
        {
          text: "ATOL is an independent digital media studio designing and building {accent}. We unify brand, design and engineering as a single discipline.",
          accent: "experience-first digital products"
        },
        {
          text: "For us, digital isn't just shipping a website — it's giving every pixel, every transition, every millisecond a {accent} with emotion, rhythm and intent.",
          accent: "holistic experience"
        },
        {
          text: "We don't separate strategy from design, or design from code. From the first concept sketch to production, one team — one flow. That's why the work we ship doesn't just look good; it works in the real world.",
          accent: ""
        },
        {
          text: "The teams we work with expect speed, clarity and character. We bring all three — for global brands, ambitious startups, and anyone who wants to design the world a little better.",
          accent: ""
        }
      ],
      pills: ["Strategy", "Design", "Motion", "Engineering", "AI"],
      stats: [
        { number: "08+", label: "years of practice" },
        { number: "40+", label: "shipped projects" },
        { number: "12", label: "countries" },
        { number: "100%", label: "commitment" }
      ],
      foundersEyebrow: "Founders",
      foundersTitleA: "The team ",
      foundersTitleAccent: "behind",
      foundersTitleB: " the work.",
      foundersDesc:
        "ATOL is led by two co-founders who pair design rigor with engineering discipline at the same table. We run every project end-to-end — personally.",
      founders: [
        {
          name: "Atay Tümer",
          role: "Co-Founder · Design & Creative Direction",
          tagline: "Brand, product and micro-experience design.",
          bio: "From brand systems to 60FPS interfaces — interested in the intent behind every pixel. Believes design must be measurable, fast and emotionally resonant. Leads strategy, visual systems and motion.",
          initials: "AT",
          image: "/team/atay.jpg",
          socials: [
            { label: "LinkedIn", href: "#" },
            { label: "Behance", href: "#" },
            { label: "Twitter", href: "#" }
          ]
        },
        {
          name: "Tolga Meriç",
          role: "Co-Founder · Engineering & Platform",
          tagline: "Modern web architecture and performance.",
          bio: "The engineer who translates design into pixel-perfect code. Deep in Next.js, edge runtime and AI-native products. Treats performance as a feature and 60FPS as a non-negotiable baseline.",
          initials: "TM",
          image: "/team/tolga.jpg",
          socials: [
            { label: "LinkedIn", href: "#" },
            { label: "GitHub", href: "#" },
            { label: "Twitter", href: "#" }
          ]
        }
      ]
    },
    process: {
      eyebrow: "Process",
      titleA: "From brief to launch — ",
      titleAccent: "a single flow.",
      stepLabel: "Step",
      steps: [
        {
          title: "Discovery & Strategy",
          desc: "We clarify needs, audience and goals. Output: a creative brief and product map."
        },
        {
          title: "Concept & Design",
          desc: "From brand voice to typography, from flows to moodboards — we build the design language in layers."
        },
        {
          title: "Prototype & Motion",
          desc: "We bring static design to life with motion and validate hypotheses through user testing."
        },
        {
          title: "Engineering",
          desc: "A performant, scalable and sustainable frontend architecture on a modern stack."
        },
        {
          title: "Launch & Growth",
          desc: "Measurement, A/B tests and continuous iteration — the product grows like a living organism."
        }
      ]
    },
    references: {
      eyebrow: "Work",
      titleA: "Brands we've ",
      titleAccent: "built with.",
      brandCursor: "BRAND",
      testimonials: [
        {
          quote:
            "ATOL understood our brief better than we did. The result was both award-worthy and worked in the real world.",
          author: "Defne K.",
          role: "Brand Lead · Northwave"
        },
        {
          quote:
            "Design and engineering moved as one flow. 60FPS interfaces are now our baseline.",
          author: "Mert A.",
          role: "CTO · Voltaic"
        }
      ]
    },
    contact: {
      eyebrow: "Contact",
      titleA: "Got an ",
      titleAccent: "idea",
      titleB: "?",
      titleC: "Tell us.",
      desc: "New projects, partnerships, or just a coffee — get in touch. We respond within 24 hours.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      studioLabel: "Studio",
      studioValue: "Karaköy, Istanbul · Türkiye",
      fields: {
        name: { label: "Name", placeholder: "Your full name" },
        email: { label: "Email", placeholder: "you@example.com" },
        company: { label: "Company", placeholder: "Your brand / company" },
        budget: { label: "Budget", placeholder: "Approximate budget (optional)" },
        message: { label: "Project", placeholder: "Tell us about your idea in a few sentences…" }
      },
      privacyA: "By submitting, you agree to our ",
      privacyLink: "privacy policy",
      privacyB: ".",
      submit: "Send message",
      sending: "Sending…",
      sent: "Sent · Thanks",
      outro: "LET’S BUILD.",
      footerCopy: "© 2025 ATOL Studio — All rights reserved."
    }
  }
};

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Dict;
};

const I18nContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "atol.locale";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (stored === "tr" || stored === "en") setLocaleState(stored);
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  };

  return (
    <I18nContext.Provider value={{ locale, setLocale, t: dict[locale] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}

/** Replace {accent} in a template with a styled <span>. */
export function withAccent(template: string, accent: string, accentClass = "text-turq font-semibold") {
  if (!accent || !template.includes("{accent}")) {
    return <>{template}</>;
  }
  const [before, after] = template.split("{accent}");
  return (
    <>
      {before}
      <span className={accentClass}>{accent}</span>
      {after}
    </>
  );
}
