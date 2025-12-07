'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [isDesktop, setIsDesktop] = useState(false);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // For stars & hearts in final section (to avoid hydration issues)
  const [stars, setStars] = useState<
    { left: number; top: number; delay: number }[]
  >([]);
  const [hearts, setHearts] = useState<
    { left: number; delay: number; size: number }[]
  >([]);

  // Check if desktop
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Intersection observer for reveal
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const observers: IntersectionObserver[] = [];

    const timeoutId = setTimeout(() => {
      Object.keys(sectionRefs.current).forEach((key) => {
        const element = sectionRefs.current[key];
        if (!element) return;

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisibleSections((prev) => {
                  const next = new Set(prev);
                  next.add(key);
                  return next;
                });
                entry.target.classList.add('animate-fade-in-up');
              }
            });
          },
          {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
          }
        );

        observer.observe(element);
        observers.push(observer);
      });
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  // Generate stars & hearts once on client (no SSR randomness)
  useEffect(() => {
    // 30 stars
    const generatedStars = Array.from({ length: 30 }, () => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
    }));

    // 8 hearts
    const generatedHearts = Array.from({ length: 8 }, () => ({
      left: Math.random() * 100,
      delay: 2 + Math.random() * 6, // between 2s and 8s
      size: 24 + Math.random() * 16, // between 24px and 40px
    }));

    setStars(generatedStars);
    setHearts(generatedHearts);
  }, []);

  const cardVariants = [
    {
      emoji: '😄',
      gradient: 'from-rose-100 to-pink-100',
      gradientGlow: 'from-rose-200/50 to-pink-200/50',
      accentBg: 'bg-rose-100/50',
      accentGradient: 'from-rose-300 to-rose-600',
      accentLine: 'from-rose-300',
      rotation: '-1',
      imageSrc: '/cards/card-1.jpg',
      title: 'The Endless Smiles',
      description:
        "No matter how busy or tiring the day was, your smiles always lit up our home. This moment reminds us that happiness was never loud — it was always sitting right there with you two.",
    },
    {
      emoji: '😂',
      gradient: 'from-purple-100 to-pink-100',
      gradientGlow: 'from-purple-200/50 to-pink-200/50',
      accentBg: 'bg-purple-100/50',
      accentGradient: 'from-purple-300 to-purple-600',
      accentLine: 'from-purple-300',
      rotation: '1',
      imageSrc: '/cards/card-2.jpg',
      title: 'Laughter Therapy',
      description:
        "Some of our happiest memories are linked with your laughter. That effortless laugh that made everything feel lighter — even on the most ordinary days.",
    },
    {
      emoji: '🤣',
      gradient: 'from-pink-100 to-rose-100',
      gradientGlow: 'from-pink-200/50 to-rose-200/50',
      accentBg: 'bg-pink-100/50',
      accentGradient: 'from-pink-300 to-pink-600',
      accentLine: 'from-pink-300',
      rotation: '-1.5',
      imageSrc: '/cards/card-3.jpg',
      title: 'Pure Joy',
      description:
        "This photo reminds us how joy doesn’t need a reason. Just a shared moment, a silly joke, and the comfort of being together is enough.",
    },
    {
      emoji: '😆',
      gradient: 'from-amber-100 to-rose-100',
      gradientGlow: 'from-amber-200/50 to-rose-200/50',
      accentBg: 'bg-amber-100/50',
      accentGradient: 'from-amber-300 to-amber-600',
      accentLine: 'from-amber-300',
      rotation: '1.5',
      imageSrc: '/cards/card-4.jpg',
      title: 'Love in the air',
      description:
        "Your love is the example we see too. Keep loving each other the way you both do. And make sure to love each other more than ever.",
    },
    {
      emoji: '😊',
      gradient: 'from-violet-100 to-pink-100',
      gradientGlow: 'from-violet-200/50 to-pink-200/50',
      accentBg: 'bg-violet-100/50',
      accentGradient: 'from-violet-300 to-violet-600',
      accentLine: 'from-violet-300',
      rotation: '-0.5',
      imageSrc: '/cards/card-5.jpg',
      title: 'Our Safe Place',
      description:
        "Every time we look at this, it feels like home. No matter where life takes us, your love has always been our safest place to return to.",
    },
    {
      emoji: '🎉',
      gradient: 'from-rose-100 to-amber-100',
      gradientGlow: 'from-rose-200/50 to-amber-200/50',
      accentBg: 'bg-rose-100/50',
      accentGradient: 'from-rose-300 to-rose-600',
      accentLine: 'from-rose-300',
      rotation: '1',
      imageSrc: '/cards/card-6.jpg',
      title: 'A Lifetime of Togetherness',
      description:
        "You two show us no matter how difficult the situation is, you both will always be there for each other. Stay together the way you both do.",
    },
  ];

  return (
    <div className="relative bg-white">
      {/* Minimal Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-neutral-50 via-rose-50/30 to-neutral-50">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-rose-200/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-pink-200/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        </div>

        <div 
          ref={(el) => { sectionRefs.current['hero'] = el; }}
          className={`relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-16 sm:py-24 md:py-32 text-center transition-all duration-1000 ${
            visibleSections.has('hero') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="mb-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-neutral-800 mb-4 animate-fade-in">
              Happy Anniversary
            </h1>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto animate-expand"></div>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-neutral-600 font-light max-w-2xl mx-auto mt-8 sm:mt-12 leading-relaxed px-4 animate-fade-in-delay">
            To Mom and Dad, the two people who taught us what love truly means
          </p>
        </div>

        <div className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
          <div className="w-px h-12 bg-gradient-to-b from-neutral-400 to-transparent"></div>
        </div>
      </section>

      {/* Daughter's Message Section */}
      <section className="relative min-h-screen flex items-center justify-center py-12 sm:py-16 md:py-24 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
            <div 
              ref={(el) => { sectionRefs.current['daughter-image'] = el; }}
              className={`order-2 md:order-1 transition-all duration-1000 delay-200 ${
                visibleSections.has('daughter-image') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="relative group">
                <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-br from-rose-200/40 via-pink-200/40 to-rose-200/40 rounded-2xl sm:rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white/50">
                  <Image
                    src="/placeholder-sister.jpg"
                    alt="Daughter"
                    width={600}
                    height={600}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>
            <div 
              ref={(el) => { sectionRefs.current['daughter-text'] = el; }}
              className={`order-1 md:order-2 space-y-4 sm:space-y-6 transition-all duration-1000 ${
                visibleSections.has('daughter-text') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-rose-50 to-pink-50 text-rose-700 text-xs sm:text-sm font-medium rounded-full border border-rose-200/50 shadow-sm animate-pulse">
                <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-rose-400 rounded-full"></span>
                From Your Daughter
              </div>
              <div className="prose prose-sm sm:prose-lg max-w-none">
                <p className="text-neutral-700 leading-relaxed text-base sm:text-lg md:text-xl font-light">
                  Your love is like a fine wine 🍷, getting better with every year. 
                  Happy Anniversary 🎉 to the couple who still lights 🕯️ up each other's lives! 
                  You both are always the most beautiful couple for me❤️
                </p>
                <p className="text-neutral-700 leading-relaxed text-base sm:text-lg md:text-xl font-light mt-4 sm:mt-6">
                  Thank you for showing me that real love is quiet, steady, and unwavering. As you celebrate 
                  another year together, know that your love continues to inspire and guide me in ways you'll 
                  never fully know.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Son's Message Section */}
      <section className="relative min-h-screen flex items-center justify-center py-12 sm:py-16 md:py-24 bg-gradient-to-b from-neutral-50 via-pink-50/20 to-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
            <div 
              ref={(el) => { sectionRefs.current['son-text'] = el; }}
              className={`space-y-4 sm:space-y-6 transition-all duration-1000 ${
                visibleSections.has('son-text') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-pink-50 to-purple-50 text-pink-700 text-xs sm:text-sm font-medium rounded-full border border-pink-200/50 shadow-sm animate-pulse">
                <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-pink-400 rounded-full"></span>
                From Your Son
              </div>
              <div className="prose prose-sm sm:prose-lg max-w-none">
                <p className="text-neutral-700 leading-relaxed text-base sm:text-lg md:text-xl font-light">
                  To the two most incredible people I know—your love has shaped who I am in ways I'm still 
                  discovering. I've watched you navigate life's challenges with grace, support each other 
                  through everything, and never lose sight of what matters most: each other.
                </p>
                <p className="text-neutral-700 leading-relaxed text-base sm:text-lg md:text-xl font-light mt-4 sm:mt-6">
                  Your anniversary isn't just a date on the calendar—it's a celebration of every moment 
                  you've chosen love, every time you've laughed together, and every day you've made our 
                  family stronger. Here's to many more years of the beautiful example you set for us all.
                </p>
              </div>
            </div>
            <div 
              ref={(el) => { sectionRefs.current['son-image'] = el; }}
              className={`transition-all duration-1000 delay-200 ${
                visibleSections.has('son-image') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              <div className="relative group">
                <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-br from-pink-200/40 via-purple-200/40 to-pink-200/40 rounded-2xl sm:rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
                <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white/50">
                  <Image
                    src="/placeholder-you.jpg"
                    alt="Son"
                    width={600}
                    height={600}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Letter Section - NO IMAGES */}
      <section className="relative min-h-screen flex items-center justify-center py-12 sm:py-16 md:py-24 bg-gradient-to-b from-white via-rose-50/40 to-white overflow-hidden">
        {/* Soft background accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-10 left-0 w-64 sm:w-80 h-64 sm:h-80 bg-rose-200/40 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-pink-200/40 blur-3xl" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 md:px-8 w-full">
          <div 
            ref={(el) => { sectionRefs.current['letter-title'] = el; }}
            className={`text-center mb-8 sm:mb-12 md:mb-16 transition-all duration-1000 ${
              visibleSections.has('letter-title') ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
            }`}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-neutral-800 mb-3">A Letter</h2>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-neutral-400 to-transparent mx-auto"></div>
          </div>

          <div className="relative flex justify-center">
            {!isLetterOpen ? (
              // Closed Envelope
              <div 
                ref={(el) => { sectionRefs.current['letter-closed'] = el; }}
                onClick={() => setIsLetterOpen(true)}
                className={`relative cursor-pointer group transition-all duration-700 ${
                  visibleSections.has('letter-closed') ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
                }`}
              >
                {/* Glow */}
                <div className="absolute -inset-4 bg-gradient-to-br from-rose-300/40 via-pink-300/40 to-purple-300/40 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Envelope Body */}
                <div className="relative bg-gradient-to-br from-neutral-50 to-neutral-100 rounded-2xl sm:rounded-3xl px-10 sm:px-14 md:px-20 py-16 sm:py-20 md:py-24 shadow-2xl border border-neutral-200/70">
                  {/* Flap */}
                  <div className="absolute -top-10 left-4 right-4 h-16 sm:h-20 rounded-t-3xl bg-gradient-to-br from-rose-200/80 to-pink-200/80 shadow-md origin-bottom transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-3deg]" />
                  
                  {/* Seal */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center shadow-lg border-4 border-neutral-50">
                    <span className="text-xl sm:text-2xl">💌</span>
                  </div>

                  <div className="space-y-4 sm:space-y-5 text-center mt-4 sm:mt-6">
                    <p className="text-sm sm:text-base tracking-[0.35em] uppercase text-neutral-500">
                      To: Mummy & Papa
                    </p>
                    <p className="text-2xl sm:text-3xl md:text-4xl font-light text-neutral-800">
                      Click to open
                    </p>
                    <p className="text-xs sm:text-sm text-neutral-500 flex items-center justify-center gap-2">
                      A special message from your children
                      <span className="animate-bounce">↓</span>
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              // Open Letter (no images)
              <div 
                className="relative w-full max-w-3xl transition-all duration-700"
                ref={(el) => { sectionRefs.current['letter-open'] = el; }}
              >
                {/* Decorative glow behind letter */}
                <div className="absolute -inset-6 bg-gradient-to-br from-rose-300/30 via-pink-300/30 to-purple-300/30 blur-3xl pointer-events-none"></div>

                {/* Top "paper" edge */}
                <div className="relative mx-auto max-w-md sm:max-w-lg md:max-w-3xl h-6 sm:h-8 bg-gradient-to-r from-rose-100 via-neutral-50 to-pink-100 rounded-t-2xl shadow-md" />

                {/* Letter body */}
                <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-neutral-200/70">
                  {/* Close button */}
                  <button
                    type="button"
                    onClick={() => setIsLetterOpen(false)}
                    className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110"
                    aria-label="Close letter"
                  >
                    ✕
                  </button>

                  {/* Header */}
                  <div className="text-center mb-6 sm:mb-8">
                    <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-rose-400 mb-2">
                      A Note From Your Children
                    </p>
                    <p className="text-lg sm:text-xl md:text-2xl italic text-neutral-800">
                      Dear Mom & Dad,
                    </p>
                  </div>

                  {/* Content */}
                  <div className="space-y-4 sm:space-y-5 text-neutral-700 text-sm sm:text-base md:text-lg leading-relaxed">
                    <p>
                      As we celebrate another year of your beautiful journey together, I want
                      you to know how much you mean to me and how much I love you both. You 
                      both are the light of my life and I am so grateful to have you both in my life.
                    </p>

                    <p>
                      I&apos;ve watched you laugh together, support each other, and create a home filled with
                      warmth, safety, and endless love. Your love shows us how love shall be and how to support
                      each other in all situations. It's a beautiful example to follow.
                    </p>

                    <p>
                      Thank you for every sacrifice you&apos;ve made, every lesson you&apos;ve taught us without
                      words, and every moment you&apos;ve stood by each other and by us. Your marriage is not
                      just a bond between two people; it&apos;s the heart of our family. Thank you for taking
                      care of us everytime and being wonderful the way you are.
                    </p>

                    <p>
                      Today isn&apos;t just an anniversary on the calendar. It&apos;s a reminder of all the years
                      you&apos;ve spent choosing kindness, patience, and understanding. It&apos;s a celebration of
                      the love story that made us who we are.
                    </p>
                  </div>

                  {/* Signature */}
                  <div className="mt-8 sm:mt-10 pt-4 border-t border-dashed border-neutral-200 text-center">
                    <p className="text-sm sm:text-base md:text-lg text-neutral-800 font-medium">
                      With all our love,
                    </p>
                    <p className="text-xs sm:text-sm md:text-base text-neutral-600 mt-1">
                      Your Children 💕
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Card Gallery Section - Memory Cards */}
      <section className="relative min-h-screen flex items-center justify-center py-12 sm:py-16 md:py-24 bg-gradient-to-b from-white via-neutral-50/50 to-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-rose-100/30 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/3 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-pink-100/30 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full">
          <div
            ref={(el) => {
              sectionRefs.current['cards-title'] = el;
            }}
            className={`text-center mb-12 sm:mb-16 md:mb-20 transition-all duration-1000 ${
              visibleSections.has('cards-title') ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
            }`}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-neutral-800 mb-3 sm:mb-4 tracking-tight">
              Memory Cards
            </h2>
            <p className="text-neutral-600 font-light text-base sm:text-lg">Some fun memories and thoughts</p>
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent mx-auto mt-4 sm:mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
            {cardVariants.map((card, index) => (
              <div
                key={index}
                ref={(el) => {
                  sectionRefs.current[`card-${index}`] = el;
                }}
                className={`group relative transition-all duration-1000 ${
                  visibleSections.has(`card-${index}`)
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-12 scale-95'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                  transform: isDesktop ? `rotate(${card.rotation}deg)` : 'none',
                }}
                onMouseEnter={(e) => {
                  if (isDesktop) e.currentTarget.style.transform = `rotate(0deg) scale(1.02)`;
                }}
                onMouseLeave={(e) => {
                  if (isDesktop) e.currentTarget.style.transform = `rotate(${card.rotation}deg) scale(1)`;
                }}
              >
                <div
                  className={`absolute -inset-1 sm:-inset-2 bg-gradient-to-br ${card.gradientGlow} rounded-2xl sm:rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                ></div>

                <div className="relative bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 h-full shadow-xl border border-neutral-200/60 transition-all duration-500 group-hover:shadow-2xl group-hover:border-neutral-300 min-h-[380px] sm:min-h-[420px]">
                  <div className={`absolute top-0 right-0 w-20 sm:w-28 h-20 sm:h-28 ${card.accentBg} rounded-bl-2xl sm:rounded-bl-3xl`}></div>

                  {/* Emoji */}
                  <div className="relative mb-3 sm:mb-4">
                    <div
                      className={`absolute -left-2 sm:-left-3 -top-2 sm:-top-3 w-14 sm:w-18 h-14 sm:h-18 bg-gradient-to-br ${card.gradient} rounded-2xl sm:rounded-3xl blur-sm opacity-50`}
                    ></div>
                    <div className="relative text-4xl sm:text-5xl">{card.emoji}</div>
                  </div>

                  {/* Image - full width, keeps aspect ratio, no cropping */}
                  {card.imageSrc ? (
                    <div className="relative mb-4 sm:mb-5 overflow-hidden rounded-xl border border-neutral-100 shadow-sm bg-neutral-50">
                      <Image
                        src={card.imageSrc}
                        alt={card.title ?? `Memory ${index + 1}`}
                        width={1200}
                        height={800}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        className="w-full h-auto block"
                      />
                    </div>
                  ) : (
                    // fallback if image missing
                    <div className="mb-4 sm:mb-5 rounded-xl border border-neutral-100 shadow-sm bg-gradient-to-br from-neutral-100 to-neutral-50 flex items-center justify-center">
                      <div className="text-4xl">{card.emoji}</div>
                    </div>
                  )}

                  {/* Number badge */}
                  <div
                    className={`absolute top-3 sm:top-4 right-3 sm:right-4 w-8 sm:w-10 h-8 sm:h-10 bg-gradient-to-br ${card.accentGradient} rounded-full flex items-center justify-center text-white text-xs sm:text-sm font-bold shadow-lg`}
                  >
                    {index + 1}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-medium text-neutral-800 mb-2 sm:mb-3 relative z-10">
                    {card.title ?? `Funny Memory #${index + 1}`}
                  </h3>

                  {/* Description */}
                  <div className="space-y-2 sm:space-y-3">
                    <div className="h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent"></div>
                    <p className="text-neutral-600 font-light leading-relaxed text-sm sm:text-base md:text-lg">
                      {card.description ??
                        'Add your funny memory or joke here! This is where you can write something special, memorable, or just plain hilarious that will make them smile.'}
                    </p>
                  </div>

                  <div className={`mt-5 sm:mt-6 h-1 sm:h-1.5 bg-gradient-to-r ${card.accentLine} to-transparent rounded-full`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Romantic Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-900">
        {/* Stars */}
        <div className="absolute inset-0">
          {stars.map((star, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-0.5 bg-white/40 rounded-full animate-twinkle"
              style={{
                left: `${star.left}%`,
                top: `${star.top}%`,
                animationDelay: `${star.delay}s`,
              }}
            />
          ))}
        </div>

        {/* Floating hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {hearts.map((heart, i) => (
            <div
              key={i}
              className="absolute text-rose-300/20 animate-float"
              style={{
                left: `${heart.left}%`,
                animationDelay: `${heart.delay}s`,
                fontSize: `${heart.size}px`,
              }}
            >
              ❤️
            </div>
          ))}
        </div>

        <div 
          ref={(el) => { sectionRefs.current['final'] = el; }}
          className={`relative z-10 max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-24 text-center transition-all duration-1000 ${
            visibleSections.has('final') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="mb-12 sm:mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-white mb-4 sm:mb-6 tracking-tight">
              Forever & Always
            </h2>
            <div className="text-xl sm:text-2xl md:text-3xl font-light text-rose-300 mb-4 sm:mb-6">
              Jitesh &amp; Parul
            </div>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-rose-400/50 to-transparent mx-auto"></div>
          </div>

          <div className="space-y-6 sm:space-y-8 md:space-y-10 text-white/90">
            <p className="text-xl sm:text-2xl md:text-3xl leading-relaxed font-light px-4">
              Your love story is our favorite story.
            </p>
            
            <p className="text-lg sm:text-xl md:text-2xl leading-relaxed font-light text-white/80 px-4">
              May your hearts always beat as one,<br />
              May your smiles always light up each other&apos;s days,<br />
              And may your love continue to grow stronger with each passing year.
            </p>

            <div className="mt-12 sm:mt-16 md:mt-20">
              <div className="text-5xl sm:text-6xl md:text-7xl mb-6 sm:mb-8 animate-pulse">💕</div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-light mt-6 sm:mt-8">
                Happy Anniversary
              </div>
              <div className="text-lg sm:text-xl md:text-2xl font-light text-rose-300/90 mt-4">
                Papa &amp; Mummy
              </div>
            </div>

            <div className="mt-12 sm:mt-16 md:mt-20 text-sm sm:text-base md:text-lg text-white/60 italic font-light px-4">
              &quot;The best thing to hold onto in life is each other.&quot;
            </div>
          </div>
        </div>
      </section>

      {/* Footer – single romantic theme */}
      <footer className="relative py-12 sm:py-16 md:py-20 lg:py-24 overflow-hidden bg-gradient-to-br from-rose-950 via-pink-950 to-purple-950">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Simple footer heading */}
          <div className="mb-10 sm:mb-12 md:mb-16 text-center">
            <h3 className="font-light text-sm sm:text-base mb-2 text-white/80">
              Thank you for loving each other this beautifully
            </h3>
            <p className="text-xs sm:text-sm text-white/60">
              This page is a small reflection of a very big love.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-12 md:mb-16">
            <div className="relative group">
              <div className="absolute -left-2 sm:-left-4 top-0 w-0.5 sm:w-1 h-full bg-gradient-to-b from-rose-400 to-transparent"></div>
              <div className="pl-4 sm:pl-6">
                <h3 className="font-light text-lg sm:text-xl mb-3 sm:mb-5 text-rose-200">
                  Made with Love
                </h3>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-white/60">
                  A special anniversary surprise crafted with care and affection for two amazing people.
                </p>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -left-2 sm:-left-4 top-0 w-0.5 sm:w-1 h-full bg-gradient-to-b from-pink-400 to-transparent"></div>
              <div className="pl-4 sm:pl-6">
                <h3 className="font-light text-lg sm:text-xl mb-3 sm:mb-5 text-pink-200">
                  Years Together
                </h3>
                <div className="flex items-baseline gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <span className="text-4xl sm:text-5xl font-light text-rose-300">21</span>
                  <span className="text-xs sm:text-sm text-white/50 font-light">and counting</span>
                </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -left-2 sm:-left-4 top-0 w-0.5 sm:w-1 h-full bg-gradient-to-b from-purple-400 to-transparent"></div>
              <div className="pl-4 sm:pl-6">
                <h3 className="font-light text-lg sm:text-xl mb-3 sm:mb-5 text-purple-200">
                  With Gratitude
                </h3>
                <p className="text-xs sm:text-sm font-light leading-relaxed text-white/60">
                  Thank you for being the best parents and showing us what true love looks like every single day.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-rose-500/40 via-pink-500/40 via-purple-500/40 to-transparent"></div>
        </div>
      </footer>
    </div>
  );
}
