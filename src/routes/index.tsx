import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Layers,
  Layout,
  Menu,
  MessageCircle,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  UserRound,
  X,
} from "lucide-react";

import hassanHero from "@/assets/hassanhero.webp";
import projectKamran from "@/assets/project-kamran-cloth-house.webp";
import projectBannu from "@/assets/project-bannu-masala.webp";
import projectNorthlinks from "@/assets/project-northlinks-broadband.webp";
import projectNexora from "@/assets/project-nexora-electronics.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Hassan Wali — Full Stack Web Developer & App Builder | Chitral, Pakistan",
      },
      {
        name: "description",
        content:
          "Hassan Wali is a professional full stack web developer and app builder from Chitral, Khyber Pakhtunkhwa, Pakistan. Building fast custom websites, e-commerce stores, and mobile apps across Pakistan and worldwide.",
      },
      {
        name: "keywords",
        content:
          "Hassan Wali, Hassan Wali Chitral, Hassan Wali web developer, web developer in Chitral, web developer Chitral, best web developer in Chitral, freelance web developer Chitral, web designer Chitral, web developer Pakistan, freelance web developer Pakistan, full stack developer Chitral, website developer Chitral KPK, Chitral web development, software developer Chitral, ecommerce developer Pakistan, React developer Pakistan, Nextjs developer Chitral, mobile app builder Chitral Pakistan",
      },
      // Local & Regional GEO Targeting
      { name: "geo.region", content: "PK-KP" },
      { name: "geo.placename", content: "Chitral, Khyber Pakhtunkhwa, Pakistan" },
      { name: "geo.position", content: "35.8510;71.7864" },
      { name: "ICBM", content: "35.8510, 71.7864" },
      // OpenGraph
      {
        property: "og:title",
        content: "Hassan Wali — Full Stack Web Developer & App Builder | Chitral, Pakistan",
      },
      {
        property: "og:description",
        content:
          "Top-rated web developer & app builder based in Chitral, KPK. Custom websites, high-converting stores, and mobile apps for businesses across Pakistan & worldwide.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:locale", content: "en_PK" },
      { property: "og:site_name", content: "Hassan Wali Portfolio" },
      { property: "og:url", content: "https://webdevhassan.vercel.app/" },
      // Twitter Card
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Hassan Wali — Web Developer & App Builder | Chitral, Pakistan",
      },
      {
        name: "twitter:description",
        content:
          "Fast, modern websites and mobile apps. Based in Chitral, Khyber Pakhtunkhwa — working with clients across Pakistan and worldwide.",
      },
    ],
  }),
  component: Index,
});

const WHATSAPP_URL =
  "https://wa.me/923474054450?text=" +
  encodeURIComponent(
    "Hi Hassan! I saw your portfolio and I'd like to discuss a project."
  );

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Hustle City", href: "#hustle-city" },
  { label: "Reviews", href: "#reviews" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];


const TECH_STACK = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Full Stack" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Design" },
  { name: "Node.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Shopify", category: "Ecommerce" },
  { name: "WordPress", category: "CMS" },
];

const FAQS = [
  {
    q: "Payment ka kya tareeqa aur policy hai?",
    a: "Landing pages, portfolio aur simple websites ke liye 100% payment kaam mukammal dekhne aur pasand aane ke baad hoti hai — client ke liye zero risk. Custom ya large projects (jin mein custom domain aur hosting ka kharcha shamil ho) ke liye sirf 20% payment aadhi website deliver hone ke baad li jati hai, aur baqi 80% final delivery par. Payment aap JazzCash, EasyPaisa, Bank Transfer (Raast) ya Wise ke zariye kar sakte hain.",
  },
  {
    q: "Website banne mein kitna time lagta hai?",
    a: "Landing pages aur simple 1–3 page websites aam tor par 2 se 4 din mein mukammal ho jati hain. Standard multi-page business websites 5 se 7 din mein, aur full ecommerce stores ya web apps 10 se 14 din mein deliver hoti hain.",
  },
  {
    q: "Kya aap Domain aur Hosting ka setup bhi karke denge?",
    a: "Jee bilkul! Agar aapke paas domain aur hosting pehle se nahi hai, toh domain purchase se lekar DNS setup, SSL security certificate, aur website live karne tak ka sara setup hum handle karte hain.",
  },
  {
    q: "Website live hone ke baad support ya changes milenge?",
    a: "Har project ke sath free post-launch support shamil hai. Website live hone ke baad agar aapko koi text update karwana ho, image badalni ho, ya koi chota fix chahiye ho, toh baghair kisi extra charges ke hum foran kar dete hain.",
  },
];

const SERVICES = [
  {
    icon: Layout,
    title: "Landing Pages",
    description: "High-converting landing pages that turn visitors into customers.",
  },
  {
    icon: UserRound,
    title: "Portfolio Websites",
    description: "Elegant personal portfolios that make your work impossible to ignore.",
  },
  {
    icon: Building2,
    title: "Business Websites",
    description: "Professional websites that build trust and bring in local clients.",
  },
  {
    icon: ShoppingCart,
    title: "Ecommerce Websites",
    description: "Complete online stores with payments, orders and inventory built in.",
  },
  {
    icon: Code2,
    title: "Full Stack Web Apps",
    description: "Custom web applications with dashboards, logins and real-time data.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Cross-platform mobile apps for Android and iOS, built to perform.",
  },
];

const PROJECTS = [
  {
    name: "Kamran Cloth House",
    type: "E-commerce website",
    url: "https://kamranclothhouse.pk",
    domain: "kamranclothhouse.pk",
    price: "Rs 30,000",
    image: projectKamran,
  },
  {
    name: "Nexora",
    type: "Electronics e-commerce store",
    url: "https://www.nexorafashion.online",
    domain: "nexorafashion.online",
    price: "Rs 30,000",
    image: projectNexora,
  },
  {
    name: "Bannu Masala",
    type: "Business website",
    url: "https://bannumasala.com",
    domain: "bannumasala.com",
    price: "Rs 30,000",
    image: projectBannu,
  },
  {
    name: "Northlinks Broadband",
    type: "Static business website",
    url: "https://northlinksbroadband.vercel.app",
    domain: "northlinksbroadband.vercel.app",
    price: "Rs 8,000",
    image: projectNorthlinks,
  },
];

const REVIEWS = [
  {
    name: "Kamran Khan",
    business: "Kamran Cloth House",
    quote:
      "Hassan ne hamari online store zabardast bana di. Ab orders online aate hain aur site bohat fast chalti hai. Pura kaam waqt par deliver kiya. Highly recommended!",
  },
  {
    name: "Hassan Irfan & Abubakar",
    business: "Nexora",
    quote:
      "Hamara electronics store bohat khoobsurat aur fast banaya hai. Product catalog, cart aur checkout bilkul smooth hain. Hassan bhai ka kaam 10/10 hai!",
  },
  {
    name: "Irfan Khan",
    business: "Bannu Masala",
    quote:
      "Bohat professional kaam kiya bhai ne. Website hamare business ke liye bilkul sahi design hui, aur mobile pe bhi perfect chalti hai. Shukriya Hassan!",
  },
  {
    name: "Abdul Qadir Jan",
    business: "Northlinks Broadband",
    quote:
      "Kaam ki quality lajawab hai. Website saaf, fast aur har device par achhi lagti hai. Hassan ke sath kaam karne ka maza hi kuch aur hai.",
  },
];


const PRICING_PLANS = [
  {
    name: "Landing Page",
    badge: "Quick 2–3 Days",
    price: "Rs 4,999 – 7,999",
    period: "one-time",
    description: "Ideal for portfolios, single-product campaigns, and fast business launches.",
    features: [
      "1–3 Custom Modern Pages",
      "Mobile & Tablet Responsive",
      "WhatsApp & Direct Contact Form",
      "Ultra-Fast Loading Speed",
      "Free Deployment & Setup",
      "100% Payment After Work",
    ],
    popular: false,
    whatsappMsg: "Hi Hassan! I'm interested in the Landing Page package.",
  },
  {
    name: "Business Website",
    badge: "Most Popular",
    price: "Rs 14,999 – 24,999",
    period: "one-time",
    description: "Complete professional web presence to build trust and win customers.",
    features: [
      "4–8 Complete Custom Pages",
      "Modern UI/UX & Brand Design",
      "Google Map & Local SEO Setup",
      "Lead Capture & Live WhatsApp Chat",
      "Domain & Hosting Configuration",
      "15 Days Free Post-Launch Support",
    ],
    popular: true,
    whatsappMsg: "Hi Hassan! I'm interested in the Business Website package.",
  },
  {
    name: "Ecommerce Store",
    badge: "Full Solution",
    price: "Rs 29,999+",
    period: "starting from",
    description: "Sell products online with payment gateways, order tracking, and inventory.",
    features: [
      "Unlimited Products & Categories",
      "Payment Gateways (COD, Bank, Online)",
      "Admin Dashboard & Order Management",
      "Speed & Mobile Commerce Optimized",
      "20% Half Work • 80% On Completion",
      "30 Days Free Priority Support",
    ],
    popular: false,
    whatsappMsg: "Hi Hassan! I'm interested in the Ecommerce / Full Stack package.",
  },
];


function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className ?? ""}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

// Hook: defer mounting heavy sections until they near the viewport
function useLazyMount(rootMargin = "200px") {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (mounted) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          obs.disconnect();
        }
      },
      { rootMargin }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [mounted, rootMargin]);
  return { ref, mounted };
}

function LazySection({ children, minHeight = "400px" }: { children: ReactNode; minHeight?: string }) {
  const { ref, mounted } = useLazyMount();
  return (
    <div ref={ref} style={{ minHeight: mounted ? undefined : minHeight }}>
      {mounted ? children : null}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-4 text-base text-muted-foreground">{subtitle}</p> : null}
    </Reveal>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center px-4 sm:px-6">
        <a href="/" className="flex min-w-0 items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Code2 className="size-4" />
          </span>
          <span className="truncate font-display text-lg font-bold tracking-tight text-foreground">
            Hassan Wali
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="ml-3 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-glow transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="size-4" />
            Hire Me
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 shrink-0 place-items-center rounded-lg border border-border text-foreground md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
          >
            <MessageCircle className="size-4" />
            Let's Work Together
          </a>
        </nav>
      ) : null}
    </header>
  );
}


const HERO_SLIDES = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "ecommerce", label: "Stores", icon: ShoppingCart },
  { id: "business", label: "Websites", icon: Building2 },
  { id: "apps", label: "Apps", icon: Smartphone },
  { id: "results", label: "Results", icon: ShieldCheck },
];

function HeroCardDeck() {
  const [state, setState] = useState({ active: 0, prev: 0 });
  const { active, prev } = state;
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = HERO_SLIDES.length;

  const goTo = (nextIdx: number) => {
    setState((s) => ({ active: ((nextIdx % total) + total) % total, prev: s.active }));
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setState((s) => ({ active: (s.active + 1) % total, prev: s.active }));
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, total]);

  const goPrev = () => goTo(active - 1);
  const goNext = () => goTo(active + 1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (diff > 40) goNext();
      else if (diff < -40) goPrev();
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const getOffset = (i: number, center: number) => {
    let o = (i - center + total) % total;
    if (o > total / 2) o -= total;
    return o;
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[340px] sm:max-w-[430px] select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Rich ambient cobalt & sky glow behind glass stack */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_50%_40%,oklch(0.55_0.18_255_/_28%),oklch(0.70_0.14_235_/_14%)_50%,transparent_75%)] blur-2xl"
      />

      {/* 3D Stacked Glass Cards Stage */}
      <div className="relative h-[400px] sm:h-[430px] w-full [perspective:1200px]">
        {HERO_SLIDES.map((slide, i) => {
          const offset = getOffset(i, active);
          const prevOffset = getOffset(i, prev);
          const isWrapping = Math.abs(offset - prevOffset) > 2;
          const isActive = offset === 0;

          let transformStyle = "";
          let zIndex = 10;
          let opacity = 0;

          if (offset === 0) {
            transformStyle = "translate3d(0%, 0, 0) scale(1) rotateY(0deg)";
            zIndex = 30;
            opacity = 1;
          } else if (offset === -1) {
            transformStyle = "translate3d(-19%, 0, 0) scale(0.87) rotateY(6deg)";
            zIndex = 20;
            opacity = 0.85;
          } else if (offset === 1) {
            transformStyle = "translate3d(19%, 0, 0) scale(0.87) rotateY(-6deg)";
            zIndex = 20;
            opacity = 0.85;
          } else if (offset === -2) {
            transformStyle = "translate3d(-32%, 0, 0) scale(0.75) rotateY(10deg)";
            zIndex = isWrapping ? 1 : 10;
            opacity = isWrapping ? 0 : 0.52;
          } else {
            transformStyle = "translate3d(32%, 0, 0) scale(0.75) rotateY(-10deg)";
            zIndex = isWrapping ? 1 : 10;
            opacity = isWrapping ? 0 : 0.52;
          }

          return (
            <div
              key={slide.id}
              onClick={() => !isActive && goTo(i)}
              style={{
                transform: transformStyle,
                zIndex,
                opacity,
                transition: isWrapping
                  ? "opacity 220ms ease-out"
                  : "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 450ms ease",
              }}
              className={`absolute inset-x-4 sm:inset-x-6 top-0 bottom-0 overflow-hidden rounded-[2rem] border will-change-transform ${
                isActive
                  ? "border-white/85 bg-white/75 shadow-[0_24px_54px_-14px_rgba(30,58,138,0.26),inset_0_1px_1px_rgba(255,255,255,0.95)] ring-1 ring-white/50"
                  : "border-white/70 bg-white/55 shadow-[0_14px_34px_-12px_rgba(30,58,138,0.16),inset_0_1px_1px_rgba(255,255,255,0.8)] cursor-pointer hover:bg-white/65"
              }`}
            >
              {/* Subtle specular glass sheen (pure CSS gradient, zero blur cost) */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/60 via-transparent to-primary/10"
              />

              {/* Slide 1: Hassan Wali Portrait */}
              {slide.id === "profile" && (
                <div className="relative flex h-full flex-col justify-between bg-gradient-to-b from-primary/15 via-white/35 to-white/65">
                  <div className="relative z-20 flex items-center justify-between px-4 pt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/45 px-3 py-1 text-[11px] font-bold text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]">
                      <Star className="size-3.5 fill-amber-500 text-amber-500" />
                      5.0 Rating
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/45 px-3 py-1 text-[11px] font-semibold text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]">
                      <span className="size-2 rounded-full bg-emerald-500" />
                      Available
                    </span>
                  </div>

                  <div className="relative flex-1 overflow-hidden">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 size-44 rounded-full bg-primary/25 blur-2xl"
                    />
                    <img
                      src={hassanHero}
                      alt="Hassan Wali, full stack web developer"
                      className="relative z-10 mx-auto h-full w-full object-contain object-bottom drop-shadow-xl [mask-image:linear-gradient(to_bottom,black_80%,transparent_98%)]"
                      loading="eager"
                      fetchPriority="high"
                      width="460"
                      height="460"
                      decoding="async"
                    />
                  </div>

                  <div className="relative z-20 border-t border-white/65 bg-white/45 px-4 pt-3 pb-12">
                    <p className="font-display text-sm font-bold text-foreground">Hassan Wali</p>
                    <p className="text-[11px] text-foreground/75">
                      Full Stack Web &amp; App Developer • Chitral, PK
                    </p>
                  </div>
                </div>
              )}

              {/* Slide 2: E-Commerce Stores */}
              {slide.id === "ecommerce" && (
                <div className="relative flex h-full flex-col justify-end overflow-hidden">
                  <img
                    src={projectNexora}
                    alt="Nexora Electronics E-commerce Store"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    loading="lazy"
                    width="1088"
                    height="608"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/15 to-transparent"
                  />
                  <span className="absolute top-4 left-4 z-20 rounded-full border border-white/70 bg-white/45 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]">
                    E-Commerce
                  </span>
                  <div className="relative z-20 m-3 mb-12 rounded-2xl border border-white/65 bg-white/55 p-4 shadow-[0_8px_32px_rgba(15,23,42,0.14),inset_0_1px_1px_rgba(255,255,255,0.85)]">
                    <h3 className="font-display text-base font-bold text-foreground">
                      Online Stores That Sell
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-foreground/85">
                      Nexora Electronics &amp; Kamran Cloth House — COD, online payments &amp; admin dashboard.
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 text-[10px] font-semibold text-primary">COD &amp; Online Pay</span>
                      <span className="rounded-full border border-white/70 bg-white/45 px-2.5 py-0.5 text-[10px] font-semibold text-foreground">Order Tracking</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 3: Business Websites */}
              {slide.id === "business" && (
                <div className="relative flex h-full flex-col justify-end overflow-hidden">
                  <img
                    src={projectBannu}
                    alt="Bannu Masala Business Website"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    loading="lazy"
                    width="1088"
                    height="608"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/15 to-transparent"
                  />
                  <span className="absolute top-4 left-4 z-20 rounded-full border border-white/70 bg-white/45 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.85)]">
                    Business Sites
                  </span>
                  <div className="relative z-20 m-3 mb-12 rounded-2xl border border-white/65 bg-white/55 p-4 shadow-[0_8px_32px_rgba(15,23,42,0.14),inset_0_1px_1px_rgba(255,255,255,0.85)]">
                    <h3 className="font-display text-base font-bold text-foreground">
                      Fast Business Websites
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-foreground/85">
                      Bannu Masala &amp; Northlinks Broadband — mobile responsive &amp; Google SEO ready.
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full border border-primary/30 bg-primary/15 px-2.5 py-0.5 text-[10px] font-semibold text-primary">Local SEO</span>
                      <span className="rounded-full border border-white/70 bg-white/45 px-2.5 py-0.5 text-[10px] font-semibold text-foreground">2–4 Days Delivery</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 4: Mobile Apps & Custom Systems */}
              {slide.id === "apps" && (
                <div className="relative z-20 flex h-full flex-col justify-between bg-gradient-to-br from-primary/15 via-white/45 to-sky-400/15 p-5 pb-14">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl border border-white/70 bg-primary text-primary-foreground shadow-glow">
                      <Smartphone className="size-5" />
                    </span>
                    <span className="rounded-full border border-white/70 bg-white/45 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                      iOS &amp; Android
                    </span>
                  </div>

                  <div className="my-auto space-y-3">
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Mobile Apps &amp; Custom Systems
                    </h3>
                    <p className="text-xs leading-relaxed text-foreground/80">
                      Cross-platform mobile apps, client portals, real-time dashboards &amp; scalable backends.
                    </p>
                    <div className="space-y-2 pt-1">
                      {["Android & iOS Cross-Platform", "Custom Admin Dashboards", "React, Next.js & Node.js"].map((feat) => (
                        <div key={feat} className="flex items-center gap-2 rounded-xl border border-white/70 bg-white/45 px-3 py-2 text-xs font-medium text-foreground shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]">
                          <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Slide 5: Results & Zero-Risk Guarantee */}
              {slide.id === "results" && (
                <div className="relative z-20 flex h-full flex-col justify-between bg-gradient-to-br from-emerald-400/15 via-white/50 to-primary/15 p-5 pb-14">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-2xl border border-white/70 bg-emerald-600 text-white shadow-sm">
                      <ShieldCheck className="size-5" />
                    </span>
                    <span className="rounded-full border border-white/70 bg-white/45 px-2.5 py-1 text-xs text-amber-500 shadow-sm">
                      ★★★★★
                    </span>
                  </div>

                  <div className="my-auto space-y-3">
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Zero-Risk &amp; Proven Results
                    </h3>
                    <div className="rounded-2xl border border-white/70 bg-white/45 p-3.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]">
                      <p className="text-xs italic leading-relaxed text-foreground/90">
                        "Hamara electronics store bohat khoobsurat aur fast banaya hai. Hassan bhai ka kaam 10/10 hai!"
                      </p>
                      <p className="mt-2 text-[11px] font-semibold text-primary">
                        — Hassan Irfan &amp; Abubakar (Nexora)
                      </p>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-800">
                      <Check className="size-4 shrink-0" />
                      <span>100% Pay After Work on Landing Pages</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Active Glass Card Footer Bar */}
              <div
                className={`absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-white/60 bg-white/45 px-4 py-2 transition-opacity duration-300 ${
                  isActive ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                <span className="font-mono text-[11px] font-semibold text-foreground/75">
                  0{active + 1} / 0{total}
                </span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-primary/15">
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${((active + 1) / total) * 100}%` }}
                  />
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goPrev();
                    }}
                    aria-label="Previous slide"
                    className="grid size-6 place-items-center rounded-full border border-white/70 bg-white/45 text-foreground shadow-sm transition-colors hover:border-primary/60 hover:bg-primary/85 hover:text-white"
                  >
                    <ChevronLeft className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goNext();
                    }}
                    aria-label="Next slide"
                    className="grid size-6 place-items-center rounded-full border border-white/70 bg-white/45 text-foreground shadow-sm transition-colors hover:border-primary/60 hover:bg-primary/85 hover:text-white"
                  >
                    <ChevronRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ref-Style Glossy Frosted Glass Bottom Dock */}
      <div className="mt-5 flex justify-center">
        <div className="inline-flex items-center gap-2 sm:gap-4 rounded-full border border-white/75 bg-white/35 px-4 py-2 shadow-[0_14px_34px_-10px_rgba(30,58,138,0.22),inset_0_1px_2px_rgba(255,255,255,0.9)] backdrop-blur-xl">
          {HERO_SLIDES.map((slide, i) => {
            const Icon = slide.icon;
            const isCurrent = i === active;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${slide.label} card`}
                className="group flex flex-col items-center gap-1 focus:outline-none"
              >
                <span
                  className={`grid size-9 sm:size-10 place-items-center rounded-full border transition-transform duration-300 ${
                    isCurrent
                      ? "scale-105 border-white/85 bg-primary/85 text-white shadow-[0_0_20px_rgba(37,99,235,0.45)] ring-2 ring-white/75"
                      : "border-white/65 bg-white/35 text-foreground/80 hover:bg-white/60 hover:text-primary"
                  }`}
                >
                  <Icon className="size-4" />
                </span>
                <span
                  className={`text-[10px] font-semibold transition-colors ${
                    isCurrent ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  {slide.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent-glow blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-primary shadow-glow" />
            Available for new projects
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Hassan Wali
          </h1>
          <p className="mt-3 font-display text-xl font-semibold text-primary sm:text-2xl">
            Full Stack Web Developer &amp; App Builder
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build fast, modern websites that grow your business. From landing pages to full
            e-commerce stores and mobile apps — designed, built and delivered with care.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
            >
              <MessageCircle className="size-5" />
              Let's Work Together
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3.5 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              View My Work
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Based in Chitral, KPK — delivering fast websites across Pakistan & worldwide
          </p>
        </Reveal>

        <Reveal delay={150}>
          <HeroCardDeck />
        </Reveal>
      </div>
    </section>
  );
}



function StatsBar() {
  const stats = [
    {
      stat: "100%",
      label: "Satisfaction",
      desc: "Zero-risk policy — pay 100% after work completion",
      icon: ShieldCheck,
    },
    {
      stat: "2–4 Days",
      label: "Fast Turnaround",
      desc: "Fast on-time delivery for landing & business sites",
      icon: Clock,
    },
    {
      stat: "24/7",
      label: "Direct Support",
      desc: "Direct WhatsApp communication without middleman",
      icon: MessageCircle,
    },
  ];

  return (
    <section className="border-t border-border bg-surface/40 py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((item, i) => (
            <Reveal key={item.label} delay={i * 100}>
              <div className="flex items-center gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold tracking-tight text-foreground">
                      {item.stat}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="border-y border-border bg-surface/50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Modern Technologies &amp; Frameworks I Build With
        </p>
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border border-border/80 bg-card px-2.5 sm:px-3.5 py-2 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-primary/40"
            >
              <span className="size-2 shrink-0 rounded-full bg-primary" />
              <span className="text-xs sm:text-sm font-semibold text-foreground whitespace-nowrap">
                {tech.name}
              </span>
              <span className="hidden sm:inline text-[11px] text-muted-foreground whitespace-nowrap">
                ({tech.category})
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Services"
          title="What I Can Build For You"
          subtitle="Everything you need to take your business online — designed, developed and delivered end to end."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCover({ image, name }: { image: string; name: string }) {
  return (
    <div className="relative h-44 overflow-hidden rounded-t-2xl border-b border-border bg-surface">
      <img
        src={image}
        alt={`${name} website preview`}
        width={1088}
        height={608}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
      />
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Recent Work"
          subtitle="Real projects for real businesses — each one live and working today."
        />
        <Reveal className="mt-14" delay={80}>
          <div
            id="hustle-city"
            className="group relative overflow-hidden rounded-3xl border border-emerald-400/30 bg-[radial-gradient(circle_at_85%_15%,rgba(16,185,129,0.24),transparent_34%),linear-gradient(135deg,#071b18,#0f2f28_52%,#11243b)] p-6 text-white shadow-[0_24px_70px_-28px_rgba(5,150,105,0.65)] sm:p-10"
          >
            <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-emerald-400/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                  <Building2 className="size-4" />
                  Interactive 3D Experience
                </div>
                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Hustle City — Apna plot dhoondhein
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-emerald-50/75 sm:text-lg">
                  Ek realistic 3D city experience jahan visitors apna plot explore
                  kar sakte hain. Instagram videos ke viewers ko seedha yahan bhejein
                  aur unhein apni city asani se dikhayein.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="/Hustle_City.html"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/30 transition-all hover:-translate-y-0.5 hover:bg-emerald-400"
                  >
                    Explore Hustle City
                    <ArrowUpRight className="size-4" />
                  </a>
                  <a
                    href="https://wa.me/923474054450?text=Hi%20Hassan!%20I%20saw%20Hustle%20City%20and%20I%20want%20to%20ask%20about%20a%20plot."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-emerald-300/60 hover:bg-white/10"
                  >
                    Ask About a Plot
                    <MessageCircle className="size-4" />
                  </a>
                </div>
              </div>
              <div className="relative hidden min-w-[230px] place-items-center lg:grid">
                <div className="grid size-44 place-items-center rounded-full border border-emerald-300/25 bg-emerald-300/10 shadow-[0_0_80px_rgba(16,185,129,0.18)]">
                  <div className="grid size-28 place-items-center rounded-full border border-emerald-200/20 bg-emerald-400/15">
                    <Building2 className="size-14 text-emerald-200" strokeWidth={1.25} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.name} delay={i * 100}>
              <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <ProjectCover image={project.image} name={project.name} />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
                    <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {project.price}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{project.type}</p>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  >
                    Visit Live Site
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Reviews"
          title="What Clients Say"
          subtitle="Feedback straight from the people I've built for."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="flex gap-1 text-primary" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-primary" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">
                  "{review.quote}"
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                    {review.name.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-foreground">
                      {review.name}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {review.business}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="border-t border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, Honest Pricing"
          subtitle="Clear rates with no hidden costs. Every project gets a fixed quote before work starts."
        />

        {/* Modern 3-Column Pricing Cards */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3 items-stretch">
          {PRICING_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100} className="flex">
              <div
                className={`relative flex w-full flex-col justify-between rounded-3xl border p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular
                    ? "border-primary bg-card shadow-xl ring-2 ring-primary/20"
                    : "border-border bg-card shadow-card hover:border-primary/40"
                }`}
              >
                {plan.popular ? (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md">
                    ★ Most Popular
                  </div>
                ) : null}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-foreground">
                      {plan.name}
                    </h3>
                    {!plan.popular && plan.badge ? (
                      <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                        {plan.badge}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>

                  <div className="mt-5 border-b border-border pb-5">
                    <div className="flex flex-wrap items-baseline gap-1.5">
                      <span className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-tight text-foreground whitespace-nowrap">
                        {plan.price}
                      </span>
                      <span className="text-xs text-muted-foreground">({plan.period})</span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                          <Check className="size-3.5" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <a
                    href={`https://wa.me/923474054450?text=${encodeURIComponent(plan.whatsappMsg)}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${
                      plan.popular
                        ? "bg-primary text-primary-foreground shadow-glow hover:bg-primary/90"
                        : "border border-border bg-secondary/50 text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    <MessageCircle className="size-4" />
                    Get Started
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mobile App & Custom Solution Banner */}
        <Reveal delay={300} className="mt-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:p-8 shadow-card">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Smartphone className="size-6" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-display text-lg font-bold text-foreground">
                    Cross-Platform Mobile App &amp; Web Systems
                  </h4>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    Custom Quote
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Custom iOS &amp; Android apps, client dashboards, and automated web apps built to scale.
                </p>
              </div>
            </div>
            <a
              href={`https://wa.me/923474054450?text=${encodeURIComponent("Hi Hassan! I'd like to discuss a custom Mobile App or Web App project.")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <MessageCircle className="size-4" />
              Discuss Custom Project
            </a>
          </div>
        </Reveal>

        {/* Client-First Payment Policy */}
        <Reveal delay={400} className="mt-8">
          <div className="rounded-3xl border border-primary/20 bg-primary/5 p-6 sm:p-8 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <ShieldCheck className="size-5" />
              </span>
              <div>
                <h4 className="font-display text-lg font-bold text-foreground">
                  Zero-Risk Client Payment Policy
                </h4>
                <p className="text-xs text-muted-foreground">
                  Fair, transparent terms designed for your peace of mind
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border/80 bg-card p-5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                  <Check className="size-3.5" /> 100% After Completion
                </span>
                <p className="mt-2.5 text-sm font-bold text-foreground">
                  Landing Pages &amp; Simple Websites
                </p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Kaam mukammal dekhne aur pasand aane ke baad payment karein. Koi advance nahi.
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  <Clock className="size-3.5" /> 20% Half Work • 80% On Completion
                </span>
                <p className="mt-2.5 text-sm font-bold text-foreground">
                  Custom &amp; Full E-Commerce Stores
                </p>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  Sirf custom domain aur setup expenses ke liye 20% aadhi website dekhne ke baad, baqi 80% final delivery par.
                </p>
              </div>
            </div>

            {/* Payment methods */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-primary/10 pt-4 text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">Supported Payment Methods:</span>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg border border-border bg-card px-3 py-1 font-medium shadow-sm">JazzCash</span>
                <span className="rounded-lg border border-border bg-card px-3 py-1 font-medium shadow-sm">EasyPaisa</span>
                <span className="rounded-lg border border-border bg-card px-3 py-1 font-medium shadow-sm">Raast / Bank Transfer</span>
                <span className="rounded-lg border border-border bg-card px-3 py-1 font-medium shadow-sm">Wise / International</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-glow blur-[110px]"
      />
      <Reveal className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Ready to start your project?
        </h2>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Tell me about your idea and I'll reply within a few hours with a plan and a quote.
          Based in Chitral, Khyber Pakhtunkhwa — working with businesses across Pakistan and worldwide.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] active:scale-95"
        >
          <MessageCircle className="size-6" />
          Chat on WhatsApp
        </a>
        <p className="mt-4 text-sm text-muted-foreground">Fast replies — usually within hours</p>
      </Reveal>
    </section>
  );
}


function FAQ() {
  return (
    <section id="faq" className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Answers to common questions about payment, timelines, and how we work together."
        />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQS.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="rounded-2xl border border-border bg-card px-6 py-1 shadow-card"
              >
                <AccordionTrigger className="text-left font-display text-base font-semibold text-foreground hover:no-underline hover:text-primary">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground pt-1 pb-4">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-[0_10px_25px_-5px_rgba(37,211,102,0.6)] focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
    >
      <svg
        className="size-7 fill-white"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.05 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex items-center gap-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Code2 className="size-4" />
            </span>
            <span className="font-display text-base font-bold text-foreground">Hassan Wali</span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 Hassan Wali — Web Developer in Chitral, KPK, Pakistan. All rights reserved.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground"
          >
            <MessageCircle className="size-4" />
            wa.me/923474054450
          </a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  const siteUrl = "https://webdevhassan.vercel.app/";
  const heroImageUrl = hassanHero.startsWith("http")
    ? hassanHero
    : `https://webdevhassan.vercel.app${hassanHero.startsWith("/") ? "" : "/"}${hassanHero}`;

  const structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "#hassan-wali",
        name: "Hassan Wali",
        url: siteUrl,
        image: heroImageUrl,
        jobTitle: "Full Stack Web Developer & App Builder",
        description:
          "Professional web developer and mobile app creator from Chitral, Khyber Pakhtunkhwa, Pakistan.",
        telephone: "+923474054450",
        homeLocation: {
          "@type": "Place",
          name: "Chitral, Khyber Pakhtunkhwa, Pakistan",
        },
        nationality: { "@type": "Country", name: "Pakistan" },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Chitral Town",
          addressLocality: "Chitral",
          addressRegion: "Khyber Pakhtunkhwa",
          postalCode: "17200",
          addressCountry: "PK",
        },
        knowsAbout: [
          "Web Development",
          "Full Stack Web Development",
          "React",
          "Next.js",
          "Node.js",
          "TypeScript",
          "Mobile App Development",
          "E-Commerce Solutions",
          "Landing Pages",
          "SEO Optimization",
        ],
        areaServed: [
          { "@type": "City", name: "Chitral" },
          { "@type": "AdministrativeArea", name: "Khyber Pakhtunkhwa" },
          { "@type": "Country", name: "Pakistan" },
          { "@type": "Place", name: "Worldwide" },
        ],
      },
      {
        "@type": ["ProfessionalService", "LocalBusiness"],
        "@id": "#hassan-wali-services",
        name: "Hassan Wali — Web Development & App Services",
        url: siteUrl,
        image: heroImageUrl,
        description:
          "Full-stack web development, custom business websites, ecommerce stores, and mobile applications based in Chitral, KPK, Pakistan.",
        telephone: "+923474054450",
        priceRange: "PKR 4,999 - PKR 50,000+",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Chitral Town",
          addressLocality: "Chitral",
          addressRegion: "Khyber Pakhtunkhwa",
          postalCode: "17200",
          addressCountry: "PK",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 35.851,
          longitude: 71.7864,
        },
        openingHours: "Mo-Su 09:00-22:00",
        areaServed: [
          { "@type": "City", name: "Chitral" },
          { "@type": "AdministrativeArea", name: "Khyber Pakhtunkhwa" },
          { "@type": "Country", name: "Pakistan" },
          { "@type": "Place", name: "Worldwide" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "Who is Hassan Wali?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Hassan Wali is a full stack web developer and app builder based in Chitral, Khyber Pakhtunkhwa, Pakistan, serving clients across Pakistan (Peshawar, Islamabad, Lahore, Karachi) and worldwide.",
            },
          },
          {
            "@type": "Question",
            name: "Are you available for web development projects in Chitral and Pakistan?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! Hassan works with local businesses in Chitral, companies across Pakistan, as well as international clients worldwide for websites, e-commerce, and mobile apps.",
            },
          },
          {
            "@type": "Question",
            name: "How to contact Hassan Wali for web development?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can reach Hassan directly on WhatsApp at +92 347 4054450 for a fast quote and project consultation.",
            },
          },
        ],
      },
    ],
  });
  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData }}
      />
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <TechStack />
        <Services />
        <Projects />
        <LazySection minHeight="600px"><Reviews /></LazySection>
        <LazySection minHeight="800px"><Pricing /></LazySection>
        <LazySection minHeight="400px"><FAQ /></LazySection>
        <LazySection minHeight="400px"><Contact /></LazySection>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
