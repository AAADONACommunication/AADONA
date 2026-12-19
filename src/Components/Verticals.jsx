import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import gov from '../assets/government.avif';
import defence from '../assets/Defence.avif';
import retail from '../assets/retail.avif';
import hotel from '../assets/hotel.avif';
import healthcare from '../assets/healthcare.avif';
import citywifi from '../assets/city-wifi.avif';
import educationalinstitutes from '../assets/eductaional-institutes.avif';
import enterprise from '../assets/enterprise.avif';
import industries from '../assets/industries.avif';

const cards = [
  { id: 1, name: "Enterprise", category: "Key Markets", image: enterprise, tag: "Corporate" },
  { id: 2, name: "Government", category: "Key Markets", image: gov, tag: "Public Sector" },
  { id: 3, name: "Defence", category: "Key Markets", image: defence, tag: "Defence" },
  { id: 4, name: "City-WiFi", category: "Key Markets", image: citywifi, tag: "Smart City" },
  { id: 5, name: "Industries", category: "Key Markets", image: industries, tag: "Manufacturing" },
  { id: 6, name: "Hotels", category: "Key Markets", image: hotel, tag: "Hospitality" },
  { id: 7, name: "Educational Institutes", category: "Key Markets", image: educationalinstitutes, tag: "Education" },
  { id: 8, name: "Health Care", category: "Key Markets", image: healthcare, tag: "Medical" },
  { id: 9, name: "Retail", category: "Key Markets", image: retail, tag: "Commerce" },
];

function Card({ card, priority = false, flat = false }) {
  const [hovered, setHovered] = useState(false);
  // flat = used inside mobile carousel: no shadow, no hover lift/scale
  const active = hovered && !flat;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${card.name} – ${card.tag}`}
      className={`relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/3] md:aspect-[16/10] transition-all duration-500
        ${flat
          ? "shadow-none"
          : active
            ? "shadow-[0_32px_64px_rgba(146,6,9,0.3),0_0_24px_rgba(161,109,54,0.35)] -translate-y-3 scale-[1.02]"
            : "shadow-[0_8px_32px_rgba(0,0,0,0.3)] translate-y-0 scale-100"
        }`}
    >
      {/* Image */}
      <img
        src={card.image}
        alt={`${card.name} – AADONA IT Solutions for ${card.tag} sector`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable="false"
        className={`w-full h-full object-cover transition-transform duration-700 ease-out
          ${active ? "scale-110" : "scale-100"}`}
      />

      {/* Top Tag Badge */}
      <div
        aria-hidden="true"
        className="absolute top-4 left-4 bg-[#a16d36] border border-[#a16d36]
          rounded-full px-3 py-1 text-[10px] font-semibold tracking-widest text-white uppercase"
      >
        {card.tag}
      </div>

      {/* Gradient Overlay */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-all duration-500
          ${active
            ? "bg-gradient-to-t from-[#920609]/60 via-[#a16d36]/20 to-transparent"
            : "bg-gradient-to-t from-black/75 via-black/10 to-transparent"
          }`}
      />

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3
          className={`text-xl font-semibold text-white leading-tight tracking-tight
            transition-all duration-300
            ${active ? "translate-y-0" : "translate-y-1"}`}
        >
          {card.name}
        </h3>
        {/* Bronze accent tick */}
        <div
          aria-hidden="true"
          className={`h-[3px] rounded-full mt-2 bg-[#a16d36] transition-all duration-300
            ${active ? "w-12" : "w-7"}`}
        />
      </div>

      {/* Hover Border Glow */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl border pointer-events-none transition-all duration-300
          ${active ? "border-[#a16d36]/70" : "border-white/5"}`}
      />
    </article>
  );
}

function MobileCarousel({ items }) {
  const total = items.length;
  // [last clone, ...real slides, first clone] for a seamless infinite loop
  const slides = [items[total - 1], ...items, items[0]];

  const [pos, setPos] = useState(1); // 1 = first real slide
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const next = () => {
    if (pos >= total + 1) return;
    setAnimate(true);
    setPos((p) => p + 1);
  };

  const prev = () => {
    if (pos <= 0) return;
    setAnimate(true);
    setPos((p) => p - 1);
  };

  // Auto-slide every 3s
  useEffect(() => {
    if (paused) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const id = setInterval(() => {
      setAnimate(true);
      setPos((p) => (p >= total + 1 ? p : p + 1));
    }, 3000);
    return () => clearInterval(id);
  }, [paused, total]);

  // When we land on a clone, jump to the real slide with no animation
  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (pos === total + 1) {
      setAnimate(false);
      setPos(1);
    } else if (pos === 0) {
      setAnimate(false);
      setPos(total);
    }
  };

  const onTouchStart = (e) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    touchStartX.current = null;
    setPaused(false);
  };

  const activeDot = (((pos - 1) % total) + total) % total;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Key market verticals"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slides are 88% wide, so the next/previous cards peek from the sides */}
      <div className="overflow-hidden">
        <div
          className={`flex ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
          style={{ transform: `translateX(calc(6% - ${pos * 88}%))` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((card, i) => (
            <div
              key={i}
              className={`w-[88%] shrink-0 px-1.5 transition-transform duration-700 ease-in-out
                ${i === pos ? "scale-100" : "scale-95"}`}
              aria-hidden={i !== pos ? "true" : undefined}
            >
              <Card card={card} priority={i <= 2} flat />
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {items.map((card, i) => (
          <button
            key={card.id}
            type="button"
            aria-label={`Go to ${card.name}`}
            onClick={() => {
              setAnimate(true);
              setPos(i + 1);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeDot === i ? "w-6 bg-[#c42126]" : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function VerticalsSection() {
  return (
    <>
      {/* ── SEO Meta Tags ── */}
      <Helmet>
        <title>Verticals We Address – AADONA IT Solutions</title>
        <meta
          name="description"
          content="AADONA provides IT solutions across key verticals – Enterprise, Government, Defence, City-WiFi, Industries, Hotels, Education, Healthcare, and Retail sectors in India."
        />

        {/* JSON-LD: Each vertical as a service */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "AADONA Key Market Verticals",
            "description": "IT solution verticals addressed by AADONA across India",
            "itemListElement": cards.map((card, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": card.name,
              "description": `AADONA IT solutions for the ${card.tag} sector`,
            })),
          })}
        </script>
      </Helmet>

      <section
        className="md:min-h-screen px-4 sm:px-6 md:px-10 pt-12 pb-10 mt-4 mb-4 md:mt-0 md:mb-10 md:py-16 bg-white font-['Poppins',sans-serif] font-semibold"
        aria-labelledby="verticals-heading"
      >
        {/* Header */}
        <header className="bg-white px-4 md:px-8 mb-12 md:mb-12 pb-0 md:pb-6 text-center">
          <h2
            id="verticals-heading"
            className="text-3xl md:text-4xl font-semibold text-[#c42126] m-0"
          >
            Verticals We Address
          </h2>
        </header>

        {/* Mobile: auto-sliding carousel with peeking cards */}
        <div className="md:hidden">
          <MobileCarousel items={cards} />
        </div>

        {/* Tablet/Desktop: grid */}
        <ul
          className="hidden md:grid md:grid-cols-3 gap-5 max-w-6xl mx-auto list-none p-0 m-0"
          aria-label="Key market verticals"
        >
          {cards.map((card, index) => (
            <li key={card.id}>
              {/* First 3 cards load eagerly (above fold), rest lazy */}
              <Card card={card} priority={index < 3} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}