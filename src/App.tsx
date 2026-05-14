import { useState, useEffect, useRef, type FormEvent } from "react";
import {
  Menu,
  X,
  Phone,
  MapPin,
  ChevronRight,
  Heart,
  Shield,
  BookOpen,
  Users,
  Sparkles,
  GraduationCap,
  Palette,
  Music,
  TreePine,
  Brain,
  HandMetal,
  MessageCircle,
  Star,
  CheckCircle2,
  Clock,
  Send,
  ArrowUp,
  Smile,
  Baby,
  Blocks,
  Apple,
  Mail,
} from "lucide-react";

/* ─── Hook: Intersection Observer for scroll reveal ─── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─── Section wrapper with reveal ─── */
function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className={`reveal ${className}`}>
      {children}
    </section>
  );
}

/* ─── Constants ─── */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Gallery", href: "#gallery" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

const PROGRAMS = [
  {
    title: "Playgroup",
    age: "1.5 – 2.5 years",
    icon: Baby,
    color: "bg-peach-100 text-peach-500",
    border: "border-peach-200",
    description:
      "A gentle introduction to the world of learning through play, rhymes, sensory activities, and social interaction in a safe and loving environment.",
  },
  {
    title: "Nursery",
    age: "2.5 – 3.5 years",
    icon: Blocks,
    color: "bg-sky-100 text-sky-500",
    border: "border-sky-200",
    description:
      "Building foundational skills through structured play, early literacy, numeracy concepts, creative art, music, and group activities that spark curiosity.",
  },
  {
    title: "Lower Kindergarten (LKG)",
    age: "3.5 – 4.5 years",
    icon: BookOpen,
    color: "bg-mint-100 text-mint-500",
    border: "border-mint-200",
    description:
      "A carefully designed program that strengthens reading readiness, writing skills, number concepts, environmental awareness, and social confidence.",
  },
  {
    title: "Upper Kindergarten (UKG)",
    age: "4.5 – 6 years",
    icon: GraduationCap,
    color: "bg-lavender-100 text-lavender-500",
    border: "border-lavender-200",
    description:
      "Preparing children for formal schooling with advanced literacy, math, science exploration, creative thinking, and strong communication skills.",
  },
  {
    title: "Early Learning Activities",
    age: "All ages",
    icon: Sparkles,
    color: "bg-warm-100 text-warm-500",
    border: "border-warm-200",
    description:
      "Additional enrichment programs including storytelling, dance, yoga, nature exploration, and hands-on experiments that nurture holistic development.",
  },
];

const WHY_US = [
  {
    icon: Shield,
    title: "Safe & Caring Environment",
    desc: "A secure, nurturing space where every child feels protected, valued, and loved throughout their learning journey.",
    color: "bg-mint-100 text-mint-500",
  },
  {
    icon: Heart,
    title: "Child-Friendly Learning Methods",
    desc: "Age-appropriate teaching techniques designed to make learning natural, enjoyable, and effective for young minds.",
    color: "bg-coral-100 text-coral-500",
  },
  {
    icon: Brain,
    title: "Focus on Overall Development",
    desc: "We nurture cognitive, emotional, social, physical, and creative growth — not just academics.",
    color: "bg-sky-100 text-sky-500",
  },
  {
    icon: Users,
    title: "Experienced & Loving Educators",
    desc: "Our teachers are trained, passionate, and genuinely care about every child's happiness and progress.",
    color: "bg-peach-100 text-peach-500",
  },
  {
    icon: Sparkles,
    title: "Activity-Based Learning",
    desc: "Learning through hands-on activities, play, exploration, and real-world experiences that make concepts stick.",
    color: "bg-lavender-100 text-lavender-500",
  },
  {
    icon: MessageCircle,
    title: "Strong Parent-School Communication",
    desc: "Regular updates, open communication channels, and parent involvement to keep families connected and informed.",
    color: "bg-warm-100 text-warm-500",
  },
];

const LEARNING = [
  { icon: Blocks, label: "Play-Based Learning", color: "bg-peach-100 text-peach-500" },
  { icon: HandMetal, label: "Activity-Based Learning", color: "bg-sky-100 text-sky-500" },
  { icon: MessageCircle, label: "Language Development", color: "bg-mint-100 text-mint-500" },
  { icon: Heart, label: "Social & Emotional Growth", color: "bg-coral-100 text-coral-500" },
  { icon: Palette, label: "Creative Arts & Crafts", color: "bg-lavender-100 text-lavender-500" },
  { icon: BookOpen, label: "Basic Literacy & Numeracy", color: "bg-warm-100 text-warm-500" },
  { icon: TreePine, label: "Motor Skills & Physical Activities", color: "bg-mint-100 text-mint-500" },
  { icon: Music, label: "Music & Rhymes", color: "bg-peach-100 text-peach-500" },
];

const FACILITIES = [
  { icon: Shield, label: "Safe Classroom Environment" },
  { icon: Smile, label: "Child-Friendly Spaces" },
  { icon: Blocks, label: "Learning Materials & Activities" },
  { icon: Heart, label: "Caring & Trained Staff" },
  { icon: Sparkles, label: "Clean & Organized Setup" },
  { icon: MessageCircle, label: "Parent Communication Support" },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    child: "Parent of Aarav (Nursery)",
    text: "Kid Veda has been a wonderful experience for our family. My son loves going to school every day! The teachers are patient, caring, and truly understand how to make learning fun. We have seen remarkable growth in his confidence and communication skills.",
    rating: 5,
  },
  {
    name: "Rahul Das",
    child: "Parent of Ananya (LKG)",
    text: "As a parent, I was looking for a school that focuses on overall development rather than just academics. Kid Veda exceeded our expectations. The activity-based approach and warm environment have helped our daughter blossom into a confident little learner.",
    rating: 5,
  },
  {
    name: "Manisha Barman",
    child: "Parent of Dev (UKG)",
    text: "The best preschool in Goalpara! The teachers keep us informed about our child's progress regularly. My son has developed excellent social skills, creativity, and a genuine love for learning. I highly recommend Kid Veda to every parent.",
    rating: 5,
  },
];

const GALLERY_IMAGES = [
  { src: "/images/gallery-1.jpg", alt: "Children enjoying arts and crafts activities at Kid Veda Goalpara" },
  { src: "/images/gallery-2.jpg", alt: "Preschoolers learning with colorful building blocks at Kid Veda" },
  { src: "/images/gallery-3.jpg", alt: "Happy children playing outdoors at Kid Veda Goalpara Centre" },
  { src: "/images/gallery-4.jpg", alt: "Bright and organized preschool classroom at Kid Veda Goalpara" },
  { src: "/images/hero-classroom.jpg", alt: "Joyful learning environment at Kid Veda Goalpara" },
  { src: "/images/about-kids.jpg", alt: "Story time session at Kid Veda preschool Goalpara" },
];

/* ─── App ─── */
export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="min-h-screen bg-white relative overflow-x-hidden">
      {/* ─── Decorative blobs ─── */}
      <div className="decoration-blob w-96 h-96 bg-warm-300 top-0 -left-48 fixed" />
      <div className="decoration-blob w-80 h-80 bg-sky-300 top-1/3 -right-40 fixed" />
      <div className="decoration-blob w-72 h-72 bg-mint-300 bottom-1/4 -left-36 fixed" />
      <div className="decoration-blob w-64 h-64 bg-lavender-300 bottom-0 right-0 fixed" />

      {/* ─── HEADER ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-warm-200/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2 sm:gap-3 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-warm-400 to-peach-400 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Apple className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-lg sm:text-xl font-extrabold font-[var(--font-heading)] text-slate-800">
                  Kid Veda
                </span>
                <span className="block text-[10px] sm:text-xs font-semibold text-warm-500 tracking-wide">
                  Goalpara Centre
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:text-warm-500 hover:bg-warm-50 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="tel:09366345179"
                className="ml-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-warm-400 to-peach-400 text-white font-bold text-sm shadow-md hover:shadow-lg hover:scale-105 transition-all"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </nav>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-warm-50 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6 text-slate-700" />
              ) : (
                <Menu className="w-6 h-6 text-slate-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden fixed inset-0 top-16 bg-white/98 backdrop-blur-md transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <nav className="flex flex-col items-center pt-12 gap-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={closeMobile}
                className="w-72 text-center px-6 py-4 rounded-xl text-lg font-semibold text-slate-700 hover:bg-warm-50 hover:text-warm-500 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:09366345179"
              onClick={closeMobile}
              className="mt-4 inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-warm-400 to-peach-400 text-white font-bold shadow-md"
            >
              <Phone className="w-5 h-5" />
              09366345179
            </a>
          </nav>
        </div>
      </header>

      {/* ─── HERO ─── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center pt-20 overflow-hidden"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-classroom.jpg"
            alt="Children learning joyfully at Kid Veda Goalpara preschool"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-white/30" />
        </div>

        {/* Decorative shapes */}
        <div className="absolute top-24 right-8 w-20 h-20 rounded-full bg-peach-300/30 animate-float hidden sm:block" />
        <div className="absolute bottom-32 left-12 w-16 h-16 rounded-full bg-sky-300/30 animate-float delay-300 hidden sm:block" />
        <div className="absolute top-1/3 right-1/4 w-12 h-12 rounded-full bg-mint-300/30 animate-float delay-500 hidden sm:block" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-100 text-warm-500 text-sm font-semibold mb-6 animate-fade-in-up">
              <Sparkles className="w-4 h-4" />
              Trusted Preschool in Goalpara, Assam
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-[var(--font-heading)] text-slate-800 leading-tight mb-6 animate-fade-in-up delay-100">
              Where Young Minds{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-400 to-peach-400">
                Begin to Grow
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 animate-fade-in-up delay-200">
              A nurturing preschool and early childhood development center in
              Goalpara, Assam, focused on joyful learning, creativity,
              confidence, and care.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <a
                href="#admissions"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-warm-400 to-peach-400 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Enroll Now
                <ChevronRight className="w-5 h-5" />
              </a>
              <a
                href="tel:09366345179"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-slate-700 font-bold text-lg shadow-lg border-2 border-warm-200 hover:border-warm-400 hover:shadow-xl transition-all"
              >
                <Phone className="w-5 h-5 text-warm-500" />
                Call Us
              </a>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 sm:gap-10 mt-12 animate-fade-in-up delay-400">
              {[
                { num: "5+", label: "Years of Trust" },
                { num: "500+", label: "Happy Parents" },
                { num: "100%", label: "Safe & Caring" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold font-[var(--font-heading)] text-warm-500">
                    {s.num}
                  </div>
                  <div className="text-sm text-slate-500 font-medium">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─── */}
      <Section id="about" className="py-20 sm:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-warm-200/40">
                <img
                  src="/images/about-kids.jpg"
                  alt="Children engaged in story time at Kid Veda Goalpara Centre"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
              {/* Decorative card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 hidden sm:block animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-mint-400 to-mint-500 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 font-[var(--font-heading)]">
                      Loved by Parents
                    </div>
                    <div className="text-sm text-slate-500">
                      Trusted since Day 1
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-warm-200/50 -z-10" />
            </div>

            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 text-sky-500 text-sm font-semibold mb-4">
                <GraduationCap className="w-4 h-4" />
                About Our Centre
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-6 leading-tight">
                A Place Where Every Child{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-mint-400">
                  Feels at Home
                </span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Welcome to <strong>Kid Veda, Goalpara Centre</strong> — a
                trusted preschool and early childhood development center located
                in the heart of Goalpara, Assam. We provide a safe, caring, and
                stimulating environment where children aged 1.5 to 6 years
                discover the joy of learning.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                We believe the early years are the most important in a child's
                life. That's why our programs are thoughtfully designed to
                nurture foundational development — building curiosity, social
                skills, language, motor abilities, and emotional intelligence
                through play-based and activity-based learning.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our dedicated educators create a warm atmosphere where every
                child is encouraged to explore, imagine, create, and grow at
                their own pace. At Kid Veda, we don't just prepare children for
                school — we prepare them for life.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, label: "Safe & Secure" },
                  { icon: Heart, label: "Loving Care" },
                  { icon: BookOpen, label: "Quality Education" },
                  { icon: Users, label: "Expert Teachers" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 p-3 rounded-xl bg-warm-50"
                  >
                    <item.icon className="w-5 h-5 text-warm-500 shrink-0" />
                    <span className="text-sm font-semibold text-slate-700">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ─── WHY CHOOSE US ─── */}
      <Section className="py-20 sm:py-28 bg-gradient-to-b from-warm-50 to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-peach-50 text-peach-500 text-sm font-semibold mb-4">
              <Star className="w-4 h-4" />
              Why Parents Choose Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-4">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-peach-400 to-coral-400">
                Kid Veda
              </span>
              ?
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              We are committed to providing the best early childhood education
              experience in Goalpara, Assam.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {WHY_US.map((item, i) => (
              <div
                key={item.title}
                className="group bg-white rounded-2xl p-7 shadow-md shadow-warm-200/20 border border-warm-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div
                  className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold font-[var(--font-heading)] text-slate-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── PROGRAMS ─── */}
      <Section id="programs" className="py-20 sm:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-50 text-mint-500 text-sm font-semibold mb-4">
              <GraduationCap className="w-4 h-4" />
              Our Programs
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-4">
              Programs Designed for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-400 to-sky-400">
                Every Stage
              </span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              From playgroup to kindergarten, our carefully crafted programs
              support your child's growth at every age and stage.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {PROGRAMS.map((p) => (
              <div
                key={p.title}
                className={`group bg-white rounded-2xl p-7 border-2 ${p.border} hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
              >
                <div
                  className={`w-14 h-14 rounded-xl ${p.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <p.icon className="w-7 h-7" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-lg font-bold font-[var(--font-heading)] text-slate-800">
                    {p.title}
                  </h3>
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-warm-50 text-warm-500 text-xs font-semibold mb-4">
                  Ages: {p.age}
                </span>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── LEARNING APPROACH ─── */}
      <Section className="py-20 sm:py-28 bg-gradient-to-b from-sky-50 to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lavender-50 text-lavender-500 text-sm font-semibold mb-4">
              <Brain className="w-4 h-4" />
              Our Learning Approach
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-4">
              How We Make{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender-400 to-sky-400">
                Learning Fun
              </span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Our holistic approach combines play, creativity, and structured
              activities to help every child thrive.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {LEARNING.map((l) => (
              <div
                key={l.label}
                className="group bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent hover:border-warm-100"
              >
                <div
                  className={`w-16 h-16 rounded-2xl ${l.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                >
                  <l.icon className="w-8 h-8" />
                </div>
                <h3 className="text-sm sm:text-base font-bold font-[var(--font-heading)] text-slate-700">
                  {l.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── FACILITIES ─── */}
      <Section className="py-20 sm:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-50 text-mint-500 text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4" />
                Our Facilities
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-6 leading-tight">
                Everything Your Child{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-400 to-sky-400">
                  Needs to Thrive
                </span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Our centre is designed to provide a comfortable, safe, and
                inspiring learning environment. From well-equipped classrooms to
                caring staff, every detail is crafted with your child's
                well-being in mind.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {FACILITIES.map((f) => (
                  <div
                    key={f.label}
                    className="flex items-center gap-3 p-4 rounded-xl bg-mint-50 border border-mint-100"
                  >
                    <div className="w-10 h-10 rounded-lg bg-mint-100 flex items-center justify-center shrink-0">
                      <f.icon className="w-5 h-5 text-mint-500" />
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual card */}
            <div className="relative">
              <div className="bg-gradient-to-br from-warm-100 to-peach-100 rounded-3xl p-8 sm:p-12 text-center">
                <div className="w-24 h-24 rounded-full bg-white/80 flex items-center justify-center mx-auto mb-6 animate-bounce-soft">
                  <Apple className="w-12 h-12 text-peach-400" />
                </div>
                <h3 className="text-2xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-4">
                  A Home Away from Home
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  We've created a space where children feel safe, happy, and
                  excited to learn every single day. Our facilities are
                  regularly maintained and updated to ensure the highest
                  standards of safety and hygiene.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {["Safe", "Clean", "Colorful", "Organized", "Welcoming"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 rounded-full bg-white text-sm font-semibold text-warm-500 shadow-sm"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-sky-200/40 -z-10" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-mint-200/40 -z-10" />
            </div>
          </div>
        </div>
      </Section>

      {/* ─── GALLERY ─── */}
      <Section id="gallery" className="py-20 sm:py-28 bg-gradient-to-b from-lavender-50 to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-warm-50 text-warm-500 text-sm font-semibold mb-4">
              <Palette className="w-4 h-4" />
              Our Gallery
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-4">
              Glimpses of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-400 to-lavender-400">
                Joyful Learning
              </span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Peek into the colorful, joyful, and enriching world of Kid Veda,
              Goalpara Centre.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                onClick={() => setLightbox(i)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3] shadow-md hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-sm font-semibold">
                    {img.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox */}
        {lightbox !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/80 hover:text-white"
              onClick={() => setLightbox(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={GALLERY_IMAGES[lightbox].src}
              alt={GALLERY_IMAGES[lightbox].alt}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            />
          </div>
        )}
      </Section>

      {/* ─── TESTIMONIALS ─── */}
      <Section className="py-20 sm:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-50 text-coral-500 text-sm font-semibold mb-4">
              <MessageCircle className="w-4 h-4" />
              Parent Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-4">
              What{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral-400 to-peach-400">
                Parents Say
              </span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Hear from families who have trusted Kid Veda with their child's
              early education journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="bg-gradient-to-b from-warm-50 to-white rounded-2xl p-7 border border-warm-100 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="w-5 h-5 text-warm-400 fill-warm-400"
                    />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-warm-100">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-warm-300 to-peach-300 flex items-center justify-center text-white font-bold text-lg font-[var(--font-heading)]">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-slate-800 font-[var(--font-heading)]">
                      {t.name}
                    </div>
                    <div className="text-sm text-slate-500">{t.child}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ─── ADMISSIONS ─── */}
      <Section
        id="admissions"
        className="py-20 sm:py-28 bg-gradient-to-br from-warm-100 via-peach-50 to-sky-50 relative overflow-hidden"
      >
        {/* Decorative */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-warm-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-sky-300/20 blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-warm-500 text-sm font-semibold mb-4 shadow-sm">
            <GraduationCap className="w-4 h-4" />
            Admissions Open
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-6 leading-tight">
            Begin Your Child's{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-400 to-coral-400">
              Learning Journey
            </span>{" "}
            Today
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            Admissions are now open for the new academic session! Our admission
            process is simple and parent-friendly. Get in touch with us to
            schedule a visit, learn more about our programs, or secure your
            child's spot.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
            {[
              {
                icon: Phone,
                step: "Step 1",
                title: "Contact Us",
                desc: "Call us or fill the inquiry form",
              },
              {
                icon: MapPin,
                step: "Step 2",
                title: "Visit Our Centre",
                desc: "See our facilities and meet our teachers",
              },
              {
                icon: CheckCircle2,
                step: "Step 3",
                title: "Enroll Your Child",
                desc: "Complete simple enrollment process",
              },
            ].map((s) => (
              <div
                key={s.step}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-warm-400 to-peach-400 flex items-center justify-center mx-auto mb-4">
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-sm font-semibold text-warm-500 mb-1">
                  {s.step}
                </div>
                <h3 className="font-bold font-[var(--font-heading)] text-slate-800 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-warm-400 to-peach-400 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <Send className="w-5 h-5" />
              Inquire Now
            </a>
            <a
              href="tel:09366345179"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-slate-700 font-bold text-lg shadow-lg border-2 border-warm-200 hover:border-warm-400 hover:shadow-xl transition-all"
            >
              <Phone className="w-5 h-5 text-warm-500" />
              09366345179
            </a>
          </div>
        </div>
      </Section>

      {/* ─── CONTACT ─── */}
      <Section id="contact" className="py-20 sm:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-50 text-sky-500 text-sm font-semibold mb-4">
              <Mail className="w-4 h-4" />
              Get in Touch
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-[var(--font-heading)] text-slate-800 mb-4">
              Contact{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-mint-400">
                Us
              </span>
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              We'd love to hear from you. Reach out for admissions, inquiries,
              or to schedule a visit.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div>
              <div className="space-y-6 mb-10">
                {/* Address */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-warm-50 border border-warm-100">
                  <div className="w-12 h-12 rounded-xl bg-warm-100 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-warm-500" />
                  </div>
                  <div>
                    <h3 className="font-bold font-[var(--font-heading)] text-slate-800 mb-1">
                      Our Address
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Durgamandir, Geetanagar, Goalpara, Assam 783101
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href="tel:09366345179"
                  className="flex items-start gap-4 p-5 rounded-2xl bg-mint-50 border border-mint-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-mint-100 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-mint-500" />
                  </div>
                  <div>
                    <h3 className="font-bold font-[var(--font-heading)] text-slate-800 mb-1">
                      Phone Number
                    </h3>
                    <p className="text-slate-600 text-sm">09366345179</p>
                    <span className="text-xs text-mint-500 font-semibold">
                      Tap to call on mobile
                    </span>
                  </div>
                </a>

                {/* Hours */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-sky-50 border border-sky-100">
                  <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-sky-500" />
                  </div>
                  <div>
                    <h3 className="font-bold font-[var(--font-heading)] text-slate-800 mb-1">
                      Working Hours
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Monday – Saturday: 8:00 AM – 2:00 PM
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Maps */}
              <a
                href="https://maps.app.goo.gl/ZCKiww1nEciv2kmPA"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border-2 border-warm-100 hover:border-warm-300"
              >
                <div className="bg-gradient-to-br from-mint-100 to-sky-100 p-8 text-center">
                  <MapPin className="w-12 h-12 text-coral-400 mx-auto mb-4" />
                  <h3 className="font-bold font-[var(--font-heading)] text-slate-800 mb-2 text-lg">
                    Find Us on Google Maps
                  </h3>
                  <p className="text-slate-500 text-sm mb-4">
                    Click to get directions to Kid Veda, Goalpara Centre
                  </p>
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-700 font-semibold shadow-sm">
                    <MapPin className="w-4 h-4 text-coral-400" />
                    Open in Google Maps
                  </span>
                </div>
              </a>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gradient-to-b from-warm-50 to-white rounded-3xl p-6 sm:p-8 shadow-lg border border-warm-100">
                <h3 className="text-xl font-bold font-[var(--font-heading)] text-slate-800 mb-2">
                  Send Us a Message
                </h3>
                <p className="text-slate-500 text-sm mb-6">
                  Fill in the details below and we'll get back to you promptly.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-slate-800 text-white pt-16 pb-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-warm-400 via-peach-400 to-coral-400" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-warm-400 to-peach-400 flex items-center justify-center">
                  <Apple className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-extrabold text-lg font-[var(--font-heading)]">
                    Kid Veda
                  </div>
                  <div className="text-xs text-warm-300 font-semibold">
                    Goalpara Centre
                  </div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                A trusted preschool and early childhood development center in
                Goalpara, Assam, nurturing young minds since Day 1.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold font-[var(--font-heading)] text-warm-300 mb-4">
                Quick Links
              </h4>
              <nav className="flex flex-col gap-2">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="text-slate-400 hover:text-warm-300 transition-colors text-sm"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Programs */}
            <div>
              <h4 className="font-bold font-[var(--font-heading)] text-warm-300 mb-4">
                Our Programs
              </h4>
              <nav className="flex flex-col gap-2">
                {["Playgroup", "Nursery", "LKG", "UKG", "Early Learning Activities"].map((p) => (
                  <a
                    key={p}
                    href="#programs"
                    className="text-slate-400 hover:text-warm-300 transition-colors text-sm"
                  >
                    {p}
                  </a>
                ))}
              </nav>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold font-[var(--font-heading)] text-warm-300 mb-4">
                Contact Us
              </h4>
              <div className="space-y-3 text-sm text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-warm-400" />
                  <span>
                    Durgamandir, Geetanagar, Goalpara, Assam 783101
                  </span>
                </div>
                <a
                  href="tel:09366345179"
                  className="flex items-center gap-2 hover:text-warm-300 transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-warm-400" />
                  <span>09366345179</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <p>
              © {new Date().getFullYear()} Kid Veda, Goalpara Centre. All rights
              reserved.
            </p>
            <p className="text-xs text-slate-600">
              Best Preschool in Goalpara | Early Childhood Education | Nursery & Kindergarten
            </p>
          </div>
        </div>
      </footer>

      {/* ─── Mobile CTA bar ─── */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-white border-t border-warm-100 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-3 z-40 flex gap-3">
        <a
          href="tel:09366345179"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-mint-500 text-white font-bold shadow-md"
        >
          <Phone className="w-5 h-5" />
          Call Now
        </a>
        <a
          href="#contact"
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-warm-400 to-peach-400 text-white font-bold shadow-md"
        >
          <Send className="w-5 h-5" />
          Enquire
        </a>
      </div>

      {/* ─── Back to top ─── */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 lg:bottom-8 right-6 z-40 w-12 h-12 rounded-full bg-warm-400 text-white shadow-lg hover:bg-warm-500 hover:shadow-xl transition-all animate-fade-in-up flex items-center justify-center"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

/* ─── Contact Form Component ─── */
function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 rounded-full bg-mint-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-mint-500" />
        </div>
        <h3 className="text-xl font-bold font-[var(--font-heading)] text-slate-800 mb-2">
          Thank You!
        </h3>
        <p className="text-slate-500 mb-6">
          We've received your message. Our team will contact you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="px-6 py-2.5 rounded-xl bg-warm-100 text-warm-500 font-semibold hover:bg-warm-200 transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="parentName"
          className="block text-sm font-semibold text-slate-700 mb-1.5"
        >
          Parent's Name
        </label>
        <input
          type="text"
          id="parentName"
          required
          placeholder="Enter your full name"
          className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white focus:outline-none focus:ring-2 focus:ring-warm-300 focus:border-warm-300 transition-shadow text-sm"
        />
      </div>
      <div>
        <label
          htmlFor="childName"
          className="block text-sm font-semibold text-slate-700 mb-1.5"
        >
          Child's Name
        </label>
        <input
          type="text"
          id="childName"
          required
          placeholder="Enter your child's name"
          className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white focus:outline-none focus:ring-2 focus:ring-warm-300 focus:border-warm-300 transition-shadow text-sm"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            required
            placeholder="Your phone number"
            className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white focus:outline-none focus:ring-2 focus:ring-warm-300 focus:border-warm-300 transition-shadow text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="childAge"
            className="block text-sm font-semibold text-slate-700 mb-1.5"
          >
            Age of Child
          </label>
          <input
            type="text"
            id="childAge"
            required
            placeholder="e.g., 3 years"
            className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white focus:outline-none focus:ring-2 focus:ring-warm-300 focus:border-warm-300 transition-shadow text-sm"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-slate-700 mb-1.5"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your child or any questions you have..."
          className="w-full px-4 py-3 rounded-xl border border-warm-200 bg-white focus:outline-none focus:ring-2 focus:ring-warm-300 focus:border-warm-300 transition-shadow text-sm resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-warm-400 to-peach-400 text-white font-bold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
