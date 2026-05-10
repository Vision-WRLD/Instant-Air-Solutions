import { useState, useEffect, useRef, type ReactNode } from "react";

/* ─── Reveal on scroll (with direction variants) ─── */
export function Reveal({ children, className = "", delay = 0, direction = "up" }: {
  children: ReactNode; className?: string; delay?: number; direction?: "up" | "down" | "left" | "right" | "scale";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold: 0.06 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const transforms: Record<string, string> = {
    up: "translate-y-6",
    down: "-translate-y-6",
    left: "translate-x-8",
    right: "-translate-x-8",
    scale: "scale-[0.96]",
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${
        visible ? "translate-y-0 translate-x-0 scale-100 opacity-100" : `${transforms[direction]} opacity-0`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Stagger wrapper ─── */
export function Stagger({ children, className = "", baseDelay = 80 }: {
  children: ReactNode; className?: string; baseDelay?: number;
}) {
  return (
    <div className={className}>
      {Array.isArray(children)
        ? children.map((child, i) => (
            <Reveal key={i} delay={i * baseDelay}>{child}</Reveal>
          ))
        : children}
    </div>
  );
}

/* ─── Parallax Image ─── */
export function ParallaxImg({ src, alt, className = "", speed = 0.1 }: {
  src: string; alt: string; className?: string; speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fn = () => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const viewCenter = window.innerHeight / 2;
      setOffset((center - viewCenter) * speed);
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, [speed]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-[calc(100%+40px)] w-[calc(100%+40px)] max-w-none object-cover"
        style={{ transform: `translateY(${offset}px) translateX(-20px)` }}
        loading="lazy"
      />
    </div>
  );
}

/* ─── Counter ─── */
export function useCounter(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t0: number;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

/* ─── Shared Data ─── */

export interface Service {
  id: string;
  icon: string;
  title: string;
  image: string;
  short: string;
  long: string;
  tags: string[];
  intro: string;
  features: { title: string; desc: string }[];
  faq: { q: string; a: string }[];
}

export const SERVICES: Service[] = [
  {
    id: "ac",
    icon: "❄️",
    title: "Air Conditioning",
    image: "/images/service-ac.jpg",
    short: "Installation, repair, and maintenance for central air, ductless systems, and more.",
    long: "Whether you need a brand new central air system installed, your existing unit repaired, or a ductless mini-split for that room that never cools down — we've got you covered. We work with all major brands and offer same-day repair service.",
    tags: ["Central AC", "Ductless Mini-Splits", "Repair", "Replacement"],
    intro: "When the summer heat hits, you shouldn't have to think about your air conditioning — it should just work. We install, repair, and maintain every type of residential and light commercial cooling system. Our technicians are certified across all major brands, and we keep common parts stocked in our vans so most repairs are finished in a single visit.",
    features: [
      { title: "Central Air Installation", desc: "Full system design and installation with load calculations, ductwork assessment, and equipment selection tailored to your home's specific needs. We handle permits, inspections, and everything in between." },
      { title: "Ductless Mini-Splits", desc: "Perfect for room additions, garages, older homes without ductwork, or any space that needs independent temperature control. We're certified installers for Mitsubishi, Daikin, and Fujitsu." },
      { title: "AC Repair", desc: "Same-day repair service for all makes and models. Common issues we fix include refrigerant leaks, compressor failures, frozen coils, thermostat malfunctions, and electrical problems." },
      { title: "System Replacement", desc: "If your current system is 10-15+ years old, a modern high-efficiency replacement can cut your cooling costs by 20-40%. We'll give you an honest assessment — if a repair makes more sense, we'll tell you that." },
      { title: "Emergency Service", desc: "AC breaks at 10pm on a Saturday? We're available. Our on-call technicians respond within 60 minutes for emergency cooling issues, 24 hours a day, 7 days a week." },
    ],
    faq: [
      { q: "How long does an AC installation take?", a: "A standard central air replacement typically takes 4-8 hours. A brand new installation with ductwork can take 1-3 days depending on complexity. We'll give you an exact timeline during the estimate." },
      { q: "How much does a new AC system cost?", a: "It depends on the size of your home, the type of system, and efficiency rating. Central air systems typically range from $5,000-$12,000 installed. Mini-splits range from $3,000-$7,000 per zone. We provide free, no-obligation estimates." },
      { q: "Should I repair or replace my AC?", a: "The general rule: if your system is over 10 years old and the repair would cost more than half the price of a new unit, replacement is usually the better investment. We'll always give you both options with honest pros and cons." },
      { q: "What brands do you install?", a: "We're certified installers for Carrier, Lennox, Trane, Mitsubishi, Daikin, Rheem, and more. We recommend equipment based on your specific needs — not brand loyalty or sales quotas." },
    ],
  },
  {
    id: "heating",
    icon: "🔥",
    title: "Heating",
    image: "/images/service-heating.jpg",
    short: "Furnaces, heat pumps, and boilers — installed and serviced by certified technicians.",
    long: "From emergency winter repairs to full system replacements, our heating team keeps your home warm when it matters most. We'll help you choose the right system for your space and budget, with transparent pricing and no pressure.",
    tags: ["Furnace", "Heat Pump", "Boiler", "Emergency Repair"],
    intro: "A heating failure in the middle of January isn't just uncomfortable — it can be dangerous. Our heating team responds fast, diagnoses accurately, and fixes things right the first time. We service furnaces, heat pumps, boilers, and radiant systems for homes and small businesses throughout the metro area.",
    features: [
      { title: "Furnace Installation & Replacement", desc: "Gas, electric, and oil furnaces from all major manufacturers. We perform proper load calculations, evaluate your ductwork, and recommend the right size and efficiency rating for your home." },
      { title: "Heat Pump Systems", desc: "Heat pumps are one of the most efficient ways to heat and cool a home. We install and service air-source and geothermal heat pump systems, including dual-fuel setups." },
      { title: "Boiler Service", desc: "Radiant heating and hot water boiler systems require specialized knowledge. Our team handles boiler installations, repairs, and annual maintenance for both residential and light commercial properties." },
      { title: "Emergency Heating Repair", desc: "No heat in January? We prioritize heating emergencies. Our on-call technicians are available 24/7 and carry the most common replacement parts to get your heat running again fast." },
      { title: "Carbon Monoxide Testing", desc: "Every heating service visit includes a complementary carbon monoxide safety check. If your furnace has a cracked heat exchanger or ventilation issue, we'll find it — and fix it." },
    ],
    faq: [
      { q: "How do I know if my furnace needs replacing?", a: "Signs include: age over 15-20 years, rising energy bills, uneven heating, strange noises, frequent repairs, or a yellow pilot light (instead of blue). If you're experiencing any of these, it's worth having us take a look." },
      { q: "What's better — a furnace or a heat pump?", a: "It depends on your climate, ductwork, and budget. Heat pumps are extremely efficient and provide both heating and cooling, but may need a supplemental heat source in extreme cold. Furnaces are reliable in any temperature. We'll help you decide." },
      { q: "How quickly can you respond to a no-heat emergency?", a: "Typically within 60 minutes during business hours, and under 2 hours for after-hours calls. Heating emergencies are our top priority — nobody should be cold in their own home." },
      { q: "Do you offer financing for heating systems?", a: "Yes. We offer flexible financing options with approved credit, including 0% APR plans for qualifying installations. We'll walk you through the options during your free estimate." },
    ],
  },
  {
    id: "airquality",
    icon: "🌿",
    title: "Indoor Air Quality",
    image: "/images/service-airquality.jpg",
    short: "Purifiers, humidifiers, and ventilation so you can actually breathe easy at home.",
    long: "The air inside your home can be 5x more polluted than outside. We offer comprehensive indoor air quality solutions including HEPA filtration, whole-home humidifiers, UV-C light systems, and energy recovery ventilators.",
    tags: ["Air Purifiers", "Humidifiers", "UV Lights", "Ventilation"],
    intro: "Most people don't think about the air inside their home until someone starts sneezing, getting headaches, or struggling with dry skin. Indoor air quality is directly connected to how well you sleep, how often you get sick, and how comfortable your home feels. We test, diagnose, and fix air quality issues at the source.",
    features: [
      { title: "Whole-Home Air Purifiers", desc: "HEPA filtration systems that integrate directly into your existing HVAC ductwork. Captures 99.97% of airborne particles including dust, pollen, pet dander, mold spores, and bacteria." },
      { title: "Humidifiers & Dehumidifiers", desc: "Dry winter air causes cracked skin, static shocks, and damaged woodwork. Too-humid summer air breeds mold and dust mites. We install whole-home solutions that maintain optimal 40-60% humidity year-round." },
      { title: "UV-C Light Systems", desc: "Hospital-grade ultraviolet light installed inside your ductwork to kill airborne bacteria, viruses, and mold at the source. Silent, maintenance-free, and proven effective." },
      { title: "Ventilation Solutions", desc: "Energy recovery ventilators (ERVs) and heat recovery ventilators (HRVs) bring fresh outdoor air inside while recovering the energy from stale exhaust air. Essential for tight, well-insulated homes." },
      { title: "Air Quality Testing", desc: "Comprehensive indoor air quality testing that measures particulate matter, VOCs, humidity, CO2, and other pollutants. We provide a clear report and actionable recommendations." },
    ],
    faq: [
      { q: "How do I know if my home has air quality issues?", a: "Common signs include: frequent allergies or congestion, dusty surfaces despite cleaning, musty smells, visible mold, static electricity, dry throat in the morning, or condensation on windows." },
      { q: "Are air purifiers actually effective?", a: "Whole-home HEPA filtration is very effective — it removes 99.97% of particles 0.3 microns or larger. The key is proper sizing and installation. Portable units only clean the air in one room; whole-home systems treat every room." },
      { q: "What's the ideal indoor humidity level?", a: "Between 30-50% year-round, ideally around 40-45%. Below 30% causes dry skin, respiratory irritation, and static. Above 50% promotes mold growth and dust mites." },
      { q: "Do UV lights really kill germs in ductwork?", a: "Yes. UV-C light at the right intensity destroys the DNA of bacteria, viruses, and mold spores. It's the same technology used in hospitals. The key is correct placement within your system." },
    ],
  },
  {
    id: "maintenance",
    icon: "🔧",
    title: "Preventive Maintenance",
    image: "/images/service-maintenance.jpg",
    short: "Bi-annual tune-ups that catch problems before they become expensive emergencies.",
    long: "Our maintenance plans are designed to extend equipment life, reduce energy bills, and prevent breakdowns. Members get priority scheduling, discounted repairs, and peace of mind knowing their system is running at peak efficiency.",
    tags: ["Annual Plans", "Tune-Ups", "Priority Service", "Discounts"],
    intro: "The number one reason HVAC systems fail prematurely is lack of maintenance. A system that's cleaned, calibrated, and inspected regularly runs more efficiently, lasts years longer, and breaks down far less often. Our Comfort Care plans make it easy and affordable to protect your investment.",
    features: [
      { title: "Comfort Care Plan", desc: "Our signature maintenance plan includes two visits per year (spring cooling check + fall heating check), priority scheduling, 15% off all repairs, no overtime charges, and a guaranteed same-day service commitment." },
      { title: "Spring Cooling Tune-Up", desc: "Clean condenser coils, check refrigerant levels, inspect electrical connections, test safety controls, calibrate thermostat, clear drain line, check airflow, and verify system performance." },
      { title: "Fall Heating Tune-Up", desc: "Inspect heat exchanger, test carbon monoxide safety, clean burners, check gas pressure, inspect flue and ventilation, test safety controls, lubricate moving parts, and verify system efficiency." },
      { title: "Priority Scheduling", desc: "Plan members skip the line. When it's 95° outside and everyone's calling, your appointment gets priority. No waiting, no hassle." },
      { title: "Repair Discounts", desc: "15% off all repairs, waived diagnostic fees, and no overtime charges — ever. Most plan members save more on their first repair than the annual plan costs." },
    ],
    faq: [
      { q: "How much does the Comfort Care plan cost?", a: "Plans start at $199/year for a single system, which includes both the spring and fall tune-up visits. Given that a single emergency repair averages $350+, the plan pays for itself almost immediately." },
      { q: "Is maintenance really necessary for a new system?", a: "Absolutely — and it's often required to keep your manufacturer warranty valid. A new system that isn't maintained will lose efficiency every year and can have warranty claims denied." },
      { q: "What if a problem is found during a tune-up?", a: "Your technician will explain the issue clearly, show you what they found, and provide a quote for the repair before doing any work. With the Comfort Care plan, you'd get 15% off that repair." },
      { q: "Can I cancel anytime?", a: "Yes. There's no long-term contract. You can cancel your plan at any time, though 94% of our members renew year after year." },
    ],
  },
  {
    id: "smart",
    icon: "📱",
    title: "Smart Thermostats",
    image: "/images/service-smart.jpg",
    short: "Nest, Ecobee, and zone control setups that actually save you money on energy.",
    long: "Upgrade to a smart thermostat and save up to 15% on heating and cooling costs. We'll help you choose the right device, install it properly, and set up scheduling and zoning so every room stays comfortable.",
    tags: ["Nest", "Ecobee", "Zone Control", "Energy Monitoring"],
    intro: "A smart thermostat is one of the easiest upgrades you can make to your home. It pays for itself in energy savings, gives you control from anywhere, and makes your whole HVAC system work smarter. We don't just stick it on the wall — we set it up properly, configure scheduling, and show you how to get the most out of it.",
    features: [
      { title: "Smart Thermostat Installation", desc: "We install and configure Nest, Ecobee, Honeywell, and Carrier smart thermostats. Includes proper wiring, C-wire installation if needed, Wi-Fi setup, and personalized scheduling configuration." },
      { title: "Zone Control Systems", desc: "Why heat or cool rooms you're not using? Zone control uses motorized dampers in your ductwork and multiple thermostats to give you room-by-room temperature control. Dramatic energy savings and comfort improvement." },
      { title: "Multi-System Integration", desc: "Connect your thermostat to your smart home ecosystem — Alexa, Google Home, Apple HomeKit, Samsung SmartThings. Voice control, automation routines, and remote access from anywhere." },
      { title: "Energy Monitoring", desc: "Track your heating and cooling energy usage in real-time. See exactly when your system runs, how much energy it uses, and get AI-powered recommendations to reduce costs." },
      { title: "C-Wire Solutions", desc: "Many homes don't have the necessary C-wire for a smart thermostat. We install add-a-wire adapters or run new thermostat wire cleanly and professionally — no batteries, no reliability issues." },
    ],
    faq: [
      { q: "Will a smart thermostat actually save me money?", a: "Yes — most homeowners save 10-15% on heating and cooling costs. The EPA estimates proper use of a programmable thermostat can save about $180/year. Smart thermostats often save even more through learning algorithms." },
      { q: "Which thermostat should I get — Nest or Ecobee?", a: "Both are excellent. Nest has a cleaner interface and learns your habits automatically. Ecobee includes a room sensor for better temperature averaging and works better for zoning. We'll recommend the best fit for your specific setup." },
      { q: "Can I install a smart thermostat myself?", a: "You can, but improper installation is the #1 cause of smart thermostat issues. If you don't have a C-wire, have a multi-stage system, or aren't comfortable working with low-voltage wiring, professional installation is worth it." },
      { q: "What is zone control and do I need it?", a: "Zone control divides your home into separate temperature zones (usually 2-4) with individual thermostats. It's ideal for multi-story homes, homes with large windows, or rooms that are always too hot or too cold." },
    ],
  },
];

export const REVIEWS = [
  {
    text: "Our AC died on the hottest day of the year. Instant Air Solution had someone at our door in 45 minutes. The tech explained everything clearly and didn't try to upsell us on stuff we didn't need. This is how every service company should work.",
    name: "Sarah M.",
    role: "Homeowner, Oak Park",
    stars: 5,
  },
  {
    text: "I manage 50+ rental units and I've worked with a lot of HVAC companies. Instant Air Solution is the most reliable team I've ever partnered with. Fair pricing, consistent quality, and they actually communicate when things change.",
    name: "David K.",
    role: "Property Manager",
    stars: 5,
  },
  {
    text: "We just bought a fixer-upper and the heating system was a nightmare. Instant Air Solution walked us through every option without pressure, installed a new system in a day, and followed up a week later. Above and beyond.",
    name: "The Rodriguez Family",
    role: "Elm Street",
    stars: 5,
  },
  {
    text: "Second year on their maintenance plan. They come out twice a year, everything runs perfectly, and I haven't had a single surprise repair. Honestly worth every penny just for the peace of mind.",
    name: "Marcus T.",
    role: "Homeowner, Riverside",
    stars: 5,
  },
  {
    text: "Called three companies for quotes. Instant Air Solution was the only one that didn't try to sell me a whole new system — they fixed the one I had for a fraction of the cost. Honest people.",
    name: "Jenny L.",
    role: "Homeowner, Downtown",
    stars: 5,
  },
  {
    text: "We've been using Instant Air Solution for our restaurant's HVAC for eight years now. They understand commercial systems, they're available when we need them, and their pricing is always fair. Can't ask for more than that.",
    name: "Tony's Bistro",
    role: "Commercial Client",
    stars: 5,
  },
];

export const WHY_ITEMS = [
  { emoji: "🛡️", label: "Licensed & insured", note: "Full coverage, zero worry" },
  { emoji: "⚡", label: "60-min emergency response", note: "Because waiting isn't an option" },
  { emoji: "🎓", label: "NATE-certified techs", note: "Industry-leading training" },
  { emoji: "💰", label: "Upfront pricing", note: "No hidden charges, ever" },
  { emoji: "🤝", label: "Satisfaction guaranteed", note: "Or we make it right" },
  { emoji: "🏠", label: "Family-owned since '99", note: "We treat you like neighbors" },
];
