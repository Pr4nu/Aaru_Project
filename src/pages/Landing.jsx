import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import TopNav from '../components/layout/TopNav';
import FloatingElement from '../components/animations/FloatingElement';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { features } from '../data/mockData';

/* ─── Animated counter ─── */
function AnimatedNumber({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView || !ref.current) return;
    const end = parseInt(value.replace(/\D/g, ''), 10);
    let start = 0;
    const duration = 2000;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      ref.current.textContent = prefix + Math.floor(eased * end).toLocaleString('en-IN') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value, suffix, prefix]);

  return <span ref={ref}>0</span>;
}

/* ─── Hero ─── */
function HeroSection() {
  const ref = useRef(null);

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Static gradient background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface-container-low to-surface dark:from-dark-surface dark:via-dark-surface-container dark:to-dark-surface" />
        {/* Decorative radial blobs */}
        <motion.div
          className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)', opacity: 0.08 }}
          animate={{ scale: [1, 1.08, 1], x: [0, 20, 0], y: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-20 -right-20 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, var(--color-secondary) 0%, transparent 70%)', opacity: 0.07 }}
          animate={{ scale: [1, 1.1, 1], x: [0, -15, 0], y: [0, 15, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, var(--color-primary) 0%, transparent 70%)', opacity: 0.04 }}
          animate={{ rotate: [0, 10, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>

      {/* Content — two column layout */}
      <div
        id="hero-content"
        className="relative z-10 w-full max-w-[1400px] mx-auto px-8 md:px-16 lg:px-20 pt-28 pb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-label-md mb-6">
              <span className="material-icons-outlined text-sm">auto_awesome</span>
              Academic Ethereal Banking
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-display font-bold text-on-surface dark:text-dark-on-surface leading-[1.1] mb-6">
              Your finances,
              <br />
              <span className="gradient-text">reimagined</span>{' '}
              for student life.
            </h1>

            <p className="text-lg md:text-xl text-on-surface-variant dark:text-dark-on-surface-variant mb-10 leading-relaxed">
              Track spending, set budgets, and gain insights — all designed for the rhythm of campus life. Minimal effort, maximum clarity.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <Link to="/dashboard">
                <button className="gradient-primary text-white px-8 py-4 rounded-full text-base font-semibold press-scale shadow-[var(--shadow-glow)] hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                  <span className="material-icons-outlined text-lg">rocket_launch</span>
                  Open Dashboard
                </button>
              </Link>
              <a href="#features">
                <button className="bg-surface-container-low dark:bg-dark-surface-container-low text-on-surface dark:text-dark-on-surface px-8 py-4 rounded-full text-base font-semibold press-scale hover:bg-surface-container-high dark:hover:bg-dark-surface-container-high transition-all duration-300 flex items-center gap-2">
                  <span className="material-icons-outlined text-lg">play_circle</span>
                  Learn More
                </button>
              </a>
            </div>

            {/* Mini stats */}
            <div className="flex items-center gap-8">
              <div>
                <p className="text-2xl font-bold text-on-surface dark:text-dark-on-surface">
                  <AnimatedNumber value="50000" suffix="+" />
                </p>
                <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">Students</p>
              </div>
              <div className="w-px h-10 bg-outline-variant/30" />
              <div>
                <p className="text-2xl font-bold text-on-surface dark:text-dark-on-surface">
                  <AnimatedNumber value="15" prefix="₹" suffix="Cr+" />
                </p>
                <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">Tracked</p>
              </div>
              <div className="w-px h-10 bg-outline-variant/30" />
              <div>
                <p className="text-2xl font-bold text-on-surface dark:text-dark-on-surface">4.9★</p>
                <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Right — Floating balance card */}
          <motion.div
            initial={{ opacity: 0, x: 40, rotateY: -5 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <FloatingElement duration={5} distance={12}>
              <div className="relative">
                {/* Main card */}
                <div className="gradient-primary rounded-3xl p-10 text-left shadow-[var(--shadow-glow)] relative overflow-hidden">
                  {/* Decorative circles */}
                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />
                  <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-white/5" />

                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="material-icons-outlined text-white text-xl">account_balance_wallet</span>
                    </div>
                    <div>
                      <p className="text-label-sm text-white/60">Monthly Balance</p>
                      <p className="text-label-md text-white/80">October 2024</p>
                    </div>
                  </div>

                  <h2 className="text-5xl text-white font-bold mb-6">₹1,96,000.00</h2>

                  <div className="flex items-center gap-2 mb-6">
                    <span className="material-icons-outlined text-green-300 text-sm">trending_up</span>
                    <span className="text-label-md text-green-300">+12% vs last month</span>
                  </div>

                  {/* Mini chart bars */}
                  <div className="flex items-end gap-1.5 h-12 mb-6">
                    {[35, 50, 40, 65, 45, 70, 55, 80, 60, 75, 50, 85].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-sm bg-white/20"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.8 + i * 0.05, duration: 0.5, ease: 'backOut' }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-3">
                    <span className="material-icons-outlined text-yellow-300 text-xl">school</span>
                    <div>
                      <p className="text-label-sm text-white/60">Tuition Payment</p>
                      <p className="text-body-sm text-white font-medium">Due in 14 days — ₹2,56,000</p>
                    </div>
                  </div>
                </div>

                {/* Side notification badge */}
                <motion.div
                  className="absolute -right-4 top-8 bg-white dark:bg-dark-surface-container rounded-2xl p-4 shadow-[var(--shadow-elevated)]"
                  initial={{ opacity: 0, scale: 0.5, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ delay: 1.2, duration: 0.6, type: 'spring' }}
                >
                  <span className="material-icons-outlined text-green-500 text-2xl">check_circle</span>
                  <p className="text-label-sm text-on-surface dark:text-dark-on-surface mt-1 whitespace-nowrap">Budget on track</p>
                </motion.div>

                {/* Bottom notification badge */}
                <motion.div
                  className="absolute -left-6 -bottom-4 bg-white dark:bg-dark-surface-container rounded-2xl px-5 py-3 shadow-[var(--shadow-elevated)] flex items-center gap-3"
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ delay: 1.5, duration: 0.6, type: 'spring' }}
                >
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                    <span className="material-icons-outlined text-secondary text-lg">savings</span>
                  </div>
                  <div>
                    <p className="text-label-sm text-on-surface dark:text-dark-on-surface font-semibold">₹27,200 saved</p>
                    <p className="text-label-sm text-on-surface-variant dark:text-dark-on-surface-variant">This semester</p>
                  </div>
                </motion.div>
              </div>
            </FloatingElement>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-on-surface-variant/30 flex items-start justify-center p-1">
          <motion.div
            className="w-1.5 h-3 rounded-full bg-primary"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Features ─── */
function FeaturesSection() {
  const sectionRef = useRef(null);

  // No GSAP animations needed; framer-motion whileInView handles reveal

  return (
    <section ref={sectionRef} id="features" className="relative py-28 px-6 surface-base">
      <div className="max-w-[1400px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-label-lg text-primary mb-3 tracking-[0.15em]">WHY CHOOSE US</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-on-surface dark:text-dark-on-surface mb-5">
              Academic Prosperity
            </h2>
            <p className="text-lg text-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed" style={{ maxWidth: '42rem', margin: '0 auto' }}>
              Precision tools designed for the unique rhythm of campus life and independent living.
            </p>
          </motion.div>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="feature-card surface-card rounded-3xl p-8 group hover:shadow-[var(--shadow-elevated)] transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shrink-0 group-hover:shadow-[var(--shadow-glow)] transition-shadow duration-500 group-hover:scale-110 transform">
                  <span className="material-icons-outlined text-white text-3xl">{feature.icon}</span>
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold text-on-surface dark:text-dark-on-surface mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-base text-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ─── */
function HowItWorksSection() {
  const steps = [
    { icon: 'person_add', title: 'Create Account', desc: 'Sign up in seconds with your student email. No credit card needed.' },
    { icon: 'add_card', title: 'Add Expenses', desc: 'Log transactions manually or connect your bank for automatic imports.' },
    { icon: 'insights', title: 'Get Insights', desc: 'Our AI analyzes your spending patterns and provides actionable advice.' },
    { icon: 'savings', title: 'Save Smarter', desc: 'Set goals, track progress, and watch your savings grow every semester.' },
  ];

  return (
    <section id="how-it-works" className="relative py-28 px-6 overflow-hidden bg-surface-container-low dark:bg-dark-surface-container-low">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-1 gradient-primary" />

      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-label-lg text-primary mb-3 tracking-[0.15em]">HOW IT WORKS</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-on-surface dark:text-dark-on-surface mb-5">
              Simple as 1-2-3-4
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center group"
            >
              <div className="w-20 h-20 rounded-3xl gradient-primary flex items-center justify-center mx-auto mb-6 group-hover:shadow-[var(--shadow-glow)] transition-all duration-500 group-hover:scale-110 relative">
                <span className="material-icons-outlined text-white text-3xl">{step.icon}</span>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-secondary text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-lg font-display font-bold text-on-surface dark:text-dark-on-surface mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Social Proof / CTA ─── */
function SocialProofSection() {
  return (
    <section id="community" className="py-28 px-6 surface-base relative overflow-hidden">
      {/* Decorative blurs */}
      <FloatingElement className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl" duration={8} distance={30} />
      <FloatingElement className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-secondary/5 blur-3xl" duration={7} distance={25} delay={2} />

      <div className="max-w-[1400px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="gradient-primary rounded-[2rem] p-12 md:p-20 relative overflow-hidden">
            {/* Background decorative */}
            <div className="absolute top-4 right-8 text-[10rem] font-bold text-white/[0.03] leading-none select-none pointer-events-none">
              50K+
            </div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/5" />

            <div className="relative z-10 text-center" style={{ maxWidth: '48rem', margin: '0 auto' }}>
              <p className="text-label-lg text-white/60 mb-4 tracking-[0.15em]">TRUSTED BY STUDENTS</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                Join 50,000+ students who have mastered their money
              </h2>
              <p className="text-lg text-white/70 mb-10 leading-relaxed" style={{ maxWidth: '36rem', margin: '0 auto' }}>
                Redefining the financial experience for the global student body. From tuition to lattes, we track it all.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/dashboard">
                  <button className="bg-white text-primary px-10 py-4 rounded-full font-semibold text-base press-scale hover:shadow-lg transition-all duration-300 flex items-center gap-2">
                    <span className="material-icons-outlined">rocket_launch</span>
                    Get Started Free
                  </button>
                </Link>
                <button className="border-2 border-white/30 text-white px-10 py-4 rounded-full font-semibold text-base press-scale hover:bg-white/10 transition-all duration-300">
                  Watch Demo
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  const links = {
    Product: ['Features', 'Pricing', 'Community', 'Changelog'],
    Company: ['About', 'Blog', 'Careers', 'Press'],
    Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
  };

  return (
    <footer className="surface-low py-16 px-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand — takes 2 cols */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <span className="material-icons-outlined text-white text-xl">account_balance</span>
              </div>
              <span className="font-display text-xl font-bold text-on-surface dark:text-dark-on-surface">
                The Fluid Scholar
              </span>
            </div>
            <p className="text-base text-on-surface-variant dark:text-dark-on-surface-variant mb-6 leading-relaxed" style={{ maxWidth: '24rem' }}>
              Navigate your academic journey with financial clarity. Built by students, for students.
            </p>
            <div className="flex items-center gap-3">
              {['mail', 'share', 'favorite'].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-10 h-10 rounded-xl surface-container dark:bg-dark-surface-container-high flex items-center justify-center text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary hover:bg-primary/10 transition-all"
                >
                  <span className="material-icons-outlined text-lg">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-label-lg font-bold text-on-surface dark:text-dark-on-surface mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-base text-on-surface-variant dark:text-dark-on-surface-variant hover:text-primary transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-on-surface-variant dark:text-dark-on-surface-variant">
            © 2024 The Fluid Scholar. All rights reserved.
          </p>
          <p className="text-sm text-on-surface-variant/60">
            Made with ❤️ for students worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─── Landing Page ─── */
export default function Landing() {
  return (
    <div className="surface-base min-h-screen">
      <TopNav />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <SocialProofSection />
      <Footer />
    </div>
  );
}
