import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Menu, 
  X,
  Stethoscope,
  ShieldCheck,
  HeartPulse,
  Sparkles,
  Calendar,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white">
              <Sparkles size={24} />
            </div>
            <span className="text-xl font-display font-bold text-slate-900">BrightSmile</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg active:scale-95">
              Book Appointment
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-lg font-medium text-slate-700 hover:text-brand-600"
                >
                  {link.name}
                </a>
              ))}
              <button className="w-full bg-brand-600 text-white py-3 rounded-xl font-semibold">
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-brand-50 rounded-l-[100px] hidden lg:block" />
      <div className="absolute top-20 right-20 -z-10 w-64 h-64 bg-brand-200/30 blur-3xl rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-6">
              <ShieldCheck size={14} />
              Trusted Dental Care in Your City
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
              Your Journey to a <span className="text-brand-600 italic">Perfect Smile</span> Starts Here
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Experience premium dental care with our team of experts. We use the latest technology to ensure your comfort and the best results for your oral health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-brand-500/25 group">
                Book Free Consultation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white border border-slate-200 hover:border-brand-300 text-slate-700 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all">
                View Our Services
              </button>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`}
                    alt="Patient"
                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="text-center sm:text-left">
                <div className="flex justify-center sm:justify-start text-amber-400">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-500 font-medium">Trusted by 2,000+ happy patients</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden sm:block"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://picsum.photos/seed/dentist/800/1000" 
                alt="Modern Dental Office" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Card */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -left-6 z-20 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 max-w-[240px] hidden md:block"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                  <HeartPulse size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Emergency</p>
                  <p className="text-sm font-bold text-slate-900">24/7 Support</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                We're always here when you need us most. Instant care for dental emergencies.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: 'General Dentistry',
      desc: 'Routine checkups, cleanings, and preventative care for all ages.',
      icon: <Stethoscope className="text-brand-600" size={32} />,
      color: 'bg-brand-50'
    },
    {
      title: 'Orthodontics',
      desc: 'Braces and Invisalign to perfectly align your teeth and bite.',
      icon: <ShieldCheck className="text-purple-600" size={32} />,
      color: 'bg-purple-50'
    },
    {
      title: 'Cosmetic Dentistry',
      desc: 'Whitening, veneers, and bonding for a stunning Hollywood smile.',
      icon: <Sparkles className="text-amber-600" size={32} />,
      color: 'bg-amber-50'
    },
    {
      title: 'Oral Surgery',
      desc: 'Expert extractions, implants, and corrective jaw surgeries.',
      icon: <HeartPulse className="text-rose-600" size={32} />,
      color: 'bg-rose-50'
    }
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Comprehensive Care for Every Smile</h2>
          <p className="text-slate-600 text-base sm:text-lg">
            We offer a wide range of dental services tailored to your unique needs, ensuring the best outcomes for your health.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-6 sm:p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
            >
              <div className={`w-14 h-14 sm:w-16 sm:h-16 ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-sm font-bold text-brand-600 hover:gap-3 transition-all">
                Learn More <ChevronRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const features = [
    'State-of-the-art dental technology',
    'Highly experienced specialist team',
    'Comfortable and relaxing environment',
    'Flexible financing and insurance plans',
    'Personalized treatment strategies'
  ];

  return (
    <section id="about" className="py-16 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4 pt-8 sm:pt-12">
                <img src="https://picsum.photos/seed/clinic1/400/500" alt="Clinic" className="rounded-2xl sm:rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/clinic2/400/300" alt="Clinic" className="rounded-2xl sm:rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
              </div>
              <div className="space-y-3 sm:space-y-4">
                <img src="https://picsum.photos/seed/clinic3/400/300" alt="Clinic" className="rounded-2xl sm:rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/clinic4/400/500" alt="Clinic" className="rounded-2xl sm:rounded-3xl shadow-lg" referrerPolicy="no-referrer" />
              </div>
            </div>
            {/* Experience Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-600 text-white p-4 sm:p-8 rounded-full w-28 h-28 sm:w-40 sm:h-40 flex flex-col items-center justify-center text-center shadow-2xl border-2 sm:border-4 border-white">
              <span className="text-2xl sm:text-4xl font-bold">15+</span>
              <span className="text-[8px] sm:text-xs font-bold uppercase tracking-widest leading-tight">Years of Excellence</span>
            </div>
          </div>

          <div className="order-1 lg:order-2 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Redefining the Dental Experience</h2>
            <p className="text-slate-600 text-base sm:text-lg mb-8 leading-relaxed">
              At BrightSmile, we believe a visit to the dentist should be something you look forward to. Our clinic is designed to be a sanctuary of health and relaxation.
            </p>
            <div className="space-y-4 mb-10 text-left inline-block lg:block">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-slate-700 text-sm sm:text-base font-medium">{feature}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center lg:justify-start">
              <button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg">
                Meet Our Specialists
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: 'Sarah Johnson',
      role: 'Marketing Executive',
      text: 'The best dental experience I’ve ever had. The staff is incredibly friendly and the results of my whitening treatment were amazing!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer',
      text: 'I was always nervous about dentists, but BrightSmile changed that. They explained everything clearly and made me feel at ease.',
      rating: 5
    },
    {
      name: 'Emma Williams',
      role: 'Teacher',
      text: 'Professional, clean, and efficient. I highly recommend their orthodontic services. My Invisalign journey was seamless.',
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-brand-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 bg-brand-400 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-600 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Our Patients Say</h2>
          <p className="text-brand-200 text-base sm:text-lg max-w-2xl mx-auto">
            Real stories from people who have transformed their smiles with us.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/10 backdrop-blur-lg p-6 sm:p-8 rounded-[32px] border border-white/10"
            >
              <div className="flex text-amber-400 mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-brand-50 text-base sm:text-lg italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={`https://picsum.photos/seed/patient${idx}/100/100`} 
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-brand-400" 
                  alt={review.name}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-bold text-white text-sm sm:text-base">{review.name}</p>
                  <p className="text-[10px] sm:text-xs text-brand-300 font-medium uppercase tracking-wider">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[32px] sm:rounded-[48px] shadow-2xl border border-slate-100 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-6 sm:p-8 lg:p-16 bg-slate-50">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8">Get in Touch</h2>
              <div className="space-y-6 sm:space-y-8">
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-brand-600 flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</p>
                    <p className="text-lg sm:text-xl font-bold text-slate-900">+1 (555) 000-1234</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-brand-600 flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-lg sm:text-xl font-bold text-slate-900">hello@brightsmile.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-brand-600 flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Visit Us</p>
                    <p className="text-lg sm:text-xl font-bold text-slate-900">123 Dental Plaza, Suite 400<br />New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white shadow-md rounded-2xl flex items-center justify-center text-brand-600 flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Opening Hours</p>
                    <p className="text-base sm:text-lg font-bold text-slate-900">Mon - Fri: 8am - 8pm<br />Sat: 9am - 4pm</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-16">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8">Schedule Your Visit</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input type="text" className="w-full px-5 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Phone Number</label>
                    <input type="tel" className="w-full px-5 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Service Needed</label>
                  <select className="w-full px-5 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all appearance-none">
                    <option>General Checkup</option>
                    <option>Teeth Whitening</option>
                    <option>Orthodontics</option>
                    <option>Dental Implants</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Preferred Date</label>
                  <input type="date" className="w-full px-5 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all" />
                </div>
                <button className="w-full bg-brand-600 hover:bg-brand-700 text-white py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg shadow-xl shadow-brand-500/20 transition-all active:scale-[0.98]">
                  Confirm Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-20 pb-10 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white">
                <Sparkles size={24} />
              </div>
              <span className="text-xl font-display font-bold text-slate-900">BrightSmile</span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Providing world-class dental care with a personal touch. Your health and comfort are our top priorities.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-brand-600 hover:border-brand-600 cursor-pointer transition-all">
                  <HeartPulse size={20} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'About Us', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-brand-600 transition-colors font-medium">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              {['General Dentistry', 'Orthodontics', 'Cosmetic Dentistry', 'Dental Implants', 'Teeth Whitening'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-brand-600 transition-colors font-medium">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-bold mb-6">Newsletter</h4>
            <p className="text-slate-500 mb-6 font-medium">Get oral health tips and exclusive offers.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:border-brand-500 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-600 text-white px-4 rounded-xl">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-xs sm:text-sm font-medium text-center md:text-left">
            © 2024 BrightSmile Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-6 sm:gap-8">
            <a href="#" className="text-slate-400 hover:text-slate-600 text-xs sm:text-sm font-medium">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 text-xs sm:text-sm font-medium">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-100 selection:text-brand-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating Action Button for Mobile */}
      <div className="fixed bottom-6 right-6 z-40 md:hidden">
        <button className="w-16 h-16 bg-brand-600 text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce">
          <Calendar size={28} />
        </button>
      </div>
    </div>
  );
}
