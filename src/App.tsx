import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Phone, MapPin, Instagram, Facebook, 
  Linkedin, ArrowRight, Home, Briefcase, Users, 
  MessageSquare, ChevronRight, Star, Quote,
  Layout, Palette, Box, Eye
} from 'lucide-react';
import React, { useState, useEffect, useCallback, useRef } from 'react';

// --- Types ---
type Page = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "The Golden Oak Villa",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000",
    description: "A luxury 4BHK residence in Jabalpur featuring a blend of modern minimalism and traditional gold accents."
  },
  {
    id: 2,
    title: "Zenith Corporate Hub",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
    description: "An ergonomic and inspiring workspace designed to foster creativity and productivity for a tech firm."
  },
  {
    id: 3,
    title: "The Marble Kitchen",
    category: "Kitchen",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000",
    description: "A high-end modular kitchen with Italian marble countertops and state-of-the-art smart appliances."
  },
  {
    id: 4,
    title: "Ethereal Living Room",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000",
    description: "A spacious living area designed with a neutral palette and bespoke furniture pieces."
  },
  {
    id: 5,
    title: "Urban Loft Office",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000",
    description: "Industrial chic office design for a creative agency, focusing on open spaces and natural light."
  },
  {
    id: 6,
    title: "Modern Minimalist Suite",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1616486341351-70ad5291c0da?auto=format&fit=crop&q=80&w=1000",
    description: "A master bedroom suite that prioritizes comfort and clean lines for a restful experience."
  }
];

const SERVICES = [
  {
    title: "Residential Interior Design",
    icon: <Home className="w-8 h-8" />,
    description: "Transforming houses into homes that reflect your personality and lifestyle.",
    benefits: ["Personalized space planning", "Custom furniture design", "End-to-end execution", "Color & material selection"]
  },
  {
    title: "Commercial Spaces",
    icon: <Briefcase className="w-8 h-8" />,
    description: "Designing functional and aesthetic workspaces that boost brand identity and productivity.",
    benefits: ["Ergonomic office layouts", "Retail store design", "Hospitality interiors", "Brand-aligned aesthetics"]
  },
  {
    title: "Modular Kitchen Design",
    icon: <Layout className="w-8 h-8" />,
    description: "Smart, efficient, and beautiful kitchen solutions tailored to your culinary needs.",
    benefits: ["Space-saving hardware", "Durable materials", "Ergonomic workflows", "Modern aesthetics"]
  },
  {
    title: "3D Visualization",
    icon: <Eye className="w-8 h-8" />,
    description: "See your dream space before it's built with our high-fidelity 3D renders.",
    benefits: ["Photorealistic renders", "Virtual walkthroughs", "Accurate lighting simulation", "Material previews"]
  }
];

// --- Components ---

const Navbar = ({ currentPage, setPage }: { currentPage: Page, setPage: (p: Page) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string, value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Portfolio', value: 'portfolio' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button onClick={() => setPage('home')} className="group flex flex-col items-start">
          <span className={`font-serif text-2xl tracking-widest transition-colors duration-300 ${isScrolled ? 'text-ink' : 'text-white'}`}>
            ASHWINI NAMDEO
          </span>
          <span className={`text-[10px] uppercase tracking-[0.3em] font-medium transition-colors duration-300 ${isScrolled ? 'text-gold' : 'text-gold'}`}>
            Design Studio
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => setPage(link.value)}
              className={`text-sm uppercase tracking-widest font-medium transition-all duration-300 relative group ${
                currentPage === link.value 
                  ? (isScrolled ? 'text-gold' : 'text-gold') 
                  : (isScrolled ? 'text-ink/70 hover:text-ink' : 'text-white/70 hover:text-white')
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full ${currentPage === link.value ? 'w-full' : ''}`} />
            </button>
          ))}
          <button 
            onClick={() => setPage('contact')}
            className={`px-6 py-2.5 text-xs uppercase tracking-widest font-bold border transition-all duration-300 ${
              isScrolled 
                ? 'border-ink text-ink hover:bg-ink hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-ink'
            }`}
          >
            Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? 'text-ink' : 'text-white'} />
          ) : (
            <Menu className={isScrolled ? 'text-ink' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-10 px-6 md:hidden flex flex-col space-y-6 text-center"
          >
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setPage(link.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-lg uppercase tracking-widest font-serif ${currentPage === link.value ? 'text-gold' : 'text-ink'}`}
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => {
                setPage('contact');
                setIsMobileMenuOpen(false);
              }}
              className="bg-ink text-white py-4 uppercase tracking-widest text-sm font-bold"
            >
              Book Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <footer className="bg-ink text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="mb-6">
            <span className="font-serif text-2xl tracking-widest block">ASHWINI NAMDEO</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-medium">Design Studio</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed mb-8">
            Crafting bespoke interiors that blend luxury with functionality. Based in Jabalpur, serving clients across India.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:border-gold transition-all duration-300">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-8">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><button onClick={() => setPage('home')} className="hover:text-gold transition-colors">Home</button></li>
            <li><button onClick={() => setPage('about')} className="hover:text-gold transition-colors">About Us</button></li>
            <li><button onClick={() => setPage('services')} className="hover:text-gold transition-colors">Services</button></li>
            <li><button onClick={() => setPage('portfolio')} className="hover:text-gold transition-colors">Portfolio</button></li>
            <li><button onClick={() => setPage('contact')} className="hover:text-gold transition-colors">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-8">Services</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li>Residential Design</li>
            <li>Commercial Interiors</li>
            <li>Modular Kitchens</li>
            <li>3D Visualization</li>
            <li>Space Planning</li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-8">Contact Info</h4>
          <ul className="space-y-6 text-sm text-white/60">
            <li className="flex items-start space-x-4">
              <MapPin size={20} className="text-gold shrink-0" />
              <span>Jabalpur, Madhya Pradesh, India</span>
            </li>
            <li className="flex items-center space-x-4">
              <Phone size={20} className="text-gold shrink-0" />
              <span>+91 8982591557</span>
            </li>
            <li className="flex items-center space-x-4">
              <MessageSquare size={20} className="text-gold shrink-0" />
              <span>info@ashwininamdeo.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:row justify-between items-center text-xs text-white/30 tracking-widest">
        <p>© 2026 ASHWINI NAMDEO DESIGN. ALL RIGHTS RESERVED.</p>
        <p className="mt-4 md:mt-0 uppercase">demo by Buildmyceo</p>
      </div>
    </footer>
  );
};

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <motion.section
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className={`py-24 px-6 ${className}`}
  >
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </motion.section>
);

// --- Page Components ---

const HomePage = ({ setPage }: { setPage: (p: Page) => void }) => {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-6 block"
          >
            Luxury Interior Design Studio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="text-white font-serif text-5xl md:text-8xl leading-tight mb-8"
          >
            Designing Spaces <br /> That <span className="italic text-gold">Inspire</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="text-white/70 text-lg md:text-xl font-light tracking-wide mb-12 max-w-2xl mx-auto"
          >
            Ashwini Namdeo Design – Creating sophisticated, high-end interiors in Jabalpur that reflect your unique vision.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <button 
              onClick={() => setPage('portfolio')}
              className="px-10 py-5 bg-gold text-ink font-bold uppercase tracking-widest text-xs hover:bg-white transition-all duration-300 w-full md:w-auto"
            >
              View Projects
            </button>
            <button 
              onClick={() => setPage('contact')}
              className="px-10 py-5 border border-white text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-ink transition-all duration-300 w-full md:w-auto"
            >
              Book Consultation
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-white/30 text-[10px] uppercase tracking-[0.3em] mb-4">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </section>

      {/* Services Preview */}
      <Section className="bg-white">
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Our Expertise</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Bespoke Design Services</h2>
          <div className="w-24 h-px bg-gold mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-10 bg-beige/10 border border-beige/30 rounded-2xl hover:bg-white hover:shadow-2xl hover:shadow-gold/5 transition-all duration-500 group"
            >
              <div className="text-gold mb-8 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-serif mb-4">{service.title}</h3>
              <p className="text-ink/60 text-sm leading-relaxed mb-8">
                {service.description}
              </p>
              <button 
                onClick={() => setPage('services')}
                className="flex items-center text-[10px] uppercase tracking-widest font-bold text-gold group-hover:text-ink transition-colors"
              >
                Learn More <ChevronRight size={14} className="ml-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Featured Projects */}
      <Section className="bg-ink text-white">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-serif">Featured Creations</h2>
          </div>
          <button 
            onClick={() => setPage('portfolio')}
            className="mt-8 md:mt-0 flex items-center text-[10px] uppercase tracking-widest font-bold text-gold hover:text-white transition-colors"
          >
            View All Projects <ArrowRight size={16} className="ml-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.slice(0, 3).map((project) => (
            <motion.div 
              key={project.id}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setPage('portfolio')}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-6">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="px-6 py-3 border border-white text-white text-[10px] uppercase tracking-widest font-bold">View Project</span>
                </div>
              </div>
              <span className="text-gold text-[10px] uppercase tracking-widest mb-2 block">{project.category}</span>
              <h3 className="text-2xl font-serif group-hover:text-gold transition-colors">{project.title}</h3>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* About Preview */}
      <Section className="bg-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581578731522-588274627e94?auto=format&fit=crop&q=80&w=1000" 
                alt="Ashwini Namdeo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-gold p-12 rounded-3xl hidden md:block">
              <span className="text-ink font-serif text-6xl block mb-2">10+</span>
              <span className="text-ink/70 text-xs uppercase tracking-widest font-bold">Years of <br /> Excellence</span>
            </div>
          </div>
          
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">The Studio</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Crafting Timeless <br /> Elegance Since 2014</h2>
            <p className="text-ink/70 leading-relaxed mb-8 text-lg">
              Founded by Ashwini Namdeo, our studio has been at the forefront of luxury interior design in Jabalpur. We believe that a well-designed space is not just about aesthetics; it's about how it makes you feel.
            </p>
            <p className="text-ink/70 leading-relaxed mb-12">
              Our philosophy centers on 'Functional Luxury'—creating spaces that are as practical as they are beautiful. Every project is a unique journey where we translate your dreams into a tangible reality.
            </p>
            <button 
              onClick={() => setPage('about')}
              className="flex items-center text-xs uppercase tracking-[0.2em] font-bold group"
            >
              Read Our Story <div className="ml-4 w-12 h-px bg-ink group-hover:w-20 transition-all duration-500" />
            </button>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-beige/20">
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Client Stories</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">What Our Clients Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              name: "Rajesh Sharma",
              role: "Homeowner",
              text: "Ashwini transformed our villa into a masterpiece. Her attention to detail and ability to understand our needs was remarkable. Highly recommended for luxury projects."
            },
            {
              name: "Priya Verma",
              role: "Restaurateur",
              text: "The commercial design for our new cafe in Jabalpur has been a huge hit. The space is functional, beautiful, and perfectly captures our brand's vibe."
            },
            {
              name: "Amit Patel",
              role: "Corporate Client",
              text: "Professional, creative, and timely. The office renovation was handled with extreme care. The 3D visualizations helped us make decisions quickly."
            }
          ].map((t, i) => (
            <div key={i} className="bg-white p-12 rounded-3xl shadow-xl shadow-ink/5 relative">
              <Quote className="text-gold/20 absolute top-8 right-8 w-12 h-12" />
              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-gold fill-gold mr-1" />)}
              </div>
              <p className="text-ink/70 italic leading-relaxed mb-8">"{t.text}"</p>
              <div>
                <h4 className="font-serif text-lg">{t.name}</h4>
                <span className="text-[10px] uppercase tracking-widest text-gold font-bold">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="py-0">
        <div className="bg-ink rounded-[3rem] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <img src="https://images.unsplash.com/photo-1616486341351-70ad5291c0da?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
          </div>
          <div className="relative z-10">
            <h2 className="text-white text-4xl md:text-6xl font-serif mb-8">Ready to transform your space?</h2>
            <p className="text-white/60 text-lg mb-12 max-w-2xl mx-auto">
              Let's collaborate to create an interior that inspires and delights. Book your initial consultation today.
            </p>
            <button 
              onClick={() => setPage('contact')}
              className="px-12 py-6 bg-gold text-ink font-bold uppercase tracking-widest text-xs hover:bg-white transition-all duration-300"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
};

const AboutPage = () => {
  return (
    <div className="pt-32">
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">The Visionary Behind <br /> The Designs</h1>
            <p className="text-ink/70 text-lg leading-relaxed mb-8">
              Ashwini Namdeo is a celebrated interior designer based in Jabalpur, known for her ability to blend contemporary luxury with practical functionality. With over a decade of experience, she has transformed hundreds of spaces into personalized sanctuaries.
            </p>
            <p className="text-ink/70 leading-relaxed mb-8">
              Her journey began with a simple belief: that every space has a story to tell. After completing her professional training in architecture and design, Ashwini set out to create a studio that prioritizes the client's vision above all else.
            </p>
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div>
                <span className="text-gold font-serif text-4xl block mb-2">150+</span>
                <span className="text-ink/50 text-[10px] uppercase tracking-widest font-bold">Projects Completed</span>
              </div>
              <div>
                <span className="text-gold font-serif text-4xl block mb-2">10+</span>
                <span className="text-ink/50 text-[10px] uppercase tracking-widest font-bold">Years Experience</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                alt="Ashwini Namdeo Portrait" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-2xl shadow-xl border border-beige/30">
              <p className="font-serif italic text-xl text-ink/80">"Design is not just what it looks like and feels like. Design is how it works."</p>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section className="bg-ink text-white">
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Philosophy</span>
          <h2 className="text-4xl md:text-5xl font-serif">Our Core Values</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              title: "Client-Centric",
              desc: "We listen more than we talk. Your lifestyle, preferences, and dreams are the foundation of every design decision we make."
            },
            {
              title: "Functional Luxury",
              desc: "A beautiful space is useless if it doesn't work. We ensure every corner of your home is optimized for your daily life."
            },
            {
              title: "Quality Craftsmanship",
              desc: "We partner with the finest artisans and vendors in Jabalpur to ensure that the execution matches the brilliance of the design."
            }
          ].map((v, i) => (
            <div key={i} className="p-12 border border-white/10 rounded-3xl hover:border-gold/50 transition-colors duration-500">
              <h3 className="text-2xl font-serif text-gold mb-6">{v.title}</h3>
              <p className="text-white/60 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <div className="pt-32">
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">What We Do</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-8">Our Specialties</h1>
          <p className="text-ink/60 text-lg">
            From initial concept to final handover, we provide comprehensive interior design solutions that elevate your living and working environments.
          </p>
        </div>

        <div className="space-y-32">
          {SERVICES.map((s, i) => (
            <div key={i} className={`flex flex-col lg:flex-row items-center gap-20 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <div className="text-gold mb-8">{s.icon}</div>
                <h2 className="text-4xl font-serif mb-6">{s.title}</h2>
                <p className="text-ink/70 text-lg mb-8 leading-relaxed">{s.description}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                  {s.benefits.map((b, j) => (
                    <div key={j} className="flex items-center space-x-3 text-sm text-ink/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <button className="px-8 py-4 bg-ink text-white text-[10px] uppercase tracking-widest font-bold hover:bg-gold transition-colors">
                  Inquire Now
                </button>
              </div>
              <div className="flex-1 w-full">
                <div className="aspect-video rounded-[2rem] overflow-hidden shadow-2xl">
                  <img 
                    src={PROJECTS[i % PROJECTS.length].image} 
                    alt={s.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
};

const PortfolioPage = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Residential', 'Commercial', 'Kitchen'];
  
  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="pt-32">
      <Section>
        <div className="text-center mb-20">
          <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Portfolio</span>
          <h1 className="text-5xl md:text-7xl font-serif mb-12">Our Masterpieces</h1>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
                  filter === c ? 'bg-gold text-ink' : 'bg-beige/20 text-ink/60 hover:bg-beige/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl mb-6 shadow-lg">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-ink/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-10 text-center">
                    <p className="text-white/80 text-sm mb-6 line-clamp-3">{project.description}</p>
                    <span className="px-6 py-3 border border-white text-white text-[10px] uppercase tracking-widest font-bold">View Details</span>
                  </div>
                </div>
                <span className="text-gold text-[10px] uppercase tracking-widest mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-serif group-hover:text-gold transition-colors">{project.title}</h3>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Section>
    </div>
  );
};

const ContactPage = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32">
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-gold uppercase tracking-[0.3em] text-[10px] font-bold mb-4 block">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">Let's Create <br /> Something <span className="italic text-gold">Beautiful</span></h1>
            
            <div className="space-y-10 mt-16">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-beige/30 flex items-center justify-center text-gold shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Call Us</h4>
                  <p className="text-ink/60">+91 8982591557</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-beige/30 flex items-center justify-center text-gold shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Visit Studio</h4>
                  <p className="text-ink/60">Jabalpur, Madhya Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-2xl bg-beige/30 flex items-center justify-center text-gold shrink-0">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Email Us</h4>
                  <p className="text-ink/60">hello@ashwininamdeo.com</p>
                </div>
              </div>
            </div>

            <div className="mt-20 p-8 bg-beige/10 rounded-3xl border border-beige/30">
              <h4 className="font-serif text-xl mb-4">Studio Hours</h4>
              <div className="flex justify-between text-sm text-ink/60 mb-2">
                <span>Monday - Saturday</span>
                <span>10:00 AM - 07:00 PM</span>
              </div>
              <div className="flex justify-between text-sm text-ink/60">
                <span>Sunday</span>
                <span>By Appointment Only</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl shadow-ink/5 border border-beige/20">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-8 text-gold">
                  <Star size={40} fill="currentColor" />
                </div>
                <h3 className="text-3xl font-serif mb-4">Thank You!</h3>
                <p className="text-ink/60">Your message has been received. Ashwini will get back to you shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-ink/50 mb-3 block">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your name"
                    className="w-full bg-beige/10 border-b border-beige/50 py-4 px-2 focus:outline-none focus:border-gold transition-colors"
                    onChange={e => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-ink/50 mb-3 block">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+91 00000 00000"
                    className="w-full bg-beige/10 border-b border-beige/50 py-4 px-2 focus:outline-none focus:border-gold transition-colors"
                    onChange={e => setFormState({...formState, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-ink/50 mb-3 block">Your Message</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full bg-beige/10 border-b border-beige/50 py-4 px-2 focus:outline-none focus:border-gold transition-colors resize-none"
                    onChange={e => setFormState({...formState, message: e.target.value})}
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-6 bg-ink text-white font-bold uppercase tracking-widest text-xs hover:bg-gold transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </Section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-beige/20 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin size={48} className="text-gold mx-auto mb-4" />
            <h3 className="font-serif text-2xl mb-2">Our Studio Location</h3>
            <p className="text-ink/50">Jabalpur, Madhya Pradesh, India</p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-6 inline-block px-8 py-3 bg-white text-ink text-[10px] uppercase tracking-widest font-bold shadow-lg"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1500" 
          className="w-full h-full object-cover opacity-20 grayscale"
          alt="Map Background"
        />
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const handlePageChange = useCallback((newPage: Page) => {
    setPage(newPage);
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen w-full bg-ink flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <span className="font-serif text-3xl text-white tracking-[0.3em] block mb-4">ASHWINI NAMDEO</span>
          <div className="w-48 h-px bg-white/10 relative overflow-hidden">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-gold"
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative">
      <Navbar currentPage={page} setPage={handlePageChange} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {page === 'home' && <HomePage setPage={handlePageChange} />}
            {page === 'about' && <AboutPage />}
            {page === 'services' && <ServicesPage />}
            {page === 'portfolio' && <PortfolioPage />}
            {page === 'contact' && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setPage={handlePageChange} />

      {/* Floating Actions */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col space-y-4">
        <a 
          href="https://wa.me/918982591557" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
        >
          <MessageSquare fill="currentColor" />
        </a>
        <a 
          href="tel:+918982591557" 
          className="w-14 h-14 bg-gold text-ink rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
        >
          <Phone fill="currentColor" />
        </a>
      </div>

      {/* Sticky Book CTA */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 3 }}
        className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-beige/30 py-4 px-6 z-30 md:hidden flex justify-between items-center"
      >
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-ink/50">Ready to start?</span>
          <span className="font-serif text-sm">Book Free Consultation</span>
        </div>
        <button 
          onClick={() => handlePageChange('contact')}
          className="bg-gold text-ink px-6 py-3 text-[10px] uppercase tracking-widest font-bold rounded-lg"
        >
          Book Now
        </button>
      </motion.div>
    </div>
  );
}
