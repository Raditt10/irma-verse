"use client"
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import SearchBar from "@/components/ui/SearchBar";
import {
  ArrowRight,
  Award,
  BookMarked,
  Calendar,
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  Contact,
  Facebook,
  GraduationCap,
  HelpCircle,
  Home as HomeIcon,
  Instagram,
  LayoutGrid,
  MessageSquare,
  Newspaper,
  Shield,
  Sparkles,
  Star,
  Trophy,
  Users,
  Youtube,
} from "lucide-react";

// Delay for the hero's CSS entrance animation (.hero-in* in globals.css)
const heroDelay = (ms: number) => ({ "--hero-delay": `${ms}ms` }) as React.CSSProperties;

// Responsive WebP variants (see public/*-{width}w.webp) so phones never download the desktop size
const MODEL_1_SRCSET = "/model_1-480w.webp 480w, /model_1-800w.webp 800w, /model_1.webp 1520w";
const MODEL_1_SIZES = "(min-width: 1536px) 710px, (min-width: 1280px) 655px, (min-width: 1024px) 580px, (min-width: 640px) 285px, 225px";
const MODEL_2_SRCSET = "/model_2-560w.webp 560w, /model_2-960w.webp 960w, /model_2.webp 1436w";
const MODEL_2_SIZES = "(min-width: 1536px) 672px, (min-width: 1280px) 605px, (min-width: 1024px) 538px, (min-width: 640px) 370px, 302px";
const MODEL_3_SRCSET = "/model_3-400w.webp 400w, /model_3-720w.webp 720w, /model_3.webp 1070w";
const MODEL_3_SIZES = "(min-width: 1280px) 422px, (min-width: 1024px) 379px, (min-width: 768px) 320px, (min-width: 640px) 256px, 175px";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({ totalMembers: 0, totalInstructors: 0 });
  // State untuk Galeri
  const [currentSlide, setCurrentSlide] = useState(0);

  // Redirect instruktur ke /academy
  useEffect(() => {
    if (status === "authenticated" && session?.user?.role === "instruktur") {
      router.replace("/academy");
    }
  }, [status, session, router]);

  // Data Gambar Galeri
  const galleryItems = [
    {
      src: "https://picsum.photos/seed/kegiatan1/800/400",
      title: "Kajian Akbar Bulanan",
      description: "Serunya belajar bersama ustadz tamu di Masjid Sekolah."
    },
    {
      src: "https://picsum.photos/seed/kegiatan2/800/400",
      title: "Rihlah Alam Terbuka",
      description: "Mentadaburi alam sambil mempererat ukhuwah antar anggota."
    },
    {
      src: "https://picsum.photos/seed/kegiatan3/800/400",
      title: "Latihan Marawis",
      description: "Persiapan penampilan untuk acara perpisahan sekolah."
    },
    {
      src: "https://picsum.photos/seed/kegiatan4/800/400",
      title: "Bakti Sosial IRMA",
      description: "Berbagi kebahagiaan dengan masyarakat sekitar sekolah."
    }
  ];

  // Auto slide; the timer restarts on every change so a manual click is never followed by an instant jump
  useEffect(() => {
    const timer = setTimeout(() => setCurrentSlide((prev) => (prev + 1) % galleryItems.length), 5000);
    return () => clearTimeout(timer);
  }, [currentSlide, galleryItems.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % galleryItems.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);

  // Entrance animations: blocks marked data-reveal that start below the fold are hidden ("armed"),
  // then shown ("in") as they scroll into view, staggered within each batch. Styles: globals.css.
  // Content already on screen is never hidden, so a slow device never shows a blank page.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const isDecor = (el: Element) => (el.closest("[aria-hidden='true']") ? 1 : 0);
    const below = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight)
      // Observation order is the stagger order: real content first, decorative stickers last
      .sort((a, b) => isDecor(a) - isDecor(b));
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement;
            el.style.setProperty("--reveal-delay", `${Math.min(i * 50, 600)}ms`);
            el.dataset.revealState = "in";
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    below.forEach((el) => {
      el.dataset.revealState = "armed";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: LayoutGrid,
      title: "Dashboard",
      description: "Pantau seluruh aktivitas dan progres IRMA Anda",
      gradient: "from-emerald-400 to-teal-500",
    },
    {
      icon: Calendar,
      title: "Jadwal Kajian",
      description: "Lihat jadwal kajian mingguan per kelas",
      gradient: "from-green-400 to-emerald-500",
    },
    {
      icon: BookMarked,
      title: "Rekapan Materi",
      description: "Akses rangkuman materi yang telah dipelajari",
      gradient: "from-teal-400 to-green-500",
    },
    {
      icon: HelpCircle,
      title: "Kuis",
      description: "Uji pemahaman materi dengan kuis interaktif",
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      icon: MessageSquare,
      title: "Forum Diskusi",
      description: "Diskusikan topik kajian bersama anggota",
      gradient: "from-green-500 to-emerald-600",
    },
    {
      icon: Award,
      title: "Peringkat",
      description: "Lihat papan peringkat anggota terbaik",
      gradient: "from-teal-500 to-green-600",
    },
    {
      icon: CalendarDays,
      title: "Kegiatan",
      description: "Info jadwal event dan kegiatan IRMA",
      gradient: "from-emerald-400 to-green-400",
    },
    {
      icon: GraduationCap,
      title: "Program Kurikulum",
      description: "Kurikulum pembelajaran yang terstruktur",
      gradient: "from-green-400 to-teal-400",
    },
    {
      icon: Trophy,
      title: "Info Perlombaan",
      description: "Informasi lomba dan kompetisi terbaru",
      gradient: "from-teal-500 to-emerald-500",
    },
    {
      icon: Contact,
      title: "Instruktur",
      description: "Kenali instruktur dan pemateri kajian",
      gradient: "from-emerald-600 to-green-600",
    },
    {
      icon: Users,
      title: "Daftar Anggota",
      description: "Lihat seluruh daftar anggota IRMA",
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: Newspaper,
      title: "Berita IRMA",
      description: "Baca berita dan artikel terbaru",
      gradient: "from-teal-400 to-emerald-600",
    },
  ];

  const today = new Date();
  const hari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];
  const tanggalStr = `${hari[today.getDay()]}, ${today.getDate()} ${
    bulan[today.getMonth()]
  } ${today.getFullYear()}`;

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/public/stats");
        const data = await res.json();
        if (data.totalMembers !== undefined) {
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch stats", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-700 via-teal-600 to-cyan-500 text-white relative">
      {/* Background patterns */}
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.22), transparent 38%), radial-gradient(circle at 78% 12%, rgba(59,130,246,0.28), transparent 32%), radial-gradient(circle at 68% 72%, rgba(16,185,129,0.42), transparent 32%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative w-full z-40">
        {/* Top Info Bar */}
        <div className="hero-in-down flex items-center justify-between py-2 sm:py-4 px-3 sm:px-6 lg:px-8 text-sm text-white/80 max-w-7xl mx-auto">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <CalendarDays className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="text-[10px] sm:text-sm font-semibold">{tanggalStr}</span>
          </div>
        </div>

        {/* Header & Hero Section */}
        <div className="flex flex-col gap-3 sm:gap-4 pb-8 sm:pb-12">
          {/* Navbar */}
          <div className="hero-in-down flex items-center justify-between gap-3 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8" style={heroDelay(60)}>
            <div className="flex items-center hover:scale-105 transition-transform duration-300">
              {/* LOGO CARD */}
              <img
                src="/logo-192w.webp"
                alt="IRMA Verse"
                width={192}
                height={192}
                className="h-10 w-10 sm:h-14 sm:w-14 object-contain drop-shadow-md"
              />
            </div>

            {/* Cartoon Nav Pill (Desktop) */}
            <nav className="hidden lg:flex items-center gap-2 bg-emerald-950/55 p-1.5 rounded-full border-2 border-white/40 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
              {[
                { id: 'beranda', name: 'Beranda', icon: HomeIcon },
                { id: 'galeri', name: 'Galeri Kegiatan', icon: Camera },
                { id: 'faq', name: 'FAQ', icon: HelpCircle },
              ].map((item) => {
                const Icon = item.icon;
                const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  if (item.id === 'beranda') {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                  }
                };
                return (
                  <Link 
                    key={item.id} 
                    href={`#${item.id}`} 
                    onClick={handleClick}
                    className="group flex items-center gap-2 px-4 py-2 rounded-full font-black text-sm text-white/95 hover:text-emerald-900 hover:bg-white border-2 border-transparent hover:border-emerald-400 hover:shadow-[3px_3px_0px_0px_#064e3b] transition-all duration-200 active:translate-y-0.5"
                  >
                    <div className="w-6 h-6 rounded-full bg-white/20 group-hover:bg-emerald-100 flex items-center justify-center transition-colors shadow-inner group-hover:rotate-12 duration-200">
                      <Icon className="h-3.5 w-3.5 text-yellow-300 group-hover:text-emerald-600 stroke-[3px] transition-colors" />
                    </div>
                    <span className="tracking-wide">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex items-center gap-1.5">
                {[
                  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
                  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                ].map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white/90 hover:text-emerald-700 flex items-center justify-center border-2 border-white/30 hover:border-emerald-400 shadow-sm hover:shadow-[2px_2px_0px_0px_#064e3b] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                    >
                      <Icon className="h-4 w-4 stroke-[2.5px]" />
                    </a>
                  );
                })}
              </div>
              <Link
                href="/auth"
                className="relative overflow-hidden px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-black rounded-full sm:rounded-2xl border-b-4 border-emerald-800 bg-white text-emerald-800 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.2)] group transition-all duration-200 active:border-b-0 active:translate-y-1 hover:brightness-105 flex items-center gap-2"
              >
                <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-emerald-600 stroke-[3px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <span>Login</span>
              </Link>
            </div>
          </div>
          {/* Mobile Bottom Bar (glass) */}
          <nav
            aria-label="Navigasi halaman"
            className="lg:hidden fixed left-1/2 -translate-x-1/2 z-[100] flex items-center gap-1 p-1.5 rounded-full bg-white/55 backdrop-blur-md backdrop-saturate-150 border-2 border-white/70 ring-1 ring-emerald-900/10 shadow-[3px_3px_0px_0px_rgba(6,78,59,0.35)]"
            style={{ bottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
          >
            {[
              { id: 'beranda', icon: HomeIcon, label: 'Beranda', short: 'Beranda' },
              { id: 'galeri', icon: Camera, label: 'Galeri Kegiatan', short: 'Galeri' },
              { id: 'faq', icon: HelpCircle, label: 'Pertanyaan Umum', short: 'FAQ' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  aria-label={item.label}
                  title={item.label}
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.id === 'beranda') {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="flex flex-col items-center justify-center gap-0.5 min-w-[4.25rem] px-3 py-1.5 rounded-full text-emerald-700 hover:bg-white/60 active:bg-emerald-500 active:text-white active:scale-95 transition-all duration-150"
                >
                  <Icon className="h-5 w-5 stroke-[2.5px]" />
                  <span className="text-[10px] font-bold leading-none">{item.short}</span>
                </Link>
              );
            })}
          </nav>

          {/* Hero Content Area */}
          <div className="relative flex flex-col lg:grid lg:grid-cols-2 gap-6 sm:gap-8 items-center pt-4 sm:pt-8 max-w-7xl mx-auto w-full px-3 sm:px-6 lg:px-8">
            <div className="relative space-y-4 sm:space-y-6 z-10 w-full">
              <div className="hero-in inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/20 border-2 border-white/30 text-white text-[10px] sm:text-sm font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] transform -rotate-1 hover:rotate-0 transition-all" style={heroDelay(120)}>
                Official Website <span className="text-emerald-100 bg-emerald-600 px-1 rounded text-[10px] sm:text-sm">Irma Al-Hikmah</span>
              </div>

              <div className="hero-in space-y-1 sm:space-y-2" style={heroDelay(180)}>
                <p className="text-xs sm:text-base font-bold text-white/80 tracking-wide">ROHIS DIGITAL SEKOLAH</p>
                <h1 className="text-3xl sm:text-5xl lg:text-7xl font-extrabold leading-tight drop-shadow-[4px_4px_0px_rgba(0,0,0,0.15)]">
                  IRMA <span className="bg-linear-to-r from-emerald-200 via-white to-cyan-200 bg-clip-text text-transparent">VERSE</span>
                </h1>
              </div>

              <p className="hero-in text-xs sm:text-base text-white/90 font-medium leading-relaxed max-w-[65%] sm:max-w-lg drop-shadow-sm" style={heroDelay(240)}>
                Platform digital yang menghubungkan seluruh anggota IRMA dengan sistem terorganisir, modern, dan efisien untuk pembelajaran Islami yang lebih baik.
              </p>

              {/* Logo Sekolah SMKN 13 Bandung */}
              <div className="hero-in flex items-center gap-3 sm:gap-4 pt-1 sm:pt-2" style={heroDelay(300)}>
                <img src="/logo13-144w.webp" alt="Logo SMKN 13 Bandung" width={144} height={144} className="h-10 sm:h-12 w-auto object-contain drop-shadow-md" />
                <div>
                  <p className="text-[9px] sm:text-[10px] font-extrabold text-emerald-200 uppercase tracking-tight drop-shadow-sm">Aplikasi Dipelihara di</p>
                  <p className="text-sm sm:text-base font-bold text-white drop-shadow-sm">SMKN 13 Bandung</p>
                </div>
              </div>

              {/* Search Bar (Berada di Bawah Logo Sekolah) */}
              <div className="hero-in w-full max-w-md bg-white/25 rounded-2xl p-1.5 sm:p-2 border-2 border-white/20 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)] relative z-30" style={heroDelay(360)}>
                <SearchBar limitTypes={["news", "schedule"]} />
              </div>
            </div>

            {/* Gambar Model Khusus Mobile (Menempel di Kanan Judul) */}
            <div className="hero-in-right absolute right-[-1rem] sm:right-[-1.5rem] top-4 sm:top-8 flex lg:hidden justify-end pointer-events-none z-0" style={heroDelay(150)}>
              <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(52,211,153,0.2),transparent)] scale-150 rounded-full pointer-events-none" />
              <div className="relative pr-5 pb-5 -mr-5 -mb-5" style={{ WebkitMaskImage: "linear-gradient(to bottom, black 68%, rgba(0,0,0,0.75) 74%, rgba(0,0,0,0.45) 79.5%, rgba(0,0,0,0.2) 84%, rgba(0,0,0,0.07) 87%, rgba(0,0,0,0.02) 89%, transparent 90%)", maskImage: "linear-gradient(to bottom, black 68%, rgba(0,0,0,0.75) 74%, rgba(0,0,0,0.45) 79.5%, rgba(0,0,0,0.2) 84%, rgba(0,0,0,0.07) 87%, rgba(0,0,0,0.02) 89%, transparent 90%)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}>
              <img
                src="/model_1.webp"
                srcSet={MODEL_1_SRCSET}
                sizes={MODEL_1_SIZES}
                width={1520}
                height={1626}
                fetchPriority="high"
                alt="Anggota IRMA Al-Hikmah menyambut pengunjung"
                className="relative h-60 sm:h-76 w-auto object-contain opacity-90"
                style={{ 
                  filter: "drop-shadow(3px 3px 0px #ffffff) drop-shadow(10px 10px 0px rgba(0,0,0,0.2))"
                }} 
              />
              </div>
            </div>

            {/* Gambar Model Desktop */}
            <div className="hero-in-right relative mt-8 lg:mt-0 hidden lg:flex justify-center lg:justify-end items-end z-10 lg:translate-x-8 xl:translate-x-14 2xl:translate-x-20" style={heroDelay(150)}>
               <div className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(52,211,153,0.25),transparent)] scale-150 rounded-full pointer-events-none" />
               <div className="relative pr-5 pb-5 -mr-5 -mb-5" style={{ WebkitMaskImage: "linear-gradient(to bottom, black 68%, rgba(0,0,0,0.75) 74%, rgba(0,0,0,0.45) 79.5%, rgba(0,0,0,0.2) 84%, rgba(0,0,0,0.07) 87%, rgba(0,0,0,0.02) 89%, transparent 90%)", maskImage: "linear-gradient(to bottom, black 68%, rgba(0,0,0,0.75) 74%, rgba(0,0,0,0.45) 79.5%, rgba(0,0,0,0.2) 84%, rgba(0,0,0,0.07) 87%, rgba(0,0,0,0.02) 89%, transparent 90%)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}>
               <img
                src="/model_1.webp"
                srcSet={MODEL_1_SRCSET}
                sizes={MODEL_1_SIZES}
                width={1520}
                height={1626}
                fetchPriority="high"
                alt="Anggota IRMA Al-Hikmah menyambut pengunjung"
                className="relative lg:h-[620px] xl:h-[700px] 2xl:h-[760px] w-auto object-contain pointer-events-none select-none"
                style={{ 
                  filter: "drop-shadow(6px 6px 0px #ffffff) drop-shadow(18px 18px 0px rgba(0,0,0,0.25))"
                }} 
              />
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Icons Section - Cartoon Style */}
      <section id="fitur" className="py-16 sm:py-24 relative bg-emerald-50 z-0">
        {/* Wavy edges in the section's own color so they blend into the teal page background */}
        <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="absolute bottom-full left-0 w-full h-6 sm:h-10 fill-emerald-50 pointer-events-none" aria-hidden="true">
          <path d="M0,40 L0,20 Q75,0 150,20 T300,20 T450,20 T600,20 T750,20 T900,20 T1050,20 T1200,20 L1200,40 Z" />
        </svg>
        <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="absolute top-full left-0 w-full h-6 sm:h-10 fill-emerald-50 pointer-events-none rotate-180" aria-hidden="true">
          <path d="M0,40 L0,20 Q75,0 150,20 T300,20 T450,20 T600,20 T750,20 T900,20 T1050,20 T1200,20 L1200,40 Z" />
        </svg>

        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {/* Dot pattern, faded toward the center so cards stay readable */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: "radial-gradient(#a7f3d0 1.5px, transparent 1.5px)",
              backgroundSize: "22px 22px",
              WebkitMaskImage: "radial-gradient(ellipse at center, transparent 35%, black 75%)",
              maskImage: "radial-gradient(ellipse at center, transparent 35%, black 75%)",
            }}
          />
          {/* Cartoon stickers: small and kept in the section padding on mobile so they never cover the cards */}
          <div data-reveal="pop" className="absolute top-5 left-4 w-9 h-9 rounded-xl border-2 shadow-[3px_3px_0px_0px_#064e3b] md:top-16 md:left-[6%] md:w-16 md:h-16 md:rounded-2xl md:border-[3px] md:shadow-[4px_4px_0px_0px_#064e3b] bg-yellow-200 border-emerald-900/80 -rotate-12" />
          <div data-reveal="pop" className="absolute top-12 left-14 w-5 h-5 border-2 shadow-[2px_2px_0px_0px_#064e3b] md:top-28 md:left-[11%] md:w-8 md:h-8 md:border-[3px] md:shadow-[3px_3px_0px_0px_#064e3b] rounded-full bg-emerald-300 border-emerald-900/80" />
          <div data-reveal="pop" className="absolute bottom-3 right-5 w-11 h-11 border-2 shadow-[3px_3px_0px_0px_#064e3b] md:bottom-16 md:right-[6%] md:w-20 md:h-20 md:border-[3px] md:shadow-[4px_4px_0px_0px_#064e3b] rounded-full bg-teal-200 border-emerald-900/80" />
          <div data-reveal="pop" className="absolute bottom-6 right-20 w-6 h-6 rounded-lg border-2 shadow-[2px_2px_0px_0px_#064e3b] md:bottom-36 md:right-[12%] md:w-10 md:h-10 md:rounded-xl md:border-[3px] md:shadow-[3px_3px_0px_0px_#064e3b] bg-white border-emerald-900/80 rotate-12" />
          <Sparkles data-reveal="pop" className="absolute top-6 right-5 h-7 w-7 md:top-20 md:right-[9%] md:h-10 md:w-10 text-yellow-400 stroke-[2.5px] rotate-12" />
          <Star data-reveal="pop" className="absolute bottom-4 left-5 h-7 w-7 md:bottom-24 md:left-[8%] md:h-9 md:w-9 text-emerald-400 fill-emerald-200 stroke-[2.5px] -rotate-12" />
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
          <div data-reveal className="text-center mb-8 sm:mb-14">

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold bg-linear-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent mb-2 sm:mb-4 drop-shadow-[2px_2px_0px_#a7f3d0] relative z-10">Apa saja yang ada?</h2>
            <p className="text-sm sm:text-lg text-slate-500 font-bold max-w-md mx-auto text-balance">Semua yang kamu butuhkan untuk kegiatan <span className="whitespace-nowrap">IRMA Al-Hikmah</span>, dalam satu aplikasi</p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-5 lg:gap-6">
            {features.map((feature, index) => {
              const hoverRotate = index % 2 === 0 ? "hover:-rotate-3" : "hover:rotate-3";
              return (
                // The wrapper animates in; the card keeps its own hover transition
                <div key={index} data-reveal="pop">
                  <div
                    className={`group h-full flex flex-col items-center bg-white rounded-2xl sm:rounded-3xl border-[3px] border-slate-100 hover:border-emerald-300 p-2.5 sm:p-4 transition-all duration-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.08)] hover:shadow-[6px_6px_0px_0px_rgba(16,185,129,0.25)] hover:-translate-y-2 ${hoverRotate}`}
                  >
                    <div className="w-11 h-11 sm:w-16 sm:h-16 flex items-center justify-center mb-1.5 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-8 w-8 sm:h-10 sm:w-10 text-emerald-500 stroke-[2px] drop-shadow-sm group-hover:text-emerald-600 transition-colors duration-300" />
                    </div>
                    <p className="text-[11px] sm:text-[13px] font-extrabold text-slate-700 text-center leading-tight group-hover:text-emerald-600 transition-colors duration-300">
                      {feature.title}
                    </p>
                    <p className="hidden sm:block text-[11px] text-slate-500 font-semibold mt-1 leading-snug text-center line-clamp-2">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>



      {/* CARTOON GALLERY SECTION */}
      <section id="galeri" className="pt-8 sm:pt-14 pb-14 sm:pb-24 relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

          <div className="relative max-w-5xl mx-auto">
            {/* Model 3 Showcase (Di Belakang Galeri, Pas di Bawah Tangan) */}
            <div className="relative z-0 flex flex-col items-center justify-end -mb-[95px] xs:-mb-[115px] sm:-mb-[142px] md:-mb-[175px] lg:-mb-[208px] xl:-mb-[232px]">
              {/* Radial ambient glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-96 md:w-[500px] h-64 sm:h-96 md:h-[500px] bg-[radial-gradient(closest-side,rgba(52,211,153,0.25),transparent)] scale-150 rounded-full pointer-events-none" />

              {/* Model 3 Wrapper (rises from behind the frame on scroll) */}
              <div data-reveal className="relative flex flex-col items-center">
                <img
                  src="/model_3.webp"
                  srcSet={MODEL_3_SRCSET}
                  sizes={MODEL_3_SIZES}
                  width={1070}
                  height={1470}
                  loading="lazy"
                  decoding="async"
                  alt="Anggota IRMA Al-Hikmah menunjuk galeri kegiatan"
                  className="relative h-60 xs:h-72 sm:h-88 md:h-[440px] lg:h-[520px] xl:h-[580px] w-auto object-contain object-bottom pointer-events-none select-none"
                  style={{
                    filter: "drop-shadow(5px 5px 0px #ffffff) drop-shadow(15px 15px 0px rgba(0,0,0,0.22))",
                  }}
                />
              </div>
            </div>

            {/* Gallery Frame & Controls Container */}
            <div data-reveal className="relative">
              {/* Frame Kartun */}
              <div className="relative z-10 aspect-video md:aspect-21/9 rounded-3xl sm:rounded-4xl border-4 sm:border-8 border-white/40 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.15)] sm:shadow-[12px_12px_0px_0px_rgba(0,0,0,0.2)] bg-emerald-950/80 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500 group">
                {/* Slides */}
                {galleryItems.map((item, index) => (
                  <div 
                    key={index} 
                    className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out ${index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                  >
                    <img src={item.src} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    {/* TEXT OVERLAY */}
                    <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/90 via-black/50 to-transparent px-4 py-3 sm:p-6 md:p-10 text-white">
                      <h3 className="text-sm sm:text-2xl md:text-3xl font-extrabold mb-0.5 sm:mb-2 text-yellow-300 drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)] leading-tight">{item.title}</h3>
                      <p className="text-[10px] sm:text-sm md:text-lg text-white font-bold max-w-2xl drop-shadow-md line-clamp-1 sm:line-clamp-none">{item.description}</p>
                    </div>
                  </div>
                ))}

                {/* Judul Kegiatan Kami di Bagian Atas Dalam Galeri (Tepat di bawah jari telunjuk model) */}
                <div className="absolute top-0 left-0 right-0 z-20 flex flex-col items-center pt-3 sm:pt-5 md:pt-7 pb-8 sm:pb-12 bg-linear-to-b from-black/85 via-black/45 to-transparent pointer-events-none px-4 text-center">
                  <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
                    <span className="bg-linear-to-r from-yellow-200 to-amber-300 bg-clip-text text-transparent">Kegiatan</span> Kami
                  </h2>
                  <p className="text-[10px] sm:text-xs md:text-sm text-white/90 font-bold drop-shadow-md max-w-md mt-0.5 sm:mt-1">
                    Lihat kegiatan IRMA yang penuh warna dan bersemangat! 
                  </p>
                </div>

                {/* Navigation Buttons */}
                <button onClick={prevSlide} aria-label="Kegiatan sebelumnya" className="absolute left-1.5 sm:left-4 top-1/2 -translate-y-1/2 bg-white text-emerald-700 p-2 sm:p-4 rounded-xl sm:rounded-2xl border-b-3 sm:border-b-4 border-emerald-800 shadow-lg hover:bg-gray-100 active:border-b-0 active:translate-y-1 transition-all z-20">
                  <ChevronLeft className="h-4 w-4 sm:h-8 sm:w-8 stroke-[4px]" />
                </button>
                
                <button onClick={nextSlide} aria-label="Kegiatan berikutnya" className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 bg-white text-emerald-700 p-2 sm:p-4 rounded-xl sm:rounded-2xl border-b-3 sm:border-b-4 border-emerald-800 shadow-lg hover:bg-gray-100 active:border-b-0 active:translate-y-1 transition-all z-20">
                  <ChevronRight className="h-4 w-4 sm:h-8 sm:w-8 stroke-[4px]" />
                </button>
              </div>

              {/* Decoration Dots */}
              <div className="flex justify-center gap-2 sm:gap-3 mt-5 sm:mt-8 relative z-10">
                {galleryItems.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-3 sm:h-4 md:h-5 rounded-full transition-all duration-300 border-2 sm:border-[3px] border-white/40 shadow-sm ${
                      currentSlide === index ? "w-8 sm:w-10 md:w-12 bg-yellow-400 scale-110" : "w-3 sm:w-4 md:w-5 bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Tampilkan kegiatan ${index + 1}`}
                    aria-current={currentSlide === index ? "true" : undefined}
                  />
                ))}
              </div>
              
              {/* Corner Glows (Nempel ke Sudut Galeri) */}
              <div className="absolute -top-6 -left-6 sm:-top-10 sm:-left-10 w-24 h-24 bg-[radial-gradient(closest-side,rgba(250,204,21,0.6),transparent)] scale-150 rounded-full animate-bounce hidden sm:block pointer-events-none z-0"></div>
              <div className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 w-36 h-36 bg-[radial-gradient(closest-side,rgba(34,211,238,0.6),transparent)] scale-150 rounded-full animate-pulse delay-700 hidden sm:block pointer-events-none z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-14 sm:py-24 relative overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-1/4 left-5 w-72 h-72 bg-[radial-gradient(closest-side,rgba(52,211,153,0.2),transparent)] scale-150 rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[radial-gradient(closest-side,rgba(34,211,238,0.2),transparent)] scale-150 rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div data-reveal className="text-center mb-6 sm:mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-2 sm:mb-3 leading-tight drop-shadow-[3px_3px_0px_rgba(0,0,0,0.15)]">
               FAQ <span className="bg-linear-to-r from-yellow-200 via-emerald-100 to-cyan-200 bg-clip-text text-transparent" style={{ textShadow: "2px 2px 0px rgba(0,0,0,0.2)" }}>Terkait</span>
            </h2>
            <p className="text-xs sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto font-bold leading-relaxed drop-shadow-sm text-balance">
              Semua hal yang sering kamu tanyakan seputar aktivitas dan penggunaan aplikasi IRMAVerse!
            </p>
          </div>

          {/* 2-Column Comic Grid: Left Questions, Right Model Showcase */}
          <div className="relative flex flex-col items-start lg:grid lg:grid-cols-2 gap-2 sm:gap-4 lg:gap-8 lg:items-start">
            {/* Left Column: Comic Bubble Questions */}
            <div className="flex flex-col gap-2 sm:gap-2.5 lg:gap-3.5 w-[45%] max-w-[170px] sm:w-[56%] sm:max-w-[330px] lg:max-w-none lg:w-full z-10 relative items-start">
              {[
                {
                  q: "Apa itu IRMAVerse?",
                  a: "IRMAVerse adalah platform digital untuk mendukung seluruh kegiatan, informasi, dan komunikasi anggota IRMA secara terorganisir dan modern.",
                  rotation: "-rotate-1 sm:-rotate-2 hover:rotate-0",
                  align: "self-start ml-0 mr-auto max-w-full lg:max-w-[480px]",
                  tail: "left-3 sm:left-4 -bottom-1",
                },
                {
                  q: "Bagaimana cara mengakses fitur di IRMAVerse?",
                  a: "Klik tombol 'Login', lalu masuk dengan akun yang sudah didaftarkan. Setelah itu kamu bisa memakai fitur Presensi, Event, hingga Jadwal Kajian dengan mudah.",
                  rotation: "rotate-1 sm:rotate-2 hover:rotate-0",
                  align: "self-start ml-0.5 sm:ml-2 lg:self-end lg:ml-auto lg:mr-0 lg:translate-x-4 max-w-full lg:max-w-[470px]",
                  tail: "right-3 lg:right-6 -bottom-1",
                },
                {
                  q: "Apakah alumni bisa gabung ke IRMAVerse?",
                  a: "Saat ini IRMAVerse difokuskan untuk anggota aktif. Namun, alumni tetap bisa melihat galeri dan artikel seputar IRMA di bagian yang bersifat publik.",
                  rotation: "-rotate-0.5 sm:-rotate-1 hover:rotate-0",
                  align: "self-start ml-0 sm:ml-1 lg:-translate-x-2 max-w-full lg:max-w-[490px]",
                  tail: "left-4 sm:left-6 -bottom-1",
                },
                {
                  q: "Bagaimana jika ada kendala penggunaan?",
                  a: "Hubungi kami lewat email atau telepon di bagian Kontak di bawah ya. Tim kami siap membantu secepatnya.",
                  rotation: "rotate-1 sm:rotate-1.5 hover:rotate-0",
                  align: "self-start ml-0.5 sm:ml-2 lg:self-end lg:ml-auto lg:mr-0 lg:translate-x-2 max-w-full lg:max-w-[460px]",
                  tail: "right-3 lg:right-5 -bottom-1",
                }
              ].map((faq, i) => (
                // The wrapper pops in like a comic speech bubble; the bubble keeps its own hover transition
                <div key={i} data-reveal="pop" className={`w-full ${faq.align}`}>
                <div
                  className={`group relative bg-white rounded-md sm:rounded-xl lg:rounded-2xl p-1 sm:p-2.5 lg:p-3.5 border-[1.5px] sm:border-2 lg:border-[2.5px] border-emerald-500 shadow-[1.5px_1.5px_0px_0px_#065f46] sm:shadow-[2px_2px_0px_0px_#065f46] hover:shadow-[3px_3px_0px_0px_#064e3b] hover:-translate-y-0.5 transition-all duration-300 w-full ${faq.rotation}`}
                >
                  {/* Comic Speech Bubble Pointer Tail */}
                  <div className={`absolute ${faq.tail} w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 bg-white border-b-[1.5px] border-r-[1.5px] sm:border-b-2 sm:border-r-2 border-emerald-500 rotate-45 z-10`} />

                  {/* Question Text in Comic Bubble */}
                  <h3 className="text-[8.5px] sm:text-[12.5px] lg:text-[15px] font-black text-slate-800 leading-tight sm:leading-snug group-hover:text-emerald-700 transition-colors flex items-start gap-1 sm:gap-1.5">
                    <span className="text-emerald-600 font-black shrink-0">Q:</span>
                    <span>{faq.q}</span>
                  </h3>

                  {/* Answer Bubble Box */}
                  <div className="mt-0.5 sm:mt-1 bg-emerald-50/90 rounded-sm sm:rounded-lg lg:rounded-xl p-1 sm:p-2 lg:p-2.5 border border-emerald-200/90 text-slate-700 shadow-inner">
                    <div className="flex items-start gap-1 sm:gap-1.5">
                      <span className="shrink-0 mt-px inline-flex items-center justify-center w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4 rounded-full bg-emerald-600 text-white font-black text-[6px] sm:text-[8px] lg:text-[9px] shadow-xs">
                        A
                      </span>
                      <p className="text-[7.5px] sm:text-[11px] lg:text-[13px] font-bold leading-snug lg:leading-relaxed text-slate-700">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              ))}
            </div>

            {/* Right Column: Model 2 Showcase (On mobile: shifted further right; On desktop: in column 2) */}
            <div data-reveal="right" className="absolute right-[-4.5rem] xs:right-[-4.5rem] sm:right-[-3.5rem] bottom-0 lg:relative lg:right-auto lg:bottom-auto flex justify-end items-end pointer-events-none lg:pointer-events-auto z-0 lg:z-10 lg:translate-x-8 xl:translate-x-14 2xl:translate-x-20">
              {/* Radial ambient glow behind model */}
              <div className="absolute bottom-6 right-0 lg:right-6 w-52 sm:w-80 lg:w-96 h-52 sm:h-80 lg:h-96 bg-[radial-gradient(closest-side,rgba(52,211,153,0.2),transparent)] scale-150 rounded-full pointer-events-none" />
              <div className="absolute bottom-16 right-0 w-40 sm:w-64 lg:w-72 h-40 sm:h-64 lg:h-72 bg-[radial-gradient(closest-side,rgba(253,224,71,0.15),transparent)] scale-150 rounded-full pointer-events-none" />

              {/* Model 2 Cropped Image */}
              <div className="relative flex justify-center lg:justify-end items-end w-full">
                <div className="relative pr-5 pb-5 -mr-5 -mb-5" style={{ WebkitMaskImage: "linear-gradient(to bottom, black 72%, rgba(0,0,0,0.55) 84%, rgba(0,0,0,0.2) 91%, transparent 96%)", maskImage: "linear-gradient(to bottom, black 72%, rgba(0,0,0,0.55) 84%, rgba(0,0,0,0.2) 91%, transparent 96%)", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }}>
                <img
                  src="/model_2.webp"
                  srcSet={MODEL_2_SRCSET}
                  sizes={MODEL_2_SIZES}
                  width={1436}
                  height={1282}
                  loading="lazy"
                  decoding="async"
                  alt="Anggota IRMA Al-Hikmah siap menjawab pertanyaan"
                  className="relative h-[270px] xs:h-[255px] sm:h-[330px] lg:h-[480px] xl:h-[540px] 2xl:h-[600px] w-auto max-w-none lg:max-w-full object-contain object-bottom pointer-events-none select-none"
                  style={{
                    filter: "drop-shadow(4px 4px 0px #ffffff) drop-shadow(12px 12px 0px rgba(0,0,0,0.2))"
                  }}
                />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-emerald-600/40 via-teal-600/40 to-cyan-600/40" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[radial-gradient(closest-side,rgba(255,255,255,0.05),transparent)] scale-150 rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-0 w-125 h-125 bg-[radial-gradient(closest-side,rgba(16,185,129,0.1),transparent)] scale-150 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(white 2px, transparent 2px), linear-gradient(90deg, white 2px, transparent 2px)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="relative max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 text-center">


          <h2 data-reveal className="text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-3 sm:mb-8 leading-tight drop-shadow-lg">
            Siap Memulai Perjalanan <br className="hidden sm:block" />
            <span className="relative inline-block mt-1 sm:mt-2 transform -rotate-1">
              <span className="relative z-10">Pembelajaran Islami?</span>
              <div className="absolute bottom-0.5 sm:bottom-1 left-0 w-full h-2.5 sm:h-4 bg-emerald-500/50 rounded-full z-0" />
            </span>
          </h2>

          <p data-reveal className="text-sm sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed font-bold drop-shadow-md text-balance">
            Daftar sekarang dan nikmati semua fitur untuk pengalaman belajar yang lebih terorganisir, modern, dan menyenangkan.
          </p>

          <div data-reveal="pop" className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2 sm:px-4">
            <Link
              href="/auth?mode=signup"
              className="w-full sm:w-auto px-6 sm:px-12 py-4 sm:py-6 text-sm sm:text-lg group font-extrabold bg-white text-emerald-800 rounded-2xl border-b-6 sm:border-b-8 border-emerald-900 active:border-b-0 active:translate-y-2 transition-all duration-150 flex items-center justify-center gap-2 sm:gap-3 hover:brightness-105 shadow-2xl"
            >
              <span>Daftar Sekarang!</span>
              <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 stroke-[3px] group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>

          {/* Member counts are only shown once the API returns real numbers, never as "0" */}
          <div data-reveal className="mt-8 sm:mt-16 flex flex-wrap justify-center items-center gap-3 sm:gap-8 text-white/90 font-bold">
            <div className="flex items-center gap-1.5 sm:gap-2 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border-2 border-white/10">
              <Shield className="h-4 w-4 sm:h-6 sm:w-6 stroke-[2.5px]" />
              <span className="text-xs sm:text-base">100% Data Aman</span>
            </div>
            {stats.totalMembers > 0 && (
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border-2 border-white/10">
                <Users className="h-4 w-4 sm:h-6 sm:w-6 stroke-[2.5px]" />
                <span className="text-xs sm:text-base">{stats.totalMembers} Anggota Aktif</span>
              </div>
            )}
            {stats.totalInstructors > 0 && (
              <div className="flex items-center gap-1.5 sm:gap-2 bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border-2 border-white/10">
                <Contact className="h-4 w-4 sm:h-6 sm:w-6 stroke-[2.5px]" />
                <span className="text-xs sm:text-base">{stats.totalInstructors} Instruktur</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-[calc(100%+1.3px)] h-[50px] sm:h-[80px] block relative z-10">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
          </svg>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28 lg:pb-16 pt-4 sm:pt-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10 md:gap-16 mb-12">
            <div data-reveal className="flex-1 flex flex-col gap-4 min-w-[280px]">
              <div className="flex items-center mb-4 hover:scale-105 transition-transform duration-300 w-fit">
                <img src="/logo-192w.webp" alt="IRMA Verse" width={192} height={192} loading="lazy" decoding="async" className="w-12 h-12 sm:w-16 sm:h-16 object-contain drop-shadow-sm" />
              </div>
              <p className="text-slate-600 leading-relaxed text-sm max-w-sm font-medium">
                Menghubungkan anggota IRMA dengan teknologi modern untuk pengalaman pembelajaran Islami yang lebih baik dan interaktif.
              </p>
              <div className="flex gap-4 mt-2">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" className="text-slate-400 hover:text-emerald-500 hover:-translate-y-1 transition-all duration-300"><Facebook className="h-5 w-5 stroke-[2px]" /></a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="text-slate-400 hover:text-emerald-500 hover:-translate-y-1 transition-all duration-300"><Instagram className="h-5 w-5 stroke-[2px]" /></a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube" className="text-slate-400 hover:text-emerald-500 hover:-translate-y-1 transition-all duration-300"><Youtube className="h-5 w-5 stroke-[2px]" /></a>
              </div>
            </div>
            
            <div data-reveal className="flex-1 min-w-[200px]">
              <h3 className="font-bold text-slate-800 text-lg mb-4 sm:mb-6">Tautan Cepat</h3>
              <ul className="space-y-3">
                {[
                  { name: 'Halaman Utama', id: 'beranda', icon: HomeIcon },
                  { name: 'Galeri Kegiatan', id: 'galeri', icon: Camera },
                  { name: 'Pertanyaan Umum (FAQ)', id: 'faq', icon: HelpCircle },
                ].map((link, i) => {
                  const Icon = link.icon;
                  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                    e.preventDefault();
                    if (link.id === 'beranda') {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    } else {
                      const element = document.getElementById(link.id);
                      if (element) {
                        element.scrollIntoView({ behavior: "smooth" });
                      }
                    }
                  };
                  return (
                    <li key={i}>
                      <Link 
                        href={`#${link.id}`} 
                        onClick={handleClick}
                        className="text-slate-600 hover:text-emerald-600 font-medium transition-all duration-300 text-sm flex items-center gap-3 group hover:translate-x-1"
                      >
                        <Icon className="h-4 w-4 text-emerald-500 group-hover:scale-110 transition-transform" strokeWidth={2} />
                        <span>{link.name}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            
            <div data-reveal className="flex-1 min-w-[200px]">
              <h3 className="font-bold text-slate-800 text-lg mb-4 sm:mb-6">Kontak</h3>
              <div className="space-y-3 text-sm text-slate-600 font-medium">
                <p className="leading-relaxed">Masjid Al-Hikmah, Jl. Soekarno-Hatta KM. 10, Jatisari, Kecamatan Buahbatu, Kota Bandung, Jawa Barat 40286</p>
                <p className="flex flex-wrap items-center gap-x-2">
                  <span className="text-emerald-500 font-semibold">Email:</span>
                  <a href="mailto:irma-alhikmah@gmail.com" className="hover:text-emerald-600 hover:underline underline-offset-2">irma-alhikmah@gmail.com</a>
                </p>
                <p className="flex flex-wrap items-center gap-x-2">
                  <span className="text-emerald-500 font-semibold">Telepon:</span>
                  <a href="tel:+6289652635410" className="hover:text-emerald-600 hover:underline underline-offset-2">+62 896-5263-5410</a>
                  <span>(Kang Hafidz)</span>
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-200 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-center sm:text-left text-slate-500 text-sm font-medium">
              &copy; {new Date().getFullYear()} <span className="text-emerald-600 font-bold">IRMA Al-Hikmah</span>. Hak cipta dilindungi.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}