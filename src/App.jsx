import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  CircleDollarSign,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  Code2,
  Database,
  FileCheck2,
  FileText,
  Globe,
  Headset,
  House,
  Laptop,
  Linkedin,
  MapPin,
  Mail,
  MessagesSquare,
  Menu,
  Monitor,
  Radio,
  Route,
  Search,
  Send,
  Sun,
  Moon,
  Timer,
  Truck,
  UserRound,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { certifications, profile } from "@/data/profile";

const navItems = [
  { label: "HOME", href: "#home", icon: House },
  { label: "SERVICES", href: "#services", icon: BriefcaseBusiness },
  { label: "TOOLS", href: "#tools", icon: Wrench },
  { label: "ABOUT", href: "#about", icon: UserRound },
  { label: "CERTIFICATIONS", href: "#certifications", icon: BadgeCheck },
  { label: "CONTACT", href: "#contact", icon: Mail },
];

const freightBrokerServices = [
  {
    icon: ClipboardList,
    title: "Booking & Quoting Support",
    description: "Gather the details brokers need to request quotes and prepare load bookings.",
    bullets: ["Collect lane, freight, and timing details", "Request and organize carrier quotes", "Record rates and booking confirmations"],
  },
  {
    icon: Truck,
    title: "Dispatch Support",
    description: "Coordinate appointments and load details so drivers know where to go and when.",
    bullets: ["Schedule pickup and delivery appointments", "Share load instructions with drivers", "Escalate schedule changes promptly"],
  },
  {
    icon: MapPin,
    title: "Track & Trace",
    description: "Keep shipment progress visible with accurate check-ins from pickup through delivery.",
    bullets: ["Record pickup and delivery milestones", "Follow up on carrier check-ins", "Flag delays or missing updates"],
  },
  {
    icon: MessagesSquare,
    title: "Customer & Carrier Support",
    description: "Keep customers and carrier partners informed with timely, professional communication.",
    bullets: ["Confirm receipt of load details", "Send clear updates to the right contacts", "Route questions and exceptions for follow-up"],
  },
  {
    icon: Database,
    title: "Data Entry & Admin Support",
    description: "Maintain complete, accurate shipment records that are easy to find and follow up on.",
    bullets: ["Update load boards and CRM records", "Organize emails, files, and spreadsheets", "Check records for missing information"],
  },
];

const truckDispatcherServices = [
  {
    icon: Search,
    title: "Load Searching",
    description: "Find available loads that fit the truck, preferred lanes, and schedule.",
    bullets: ["Review load boards for suitable options", "Compare lanes, equipment, and timing", "Share promising loads for approval"],
  },
  {
    icon: CircleDollarSign,
    title: "Rate Negotiation",
    description: "Help communicate rate offers and keep agreed pricing clear before booking.",
    bullets: ["Review the posted rate and load details", "Share counteroffers with brokers", "Confirm the agreed rate in writing"],
  },
  {
    icon: Route,
    title: "Route Planning",
    description: "Prepare a practical trip plan around the pickup, delivery, and appointment windows.",
    bullets: ["Check distance and estimated transit time", "Note appointment times and route constraints", "Share the route plan with the driver"],
  },
  {
    icon: Headset,
    title: "Driver Support",
    description: "Keep drivers informed and help resolve questions while they are on a load.",
    bullets: ["Send dispatch instructions and contacts", "Check in at key trip milestones", "Escalate delays or roadside issues"],
  },
  {
    icon: Timer,
    title: "Detention & Layover",
    description: "Track extended waits at pickup or delivery and prepare supporting details for review.",
    bullets: ["Record arrival, departure, and wait times", "Gather notes or supporting receipts", "Prepare detention or layover details for review"],
  },
  {
    icon: FileCheck2,
    title: "BOL / POD Paperwork",
    description: "Keep the bill of lading from pickup and signed proof of delivery organized for load closeout.",
    bullets: ["Confirm the BOL is ready at pickup", "Collect the signed POD after delivery", "File documents with the correct load"],
  },
];

const developerServices = [
  {
    icon: Monitor,
    title: "Responsive websites",
    description: "Clean, easy-to-use pages that adjust smoothly to every screen.",
    bullets: ["Mobile-first page layouts", "Readable content and navigation", "Clear calls to action"],
  },
  {
    icon: Globe,
    title: "Static websites",
    description: "Fast, lightweight informational websites with content that stays simple to manage.",
    bullets: ["Multi-page business and portfolio sites", "Optimized assets and page loading", "Straightforward content updates"],
  },
  {
    icon: Code2,
    title: "Full-Stack Websites",
    description: "Complete websites that connect an interactive front end to server-side features and data.",
    bullets: ["React interfaces and reusable components", "Backend logic and API connections", "Data-backed forms and workflows"],
  },
];

const serviceTabs = [
  { id: "broker", label: "Freight Broker VA", services: freightBrokerServices },
  { id: "dispatcher", label: "Truck Dispatcher VA", services: truckDispatcherServices },
  { id: "web", label: "Web Development", services: developerServices },
];

const serviceBenefits = [
  { icon: Workflow, label: "Organize Loads" },
  { icon: BadgeCheck, label: "Find Trusted Carriers & Brokers" },
  { icon: Truck, label: "Share Real-Time Transit Updates" },
  { icon: FileText, label: "Secure Important Documents" },
  { icon: Check, label: "Monitor Through Successful Delivery" },
];

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="section-kicker mb-3 text-[11px] font-bold uppercase">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-4xl md:text-[2.8rem]">
        {title}
      </h2>
      {description && <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>}
    </div>
  );
}

function BrandMark({ compact = false }) {
  return (
    <a href="#home" className="group inline-flex items-center gap-3" aria-label={`${profile.firstName}, home`}>
      <span className="flex size-10 items-center justify-center rounded-[14px] bg-ink font-display text-sm font-extrabold tracking-[-.07em] text-white shadow-sm transition-transform group-hover:-rotate-3">
        J<span className="text-orange">.</span>F
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-[15px] font-bold tracking-[-0.02em]">{profile.firstName}</span>
          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[.16em] text-muted-foreground">VA + Web</span>
        </span>
      )}
    </a>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/[.06] bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <BrandMark />
        <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="group origin-center inline-flex items-center gap-2 text-[12px] font-semibold tracking-[.08em] text-muted-foreground transition-all duration-700 ease-out hover:scale-110 hover:text-[#b96737] focus-visible:scale-110 focus-visible:text-[#b96737]">
              <item.icon aria-hidden="true" className="size-[18px] shrink-0 transition-colors duration-700 group-hover:text-[#b96737] group-focus-visible:text-[#b96737]" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div role="group" aria-label="Theme options preview" className="hidden items-center rounded-full border border-ink/10 bg-white/85 p-1 shadow-sm lg:inline-flex">
          <span aria-current="true" className="inline-flex h-8 items-center gap-1.5 rounded-full bg-ink px-3 text-[11px] font-semibold text-white">
            <Sun aria-hidden="true" className="size-3.5" /> Light
          </span>
          <span className="inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold text-muted-foreground">
            <Moon aria-hidden="true" className="size-3.5" /> Dark
          </span>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-ink/[.06] bg-paper px-5 py-3 lg:hidden">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu} className="flex items-center justify-between border-b border-ink/[.06] py-3 text-sm font-semibold tracking-[.08em] text-ink transition-colors hover:text-[#b96737] focus-visible:text-[#b96737] last:border-0">
              <span className="flex items-center gap-3"><item.icon aria-hidden="true" className="size-[18px] shrink-0 text-[#b96737]" />{item.label}</span><ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function HeroPortrait() {
  const roles = [
    { icon: Headset, label: "Freight Broker VA", side: "right", top: "top-[35%]" },
    { icon: Truck, label: "Truck Dispatcher VA", side: "right", top: "top-[56%]" },
    { icon: Laptop, label: "Website Developer", side: "left", top: "top-[73%]" },
  ];

  return (
    <div className="relative mx-auto h-[min(60svh,460px)] min-h-[320px] w-full max-w-[520px] lg:h-[min(80svh,680px)] lg:min-h-[540px] lg:translate-y-1">
      <div className="hero-portrait-backdrop absolute inset-x-[2%] bottom-[5%] top-[4%]" aria-hidden="true" />
      <div className="absolute right-[5%] top-[18%] size-24 rounded-full bg-[#fff0e2]/80 blur-2xl" aria-hidden="true" />
      <div className="absolute bottom-[16%] left-[4%] size-32 rounded-full bg-ink/30 blur-3xl" aria-hidden="true" />
      <div className="hero-grid absolute inset-x-[9%] bottom-[7%] top-[12%] rounded-[2.5rem] opacity-45" aria-hidden="true" />
      <img
        src="/john-portrait.png"
        alt={`Portrait of ${profile.firstName}, virtual assistant and web developer`}
        className="hero-portrait absolute bottom-[5%] left-1/2 z-10 h-[92%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_24px_28px_rgba(21,54,74,0.2)] lg:left-[4%] lg:translate-x-0"
      />
      <ul aria-label={`${profile.firstName}'s roles`} className="absolute inset-0 z-20">
        {roles.map(({ icon: Icon, label, side, top }) => (
          <li
            key={label}
            className={`role-pill-motion role-pill-${side} card-shadow absolute ${side === "left" ? "left-0" : "right-0"} ${top} flex items-center gap-2 rounded-full border border-[#b96737]/25 bg-[#fffaf5]/95 py-1.5 pl-1.5 pr-3 text-[10px] font-semibold text-ink backdrop-blur sm:gap-2.5 sm:py-2 sm:pr-4 sm:text-[11px]`}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-orange text-ink sm:size-9"><Icon aria-hidden="true" className="size-4 sm:size-[18px]" /></span>
            <span className="whitespace-nowrap">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute -left-48 top-20 size-[30rem] rounded-full bg-orange-soft/70 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl items-center gap-8 px-5 py-12 pb-24 sm:px-8 sm:py-14 sm:pb-24 lg:grid-cols-[1.05fr_.95fr] lg:gap-5 lg:px-12 lg:py-8 lg:pb-24">
        <div className="relative z-10 max-w-[630px]">
          <Badge className="mb-5 gap-2 px-3.5 py-1.5 text-[10px] uppercase tracking-[.13em]"><span className="availability-dot size-1.5 rounded-full bg-[#4f8e6a]" /> Virtual assistance <span className="text-ink/40">+</span> web development</Badge>
          <h1 className="font-display text-[3.15rem] font-extrabold uppercase leading-[.94] tracking-[-.065em] text-ink sm:text-7xl lg:text-[5.1rem]">
            It<span className="apostrophe-motion">’</span>s me<br />
            <span className="text-[#b96737]">{profile.firstName}</span>
          </h1>
          <p className="mt-5 max-w-[540px] text-[15px] leading-7 text-muted-foreground sm:text-base sm:leading-7">
            Growth has no finish line for me. As long as I’m living, I’ll keep learning, improving, and finding better ways to support the people I work with.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button asChild variant="warm" className="border border-white/50 bg-gradient-to-br from-[#ffd2ad] via-[#f3a064] to-[#da7847] text-ink shadow-[0_10px_24px_-14px_rgba(153,78,38,.7)]"><a href="#">Resume <ArrowUpRight aria-hidden="true" /></a></Button>
            <Button asChild variant="outline"><a href="#contact">Contact Me <ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
          <div className="mt-8 max-w-[560px] border-t border-ink/10 pt-5 sm:mt-9 sm:pt-6">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[.14em] text-[#a55b2b]">Work &amp; Internship Experience</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            {[
              { icon: Laptop, duration: "1 year", type: "Work", role: "Website Developer" },
              { icon: Truck, duration: "1 month", type: "Internship", role: "Freight Broker + Truck Dispatcher VA" },
            ].map(({ icon: Icon, duration, type, role }) => (
              <Card key={role} className="relative flex min-h-[120px] items-center gap-3 rounded-2xl border border-white/45 bg-gradient-to-br from-[#ffd2ad] via-[#f3a064] to-[#da7847] px-4 pb-4 pt-10 text-ink shadow-[0_12px_25px_-18px_rgba(153,78,38,0.65)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_30px_-18px_rgba(153,78,38,0.55)] sm:min-h-[132px] sm:gap-3.5 sm:px-4 sm:pb-5 sm:pt-11">
                <span className="absolute left-4 top-3 z-10 rounded-[8px] border border-white/70 bg-white/75 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[.1em] text-ink shadow-sm">{type}</span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/50 text-ink ring-1 ring-white/60 sm:size-10"><Icon aria-hidden="true" className="size-[18px] sm:size-5" /></span>
                <div className="min-w-0">
                  <p className="text-[13px] font-extrabold leading-tight text-ink sm:text-sm">{duration}</p>
                  <p className="mt-1 text-[11px] font-semibold leading-snug text-ink sm:text-xs">
                    {role === "Freight Broker + Truck Dispatcher VA" ? (
                      <>Freight Broker +<br /><span className="whitespace-nowrap">Truck Dispatcher VA</span></>
                    ) : role}
                  </p>
                </div>
              </Card>
            ))}
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px] lg:justify-self-end">
          <HeroPortrait />
        </div>
      </div>
      <a href="#services" className="group absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-[#b96737]/35 bg-white/90 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[.15em] text-muted-foreground shadow-[0_10px_28px_-15px_rgba(185,103,55,0.38)] ring-1 ring-[#b96737]/10 backdrop-blur-md transition-all duration-300 hover:border-[#b96737]/65 hover:bg-white hover:text-[#a55b2b] hover:shadow-[0_12px_32px_-14px_rgba(185,103,55,0.45)] lg:flex">
        <span className="flex size-7 items-center justify-center rounded-full bg-orange-soft text-[#a55b2b]"><ArrowDown className="scroll-cue-arrow size-4" /></span>
        Scroll to explore
      </a>
    </section>
  );
}

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <Card className="group relative h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-orange/35 hover:shadow-lg">
      <CardHeader className="pb-3">
        <span className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-orange-soft text-[#a85c31] transition-transform group-hover:rotate-[-4deg]"><Icon className="size-5" /></span>
        <CardTitle>{service.title}</CardTitle>
        <CardDescription>{service.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="mt-2 space-y-2.5">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-2.5 text-[13px] leading-5 text-muted-foreground">
              <span className="flex size-[19px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#74c991] to-[#278951] shadow-[0_3px_8px_-3px_rgba(39,137,81,.65)]">
                <Check aria-hidden="true" className="size-3 text-white" strokeWidth={3} />
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <span aria-hidden="true" className="absolute -bottom-12 -right-12 size-28 rounded-full bg-orange-soft opacity-40 transition-transform duration-300 group-hover:scale-125" />
    </Card>
  );
}

function Services() {
  const [activeTab, setActiveTab] = useState("broker");
  const currentTab = serviceTabs.find((tab) => tab.id === activeTab) ?? serviceTabs[0];

  function handleTabKeyDown(event, currentIndex) {
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % serviceTabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + serviceTabs.length) % serviceTabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = serviceTabs.length - 1;
    else return;

    event.preventDefault();
    const nextTab = serviceTabs[nextIndex];
    setActiveTab(nextTab.id);
    document.getElementById(`service-tab-${nextTab.id}`)?.focus();
  }

  return (
    <section id="services" className="border-y border-ink/[.06] bg-white/65">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-[clamp(1.6rem,3.1vw,3rem)] font-extrabold uppercase leading-tight tracking-[-.06em] text-ink lg:whitespace-nowrap">
            How can I help your freight business grow?
          </h2>
          <div className="relative mx-auto mt-8 w-full max-w-[1100px]" aria-label="Five steps to support a freight operation">
            <span aria-hidden="true" className="absolute bottom-6 left-[22px] top-6 w-[3px] rounded-full bg-gradient-to-b from-[#ffd2ad] via-[#f3a064] to-[#da7847] md:hidden" />
            <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-[23px] hidden h-[3px] rounded-full bg-gradient-to-r from-[#ffd2ad] via-[#f3a064] to-[#da7847] md:block" />
            <ol className="relative grid grid-cols-1 gap-3 md:grid-cols-5 md:gap-2">
              {serviceBenefits.map(({ icon: Icon, label }) => (
                <li key={label} className="group grid min-h-12 grid-cols-[48px_minmax(0,1fr)] items-center gap-3 md:flex md:min-w-0 md:flex-col md:gap-2.5 md:text-center">
                  <span className="flex size-12 origin-center items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#f5ad77] to-[#d96f3e] text-white shadow-[0_8px_18px_-10px_rgba(153,78,38,.8)] transition-transform duration-300 ease-out group-hover:scale-150">
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </span>
                  <span className="origin-center text-left text-[12px] font-semibold leading-4 text-ink transition-transform duration-300 ease-out group-hover:translate-y-3 group-hover:scale-105 md:mt-1.5 md:text-center md:text-[11px] lg:text-sm">{label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div role="tablist" aria-label="Service categories" className="mx-auto mt-10 grid w-full max-w-[900px] grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {serviceTabs.map(({ id, label }, index) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                id={`service-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="service-tab-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative isolate inline-flex min-h-12 w-full items-center justify-center overflow-hidden rounded-full border px-6 py-2.5 font-display text-[10px] font-extrabold uppercase tracking-[-.02em] transition-all duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b96737] focus-visible:ring-offset-2 sm:text-[11px] ${selected ? "border-white/50 text-ink shadow-[0_10px_24px_-14px_rgba(153,78,38,.7)]" : "border-ink/15 bg-white/75 text-ink shadow-[0_8px_22px_-18px_rgba(21,54,74,.4)] hover:-translate-y-0.5 hover:border-orange/55 hover:bg-orange/10"}`}
              >
                <span aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 rounded-full bg-gradient-to-br from-[#ffd2ad] via-[#f3a064] to-[#da7847] transition-opacity duration-500 ease-in-out ${selected ? "opacity-100" : "opacity-0"}`} />
                <span className={`relative z-10 font-display text-[10px] font-extrabold uppercase leading-tight tracking-[-.02em] transition-colors duration-500 ease-in-out sm:text-[11px] ${selected ? "!text-ink" : "text-ink"}`}>{label}</span>
              </button>
            );
          })}
        </div>

        <div id="service-tab-panel" role="tabpanel" aria-labelledby={`service-tab-${activeTab}`} className="mt-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {currentTab.services.map((service, index) => (
              <div
                key={service.title}
                className={`min-w-0 md:col-span-1 lg:col-span-2 ${
                  activeTab === "broker" && index === 3 ? "lg:col-start-2" : ""
                } ${
                  activeTab === "broker" && index === 4 ? "md:col-start-2 lg:col-start-4" : ""
                }`}
              >
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Tools() {
  const toolGroups = [
    {
      id: "broker",
      icon: Truck,
      title: "Freight Broker VA",
      tools: ["Load boards", "TMS platforms", "Tracking tools"],
      features: freightBrokerServices,
      video: { id: "GkYz6AFthMY", title: "How to Book Your First Load as a Freight Broker", note: "A step-by-step look at booking, carrier vetting, tracking, and delivery closeout." },
    },
    {
      id: "dispatcher",
      icon: Truck,
      title: "Truck Dispatcher VA",
      tools: ["Load boards", "TMS platforms", "Spreadsheets", "Email & calendars", "Shared documents"],
      features: truckDispatcherServices,
      video: { id: "mUg5DFbtIDA", title: "How Truck Dispatching Really Works", note: "A beginner-friendly walkthrough of load search, rate negotiation, driver updates, and paperwork." },
    },
    {
      id: "web",
      icon: Code2,
      title: "Website Development",
      tools: ["React", "Tailwind CSS", "shadcn/ui"],
      features: developerServices,
      video: { id: "LzMnsfqjzkA", title: "Become a Full-Stack Developer from Scratch", note: "A guided introduction to the tools and workflow behind full-stack websites." },
    },
  ];
  const [activeGroupId, setActiveGroupId] = useState("broker");
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const activeGroup = toolGroups.find(({ id }) => id === activeGroupId) ?? toolGroups[0];
  const activeFeature = activeGroup.features[activeFeatureIndex] ?? activeGroup.features[0];
  const FeatureIcon = activeFeature.icon;

  return (
    <section id="tools" className="border-y border-ink/[.06] bg-[#fdf9f5]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-extrabold uppercase leading-tight tracking-[-.06em] text-ink">
            Tools &amp; Systems
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
            Tools and systems I’ve used in day-to-day freight coordination, administrative support, and website projects.
          </p>
        </div>

        <div className="mt-10 grid w-full items-start gap-5 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-7">
          <aside aria-label="Tools and systems categories" className="space-y-3">
            {toolGroups.map(({ id, icon: Icon, title, features }) => {
              const selectedGroup = activeGroupId === id;
              return (
                <Card key={id} className={`overflow-hidden rounded-2xl border-0 transition-colors duration-300 ${selectedGroup ? "bg-white shadow-[0_14px_34px_-24px_rgba(153,78,38,.55)]" : "bg-white/75 shadow-sm"}`}>
                  <button
                    type="button"
                    aria-expanded={selectedGroup}
                    aria-controls={selectedGroup ? `tools-submenu-${id}` : undefined}
                    onClick={() => {
                      setActiveGroupId(id);
                      setActiveFeatureIndex(0);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-colors duration-300 ${selectedGroup ? "text-ink" : "text-ink/75 hover:bg-orange/10 hover:text-ink"}`}
                  >
                    <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${selectedGroup ? "bg-gradient-to-br from-[#ffd2ad] via-[#f3a064] to-[#da7847] text-ink" : "bg-orange-soft text-[#a85c31]"}`}>
                      <Icon aria-hidden="true" className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1 font-display text-sm font-bold">{title}</span>
                    <ChevronRight aria-hidden="true" className={`size-4 shrink-0 transition-transform duration-300 ${selectedGroup ? "rotate-90 text-[#a55b2b]" : "text-muted-foreground"}`} />
                  </button>
                  {selectedGroup && (
                    <div id={`tools-submenu-${id}`} role="group" aria-label={`${title} features`} className="space-y-1 px-3 pb-3 pl-[3.25rem]">
                      {features.map((feature, index) => {
                        const selectedFeature = activeFeatureIndex === index;
                        return (
                          <button
                            key={feature.title}
                            type="button"
                            aria-pressed={selectedFeature}
                            onClick={() => setActiveFeatureIndex(index)}
                            className={`flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[12px] leading-snug transition-all duration-300 ${selectedFeature ? "bg-gradient-to-r from-[#ffd2ad] via-[#f3a064] to-[#da7847] font-bold text-ink shadow-[0_8px_18px_-12px_rgba(153,78,38,.7)] ring-1 ring-white/45" : "text-muted-foreground hover:bg-[#fff7f0] hover:text-ink"}`}
                          >
                            <span className={`size-1.5 shrink-0 rounded-full ${selectedFeature ? "bg-ink/65" : "bg-ink/25"}`} aria-hidden="true" />
                            {feature.title}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </Card>
              );
            })}
          </aside>

          <div className="min-w-0">
            <div aria-live="polite" aria-atomic="true">
            <Card key={`${activeGroup.id}-${activeFeature.title}`} className="tools-panel-enter h-full overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-[0_18px_46px_-34px_rgba(21,54,74,.32)]">
              <CardContent className="p-6 sm:p-8 lg:p-9">
                <div className="flex items-start gap-4 sm:gap-5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-orange-soft text-[#a85c31] sm:size-14">
                    <FeatureIcon aria-hidden="true" className="size-5 sm:size-6" />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#a55b2b]">{activeGroup.title}</p>
                    <h3 className="mt-2 font-display text-xl font-bold leading-tight tracking-[-.03em] text-ink sm:text-2xl">{activeFeature.title}</h3>
                  </div>
                </div>
                <p className="mt-5 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{activeFeature.description}</p>

                <div className="mt-7 grid gap-7 border-t border-ink/10 pt-6 sm:grid-cols-[minmax(0,1fr)_minmax(190px,.7fr)] sm:gap-8">
                  <div>
                    <h4 className="font-display text-xs font-bold uppercase tracking-[.1em] text-ink">How I can help</h4>
                    <ul className="mt-4 space-y-3">
                      {activeFeature.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 text-sm leading-5 text-muted-foreground">
                          <span className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#74c991] to-[#278951] text-white shadow-[0_3px_8px_-3px_rgba(39,137,81,.65)]">
                            <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-[#fdf9f5] p-4 sm:p-5">
                    <h4 className="font-display text-xs font-bold uppercase tracking-[.1em] text-ink">Tools &amp; systems</h4>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeGroup.tools.map((tool) => (
                        <span key={tool} className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-[11px] font-semibold text-ink/75">{tool}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
              <div key={activeGroup.video.id} className="border-t border-ink/10 bg-white p-5 sm:p-7">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-2xl">
                    <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#a55b2b]">Watch a role walkthrough</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-tight text-ink sm:text-xl">{activeGroup.video.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{activeGroup.video.note}</p>
                  </div>
                  <a href={`https://www.youtube.com/watch?v=${activeGroup.video.id}`} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-xs font-semibold text-ink/80 transition-colors hover:border-[#b96737]/50 hover:text-[#a55b2b]">
                    Open on YouTube <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </div>
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-[0_14px_30px_-18px_rgba(21,54,74,.45)]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeGroup.video.id}?controls=1&rel=0&playsinline=1`}
                    title={activeGroup.video.title}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const currentYear = 2027;
  const milestones = [
    {
      year: currentYear,
      current: true,
      cards: [
        {
          title: "Freight101 Internship",
          focus: "Freight Broker VA · Truck Dispatcher VA",
          location: "Homebased",
          description: "Completed a one-month Freight101 internship focused on freight brokerage and truck dispatch workflows.",
        },
      ],
    },
    {
      year: currentYear - 1,
      current: false,
      cards: [
        {
          title: "Website Developer",
          focus: "1 year of work experience",
          location: "MediaOne PH",
          description: "Created responsive websites and developed practical skills in modern frontend workflows.",
        },
        {
          title: "College Internship Program",
          focus: "Freight Broker VA · Truck Dispatcher VA",
          location: "Advanced Infinit Technology Solution Inc.",
          description: "Completed a one-month Freight101 college internship focused on freight brokerage and truck dispatch workflows.",
        },
        {
          title: "Freelance Projects",
          focus: "Independent client work",
          location: "Homebased",
          description: "Applied my skills to freelance assignments, building experience through clear communication and dependable delivery.",
        },
      ],
    },
  ];
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="absolute -right-36 top-10 size-96 rounded-full bg-orange-soft/75 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-10 max-w-4xl text-center">
            <h3 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-extrabold uppercase leading-tight tracking-[-.06em] text-ink">Professional Journey</h3>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">A year-by-year timeline of my current focus, work experience, and growth.</p>
          </div>
          <div className="relative">
            <span aria-hidden="true" className="absolute bottom-4 left-[84px] top-4 w-[3px] rounded-full bg-gradient-to-b from-[#ffd2ad] via-[#f3a064] to-[#da7847] sm:left-[128px]" />
            <ol className="space-y-8 sm:space-y-10">
              {milestones.map(({ year, current, cards }) => (
                <li key={year} className="relative grid grid-cols-[60px_24px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[92px_40px_minmax(0,1fr)] sm:gap-4">
                  <div className="flex flex-col items-end pt-4 text-right">
                    <span className="font-display text-sm font-extrabold tracking-tight text-ink sm:text-base">{year}</span>
                    {current && <span className="mt-1 rounded-[7px] bg-[#fff0e2] px-2 py-1 text-[8px] font-extrabold uppercase tracking-[.1em] text-[#a85c31] sm:text-[9px]">Current</span>}
                  </div>
                  <div className="relative z-10 flex justify-center pt-5">
                    <span className="flex size-[18px] items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#ffd2ad] via-[#f3a064] to-[#da7847] shadow-[0_0_0_3px_#fffaf5,0_5px_12px_-4px_rgba(153,78,38,.65)]" />
                  </div>
                  <div className="space-y-4 sm:space-y-5">
                    {cards.map(({ title, focus, location, description }) => (
                      <Card key={title} className="border border-ink/10 bg-white shadow-[0_14px_36px_-30px_rgba(21,54,74,.32)] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/40 hover:shadow-md">
                        <CardContent className="p-5 sm:p-6">
                          <h4 className="font-display text-lg font-bold leading-tight tracking-[-.025em] text-ink sm:text-xl">{title}</h4>
                          <p className="mt-1.5 text-xs font-semibold text-[#a85c31] sm:text-sm">{focus}</p>
                          <span className="mt-3 inline-flex max-w-full items-start gap-1.5 rounded-2xl border border-ink/[.08] bg-paper px-3 py-1.5 text-xs text-muted-foreground">
                            <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#a85c31]" aria-hidden="true" />
                            <span className="min-w-0 leading-4"><span className="font-semibold text-ink/75">Location:</span> {location}</span>
                          </span>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="border-y border-ink/[.06] bg-[#f7f5ef]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-4xl text-center">
            <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] font-extrabold uppercase leading-tight tracking-[-.06em] text-ink">CERTIFICATIONS</h2>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">Freight Courses 101 certificates for freight brokerage and truck dispatch training.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {certifications.map((cert) => (
              <Card key={`${cert.name}-${cert.issuer}`} className="group h-full overflow-hidden border-ink/10 bg-white shadow-[0_18px_45px_-32px_rgba(21,54,74,.38)] transition-all duration-300 hover:-translate-y-1 hover:border-orange/35 hover:shadow-[0_24px_55px_-32px_rgba(21,54,74,.48)]">
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open full-size ${cert.name} certificate in a new tab`}
                  className="block overflow-hidden border-b border-ink/[.07] bg-white p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-inset sm:p-4"
                >
                  <img
                    src={cert.image}
                    alt={cert.alt}
                    loading="lazy"
                    className="h-auto w-full rounded-xl border border-ink/[.08] object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </a>
                <CardContent className="flex items-center justify-between gap-4 p-5 sm:p-6">
                  <div className="min-w-0">
                    <span className="inline-flex rounded-full bg-gradient-to-r from-[#fff0e2] to-[#ffe0ca] px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-[#a85c31]">{cert.category}</span>
                    <CardTitle className="mt-2 text-lg leading-snug">{cert.name}</CardTitle>
                    <CardDescription className="mt-1">{cert.issuer}</CardDescription>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">Issued Date: {cert.date}.</p>
                  </div>
                  <a
                    href={cert.viewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ink/10 px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-orange/45 hover:bg-orange-soft/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
                  >
                    View <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const emailConfigured = profile.email && !profile.email.includes("example.com");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Job opportunity inquiry from ${form.name}`);
    const body = encodeURIComponent(`Hi John,\n\n${form.message}\n\nYou can reply to me at ${form.email}.`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-white">
      <div className="absolute -right-28 -top-40 size-[30rem] rounded-full border-[60px] border-white/[.04]" aria-hidden="true" />
      <div className="absolute -bottom-36 -left-28 size-[24rem] rounded-full bg-[#234d5e] opacity-50 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-start lg:gap-20">
          <div className="pt-2">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-orange">Job opportunities</p>
            <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-5xl">Have a role<br />in mind?</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-white/65">I’m open to opportunities in freight brokerage support, truck dispatch, and web development. If you’re hiring, send me a note and I’ll be happy to connect.</p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <div className="inline-flex w-full max-w-[260px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[.06] px-4 py-3.5">
                <span className="flex size-10 items-center justify-center rounded-xl bg-orange text-ink"><Mail className="size-4" /></span>
                <div><p className="text-[10px] font-bold uppercase tracking-[.13em] text-white/50">Email</p><p className="mt-1 text-sm font-medium">{emailConfigured ? profile.email : "Add your email to connect"}</p></div>
              </div>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full max-w-[260px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[.06] px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-white/[.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-orange text-ink"><Linkedin className="size-4" aria-hidden="true" /></span>
                <div><p className="text-[10px] font-bold uppercase tracking-[.13em] text-white/50">LinkedIn</p><p className="mt-1 text-sm font-medium">View my profile <ArrowUpRight className="ml-1 inline size-3.5" aria-hidden="true" /></p></div>
              </a>
            </div>
            {!emailConfigured && <p className="mt-3 max-w-sm text-xs leading-5 text-white/45">The contact button is ready. Add your email in <code className="rounded bg-white/10 px-1 py-0.5 text-white/70">src/data/profile.js</code> to activate it.</p>}
          </div>
          <form onSubmit={handleSubmit} className="rounded-[1.75rem] border border-white/10 bg-white p-5 text-ink shadow-2xl shadow-black/10 sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div><p className="font-display text-xl font-semibold tracking-tight">Discuss an opportunity</p><p className="mt-1 text-xs text-muted-foreground">Share the role and what you’re looking for.</p></div>
              <span className="flex size-11 items-center justify-center rounded-2xl bg-orange-soft text-[#a85c31]"><Send className="size-5" /></span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-xs font-semibold text-ink">Your name<input required name="name" value={form.name} onChange={updateField} placeholder="Jane Smith" className="input-focus h-11 rounded-xl border border-ink/10 bg-paper px-3.5 text-sm font-normal placeholder:text-muted-foreground/65" /></label>
              <label className="grid gap-1.5 text-xs font-semibold text-ink">Your email<input required type="email" name="email" value={form.email} onChange={updateField} placeholder="jane@company.com" className="input-focus h-11 rounded-xl border border-ink/10 bg-paper px-3.5 text-sm font-normal placeholder:text-muted-foreground/65" /></label>
            </div>
            <label className="mt-4 grid gap-1.5 text-xs font-semibold text-ink">Opportunity details<textarea required name="message" value={form.message} onChange={updateField} rows="4" placeholder="Role, company, responsibilities, and next steps…" className="input-focus resize-y rounded-xl border border-ink/10 bg-paper px-3.5 py-3 text-sm font-normal leading-6 placeholder:text-muted-foreground/65" /></label>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[10px] leading-4 text-muted-foreground">{emailConfigured ? "This opens a new draft in your email app." : "Add your email address above in profile.js to enable this form."}</p>
              <Button type="submit" variant="warm" className="w-full sm:w-auto" disabled={!emailConfigured}>{emailConfigured ? "Send an inquiry" : "Add email to activate"} <ArrowUpRight aria-hidden="true" /></Button>
            </div>
          </form>
        </div>
        <footer className="mt-16 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <BrandMark compact />
          <p>© {new Date().getFullYear()} {profile.firstName}. Built with care.</p>
          <a href="#home" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-white">Back to top <ArrowUpRight className="size-3.5" /></a>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Services />
        <Tools />
        <About />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}


