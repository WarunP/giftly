/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gift as GiftIcon, 
  ChevronRight, 
  ChevronLeft, 
  Heart, 
  User, 
  Calendar, 
  Smile, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  Truck, 
  Package, 
  CreditCard,
  ArrowRight,
  ShoppingBag,
  LayoutDashboard,
  BarChart3,
  HelpCircle,
  LogOut,
  TrendingUp,
  MoreHorizontal,
  Plus,
  Bell,
  Cake,
  School,
  PlusCircle,
  Filter,
  SortAsc,
  Trash2,
  Edit3,
  Sparkles,
  Star,
  Brain,
  Baby,
  Users,
  Briefcase,
  Home,
  Tag,
  Handshake,
  Frown,
  PartyPopper,
  Infinity,
  CalendarDays,
  Type,
  Image as ImageIcon,
  Palette,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Search,
  AlignCenter,
  Bold,
  Italic,
  Leaf,
  ShieldCheck,
  Headphones,
  Banknote,
  Lock
} from 'lucide-react';
import { Gift, QuizData, ShippingInfo } from './types';
import { GIFTS, TEMPLATES } from './constants';

// --- Components ---

const ProgressBar = ({ current, total }: { current: number; total: number }) => (
  <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden mb-8">
    <motion.div 
      className="editorial-gradient h-full rounded-full"
      initial={{ width: 0 }}
      animate={{ width: `${(current / total) * 100}%` }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    />
  </div>
);

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  disabled = false
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'outline' | 'none';
  className?: string;
  disabled?: boolean;
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "editorial-gradient text-white hover:opacity-90 shadow-lg hover:shadow-xl active:scale-95",
    secondary: "bg-white text-pink-600 hover:bg-pink-50 shadow-md hover:shadow-lg active:scale-95 border border-pink-100",
    outline: "border-2 border-pink-600 text-pink-600 hover:editorial-gradient text-white hover:text-white active:scale-95",
    none: ""
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// --- Main App ---

type Page = 'home' | 'quiz' | 'results' | 'template' | 'summary' | 'shipping' | 'success' | 'marketplace' | 'vendors' | 'reminders' | 'gift-ideas';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(1);
  const [quizData, setQuizData] = useState<QuizData>({
    recipient: '',
    occasion: '',
    emotion: '',
    budget: '250',
    timeline: ''
  });
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [promoCode, setPromoCode] = useState('');

  const handleQuizNext = () => {
    if (quizStep < 5) {
      setQuizStep(prev => prev + 1);
    } else {
      setPage('results');
    }
  };

  const handleQuizBack = () => {
    if (quizStep > 1) {
      setQuizStep(prev => prev - 1);
    } else {
      setPage('home');
    }
  };

  const updateQuizData = (key: keyof QuizData, value: string) => {
    setQuizData(prev => ({ ...prev, [key]: value }));
  };

  // --- Renderers ---

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative overflow-hidden"
    >
      {/* Hero Section */}
      <section className="relative pt-6 pb-8 md:pt-12 md:pb-16 overflow-hidden">
        <div className="absolute top-[-10%] right-[-20%] md:right-[-10%] w-[200px] md:w-[600px] h-[200px] md:h-[600px] bg-blob-pink -z-10 blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-[-30%] md:left-[-5%] w-[150px] md:w-[400px] h-[150px] md:h-[400px] bg-blob-blue -z-10 blur-3xl opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-center">
          <div className="max-w-2xl order-2 lg:order-1">
            <span className="inline-block px-3 py-1 rounded-full bg-pink-100 text-pink-600 font-semibold text-[10px] md:text-xs mb-3 md:mb-6 uppercase tracking-widest">Digital Curator</span>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold font-display leading-[1.1] text-stone-900 mb-3 md:mb-6 -tracking-tight">
              Every gift tells a <span className="text-pink-600 italic font-serif">beautiful</span> story.
            </h1>
            <p className="text-sm md:text-lg text-stone-600 leading-relaxed mb-4 md:mb-8 max-w-lg">
              Move beyond simple transactions. Experience a curated journey of discovery.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
              <Button onClick={() => setPage('quiz')} variant="none" className="editorial-gradient text-white px-5 md:px-10 py-2.5 md:py-5 rounded-full font-bold text-xs md:text-lg shadow-lg hover:scale-[0.98] transition-all duration-300">
                Start Your Gift Journey
              </Button>
              <Button onClick={() => setPage('marketplace')} variant="none" className="bg-stone-100 text-pink-600 px-5 md:px-10 py-2.5 md:py-5 rounded-full font-bold text-xs md:text-lg hover:bg-stone-200 transition-all">
                Explore Marketplace
              </Button>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="rounded-xl md:rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800" 
                alt="Gift Celebration" 
                className="w-full h-[200px] md:h-[400px] lg:h-[600px] object-cover" 
              />
            </div>
            <div className="absolute -bottom-3 -left-3 md:-bottom-8 md:-left-8 bg-white p-3 md:p-8 rounded-lg md:rounded-2xl shadow-xl max-w-[160px] md:max-w-[280px] border border-stone-50">
              <div className="flex gap-0.5 md:gap-1 mb-1 md:mb-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-3 h-3 md:w-5 md:h-5 text-pink-500 fill-pink-500" />
                ))}
              </div>
              <p className="text-[10px] md:text-sm font-medium italic text-stone-600 leading-relaxed">
                "The most thoughtful curation I've ever experienced online."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Occasion */}
      <section className="py-8 md:py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-6 md:mb-10">
            <h2 className="text-xl md:text-3xl font-bold font-display text-stone-900 mb-1 md:mb-3">Shop by Occasion</h2>
            <p className="text-xs md:text-sm text-stone-500 max-w-md mx-auto">Find the perfect match for every milestone.</p>
          </div>
          <div className="flex justify-center overflow-x-auto gap-3 md:gap-8 pb-2 md:pb-0 scrollbar-hide">
            {[
              { label: 'Birthday', img: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=200' },
              { label: 'Wedding', img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=200' },
              { label: 'Anniversary', img: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=200' },
              { label: 'New Home', img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=200' },
              { label: 'Baby Shower', img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=200' },
              { label: 'Graduation', img: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=200' },
            ].map((occ) => (
              <div key={occ.label} className="flex-shrink-0 flex flex-col items-center group cursor-pointer">
                <div className="w-16 md:w-full aspect-square rounded-full overflow-hidden mb-2 md:mb-6 ring-offset-2 md:ring-offset-4 ring-transparent group-hover:ring-pink-500 transition-all duration-500">
                  <img src={occ.img} alt={occ.label} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
                </div>
                <span className="font-bold font-display text-xs md:text-lg group-hover:text-pink-600 transition-colors">{occ.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-8 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-xl md:text-3xl font-bold font-display text-stone-900 mb-3 md:mb-6">How Your Journey Begins</h2>
            <div className="w-20 md:w-24 h-1.5 md:h-2 editorial-gradient mx-auto rounded-full"></div>
          </div>
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-center justify-center relative">
            <div className="flex-1 flex flex-col items-center text-center px-2 md:px-4">
              <div className="w-12 md:w-24 h-12 md:h-24 rounded-full bg-pink-50 flex items-center justify-center mb-3 md:mb-8 shadow-xl">
                <Brain className="w-6 md:w-10 h-6 md:h-10 text-pink-600" />
              </div>
              <h3 className="text-sm md:text-lg font-bold mb-1 md:mb-3 font-display">Tell us about them</h3>
              <p className="text-xs md:text-sm text-stone-500 leading-relaxed">Share their personality and the occasion.</p>
            </div>
            <div className="hidden md:block absolute top-12 left-[33%] w-[15%] border-t-2 border-dashed border-stone-200"></div>
            <div className="flex-1 flex flex-col items-center text-center px-2 md:px-4">
              <div className="w-12 md:w-24 h-12 md:h-24 rounded-full bg-blue-50 flex items-center justify-center mb-3 md:mb-8 shadow-xl">
                <Sparkles className="w-6 md:w-10 h-6 md:h-10 text-blue-600" />
              </div>
              <h3 className="text-sm md:text-lg font-bold mb-1 md:mb-3 font-display">AI-Powered Curation</h3>
              <p className="text-xs md:text-sm text-stone-500 leading-relaxed">Our engine matches their unique profile.</p>
            </div>
            <div className="hidden md:block absolute top-12 right-[33%] w-[15%] border-t-2 border-dashed border-stone-200"></div>
            <div className="flex-1 flex flex-col items-center text-center px-2 md:px-4">
              <div className="w-12 md:w-24 h-12 md:h-24 rounded-full bg-stone-100 flex items-center justify-center mb-3 md:mb-8 shadow-xl">
                <GiftIcon className="w-6 md:w-10 h-6 md:h-10 text-stone-900" />
              </div>
              <h3 className="text-sm md:text-lg font-bold mb-1 md:mb-3 font-display">Select & Personalize</h3>
              <p className="text-xs md:text-sm text-stone-500 leading-relaxed">Choose and add a message for delivery.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Highlights */}
      <section className="py-8 md:py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-lg md:text-2xl font-bold font-display text-stone-900 mb-4 md:mb-10 text-center">Curated Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-12">
            {[
              {
                title: "The Serenity Ritual",
                price: 120,
                desc: "A hand-picked collection of artisan spa essentials for the ultimate restorative experience at home.",
                tag: "Trending",
                img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Earth & Hearth Set",
                price: 245,
                desc: "Locally sourced, wheel-thrown ceramics that bring an artistic soul to every meal shared together.",
                tag: "New Arrival",
                img: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "The Voyager Tote",
                price: 185,
                desc: "Premium Italian leather crafted for a lifetime of adventures, personalized with their own story.",
                tag: "Personalized",
                img: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=600"
              }
            ].map((gift, i) => (
              <div key={i} className="bg-white rounded-xl md:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group border border-stone-100">
                <div className="relative h-[180px] md:h-[400px] overflow-hidden">
                  <img src={gift.img} alt={gift.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute top-3 md:top-6 right-3 md:right-6 bg-white/90 backdrop-blur-md px-2 md:px-4 py-1 md:py-1.5 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-pink-600">
                    {gift.tag}
                  </div>
                </div>
                <div className="p-4 md:p-10">
                  <div className="flex justify-between items-start mb-1 md:mb-4">
                    <h3 className="text-sm md:text-2xl font-bold font-display group-hover:text-pink-600 transition-colors leading-tight">{gift.title}</h3>
                    <span className="text-sm md:text-xl font-bold text-stone-900">${gift.price}</span>
                  </div>
                  <p className="text-xs md:text-base text-stone-500 mb-3 md:mb-8 line-clamp-2 leading-relaxed">{gift.desc}</p>
                  <button className="w-full py-2 md:py-4 rounded-full border border-stone-200 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all font-bold text-xs md:text-sm">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );

  const renderQuiz = () => {
    const steps = [
      {
        title: "Who is the gift for?",
        subtitle: "Tell us about the lucky recipient to help us curate the perfect emotion. Every bond has its own language—let's find the right words.",
        key: "recipient",
        label: "Recipient Profile",
        options: [
          { label: "Friend", icon: <Users className="w-8 h-8" />, color: "bg-purple-100 text-purple-600" },
          { label: "Partner", icon: <Heart className="w-8 h-8 fill-current" />, color: "bg-pink-100 text-pink-600" },
          { label: "Family", icon: <Home className="w-8 h-8 fill-current" />, color: "bg-blue-100 text-blue-600" },
          { label: "Colleague", icon: <Briefcase className="w-8 h-8 fill-current" />, color: "bg-stone-100 text-stone-600" }
        ]
      },
      {
        title: "What is the occasion?",
        subtitle: "Whether it's a milestone or just because, we'll find the right mood.",
        key: "occasion",
        label: "Occasion",
        options: [
          { label: "Birthday", sub: "Celebrations & cakes", icon: <Cake className="w-8 h-8" />, color: "bg-pink-100 text-pink-600" },
          { label: "Anniversary", sub: "Milestones & love", icon: <Heart className="w-8 h-8 fill-current" />, color: "bg-purple-100 text-purple-600" },
          { label: "Graduation", sub: "Academic achievements", icon: <School className="w-8 h-8" />, color: "bg-blue-100 text-blue-600" },
          { label: "Wedding", sub: "New beginnings", icon: <Tag className="w-8 h-8 fill-current" />, color: "bg-red-100 text-red-600" }
        ]
      },
      {
        title: "What emotion do you want to express?",
        subtitle: "Your gift's message starts with how you feel. Let us curate items that perfectly capture your sentiment.",
        key: "emotion",
        label: "Emotion",
        options: [
          { label: "Love", sub: "Deep affection and romantic gestures.", icon: <Heart className="w-8 h-8 fill-current" />, color: "bg-pink-100 text-pink-600" },
          { label: "Appreciation", sub: "Sincere thanks and recognition.", icon: <Handshake className="w-8 h-8" />, color: "bg-purple-100 text-purple-600" },
          { label: "Apology", sub: "Mending hearts and showing care.", icon: <Frown className="w-8 h-8" />, color: "bg-blue-100 text-blue-600" },
          { label: "Celebration", sub: "Joyful milestones and big wins.", icon: <PartyPopper className="w-8 h-8" />, color: "bg-orange-100 text-orange-600" }
        ]
      },
      {
        title: "Select your budget",
        subtitle: "We'll find the most thoughtful gifts that match your price range perfectly.",
        key: "budget",
        label: "Budget",
        icon: <DollarSign className="w-6 h-6" />,
        options: ["50", "500"]
      },
      {
        title: "When do you need the gift?",
        subtitle: "Help us narrow down options based on shipping and local availability to ensure your gift arrives exactly when it should.",
        key: "timeline",
        label: "Timeline",
        options: [
          { label: "Today", sub: "Instant digital gifts or local same-day pickup options.", icon: <Clock className="w-8 h-8" />, color: "bg-pink-100 text-pink-600" },
          { label: "Within 2–3 days", sub: "Express shipping and priority curated selections.", icon: <CalendarDays className="w-8 h-8" />, color: "bg-rose-100 text-rose-600" },
          { label: "Flexible", sub: "Standard delivery and the widest range of unique finds.", icon: <Infinity className="w-8 h-8" />, color: "bg-purple-100 text-purple-600" }
        ]
      }
    ];

    const currentStep = steps[quizStep - 1];

    if (quizStep === 4) {
      const budgetValue = quizData.budget || "250";
      return (
        <motion.div 
          key={`quiz-step-${quizStep}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="max-w-4xl mx-auto py-8 md:py-12 px-4 md:px-8"
        >
          {/* Progress Indicator */}
          <div className="max-w-2xl mx-auto mb-8 md:mb-16">
            <div className="flex justify-between items-end mb-2 md:mb-4">
              <span className="text-pink-600 font-display font-bold text-xs md:text-sm tracking-widest uppercase">Step 4 of 5</span>
              <span className="text-stone-500 font-medium text-xs md:text-sm">Almost there!</span>
            </div>
            <div className="w-full h-1.5 md:h-2 bg-stone-100 rounded-full overflow-hidden">
              <div 
                className="h-full editorial-gradient rounded-full transition-all duration-500" 
                style={{ width: '80%' }}
              ></div>
            </div>
          </div>

          {/* Content Card */}
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-20 shadow-2xl text-center relative overflow-hidden">
            {/* Ornaments */}
            <div className="absolute -top-16 -right-16 md:-top-24 md:-right-24 w-32 md:w-64 h-32 md:h-64 bg-purple-100/50 rounded-full blur-2xl md:blur-3xl"></div>
            <div className="absolute -bottom-16 -left-16 md:-bottom-24 md:-left-24 w-32 md:w-64 h-32 md:h-64 bg-pink-100/50 rounded-full blur-2xl md:blur-3xl"></div>
            
            <div className="relative z-10">
              <h1 className="text-xl md:text-4xl font-bold font-display text-stone-900 tracking-tight mb-3 md:mb-4">{currentStep.title}</h1>
              <p className="text-sm md:text-base text-stone-500 max-w-md mx-auto leading-relaxed mb-8 md:mb-12">
                {currentStep.subtitle}
              </p>

              {/* Budget Display */}
              <div className="mb-8 md:mb-12">
                <span className="text-stone-400 text-[10px] md:text-xs font-semibold uppercase tracking-widest block mb-1 md:mb-2">Estimated Range</span>
                <span className="text-pink-600 font-display text-3xl md:text-4xl font-bold tracking-tighter">${budgetValue}</span>
              </div>

              {/* Slider */}
              <div className="max-w-md mx-auto mb-8 md:mb-16 px-2 md:px-4">
                <div className="relative w-full py-2 md:py-4">
                  <input 
                    type="range" 
                    min="50" 
                    max="500" 
                    step="10"
                    value={budgetValue}
                    onChange={(e) => updateQuizData('budget', e.target.value)}
                    className="premium-slider w-full"
                  />
                  <div className="flex justify-between mt-4 md:mt-6 text-xs md:text-sm font-bold text-stone-400 tracking-tighter">
                    <span>$50</span>
                    <span>$500</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col items-center gap-4 md:gap-6">
                <Button 
                  onClick={handleQuizNext}
                  variant="none"
                  className="editorial-gradient text-white px-10 md:px-16 py-3 md:py-6 rounded-full font-bold text-sm md:text-lg shadow-xl hover:scale-105 transition-transform duration-300"
                >
                  Next Step
                </Button>
                <button className="text-stone-400 font-medium hover:text-pink-600 transition-colors text-xs md:text-sm underline underline-offset-4 decoration-stone-200 hover:decoration-pink-600 uppercase tracking-widest">
                  Skip for now
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Decoration */}
          <div className="mt-16 flex items-center justify-between opacity-30 px-10">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-stone-200">
                <img src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&q=80&w=200" alt="Gift 1" className="w-full h-full object-cover" />
            </div>
            <div className="h-px flex-1 mx-8 bg-gradient-to-r from-transparent via-stone-300 to-transparent"></div>
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-stone-200">
                <img src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&q=80&w=200" alt="Gift 2" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>
      );
    }

    if (quizStep === 1 || quizStep === 2 || quizStep === 3 || quizStep === 5) {
      return (
        <motion.div 
          key={`quiz-step-${quizStep}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="max-w-5xl mx-auto py-8 md:py-12 px-4 md:px-8"
        >
          {/* Progress Indicator */}
          <div className="max-w-2xl mx-auto mb-8 md:mb-16">
            <div className="flex justify-center items-center gap-2 md:gap-4 mb-4">
              <span className="text-pink-600 font-display font-bold text-xs md:text-sm tracking-widest uppercase shrink-0">
                {quizStep === 5 ? 'Final Step' : `Step ${quizStep} of 5`}
              </span>
              <div className="w-20 md:w-32 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div 
                  className="h-full editorial-gradient rounded-full transition-all duration-500" 
                  style={{ width: `${(quizStep / 5) * 100}%` }}
                ></div>
              </div>
              <span className="text-stone-400 font-medium text-xs md:text-sm shrink-0 hidden sm:block">Step {quizStep} of 5</span>
            </div>
          </div>

          {/* Headline Section */}
          <div className="text-center mb-8 md:mb-16">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold font-display text-stone-900 tracking-tight mb-4 md:mb-6 leading-tight">{currentStep.title}</h1>
            <p className="text-sm md:text-lg text-stone-500 max-w-2xl mx-auto leading-relaxed">
              {currentStep.subtitle}
            </p>
          </div>

          {/* Quiz Selection Grid */}
          <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-8 mb-10 md:20 ${
            quizStep === 1 || quizStep === 3 ? 'md:grid-cols-4' : 
            quizStep === 5 ? 'md:grid-cols-3' : 
            'max-w-4xl mx-auto'
          }`}>
            {(currentStep.options as any[]).map((option) => (
              <button
                key={option.label}
                onClick={() => updateQuizData(currentStep.key as keyof QuizData, option.label)}
                className={`group relative flex flex-col items-center justify-center p-4 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl border-2 transition-all duration-500 ${
                  quizStep === 1 ? 'min-h-[100px] md:min-h-[140px] lg:min-h-[180px]' : 'min-h-[120px] md:min-h-[180px] lg:min-h-[280px]'
                } ${
                  quizData[currentStep.key as keyof QuizData] === option.label
                    ? "border-pink-500 bg-pink-50 shadow-lg"
                    : "border-transparent bg-white hover:border-pink-200 hover:bg-pink-50/50 shadow-sm"
                }`}
              >
                <div className={`w-10 h-10 md:w-14 md:h-14 lg:w-16 lg:h-16 flex items-center justify-center rounded-full mb-2 md:mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300 ${
                  quizData[currentStep.key as keyof QuizData] === option.label ? 'editorial-gradient text-white' : option.color
                }`}>
                  {option.icon}
                </div>
                <span className="font-bold font-display text-xs md:text-sm lg:text-xl text-stone-900">{option.label}</span>
                {option.sub && <span className="text-[10px] md:text-xs lg:text-sm text-center text-stone-400 mt-1 md:mt-2 leading-relaxed hidden md:block">{option.sub}</span>}
                
                {quizData[currentStep.key as keyof QuizData] === option.label && (
                  <div className="absolute top-2 md:top-4 lg:top-6 right-2 md:right-4 lg:right-6">
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-pink-600 fill-white" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Action Area */}
          <div className="flex flex-col items-center gap-4 md:gap-6">
            <Button 
              onClick={handleQuizNext}
              disabled={!quizData[currentStep.key as keyof QuizData]}
              variant="none"
              className="editorial-gradient text-white px-8 md:px-12 lg:px-16 py-3 md:py-4 lg:py-6 rounded-full font-bold text-sm md:text-base lg:text-lg shadow-xl hover:scale-105 transition-transform duration-300 flex items-center gap-2 md:gap-3"
            >
              {quizStep === 5 ? 'See Gift Matches' : 'Next Step'}
              {quizStep === 5 ? <Sparkles className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" /> : <ArrowRight className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />}
            </Button>
            <button 
              onClick={handleQuizBack}
              className="text-stone-400 font-medium hover:text-pink-600 transition-colors text-xs md:text-sm flex items-center gap-2"
            >
              <ChevronLeft className="w-3 h-3 md:w-4 md:h-4" />
              Previous Question
            </button>
          </div>

          {/* Visual Decoration (Step 1) */}
          {quizStep === 1 && (
            <div className="mt-10 md:mt-20 lg:mt-32 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-16 items-center">
              <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl relative group h-48 md:h-64 lg:h-80">
                <img 
                  src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?auto=format&fit=crop&q=80&w=800" 
                  alt="Premium Gift Presentation" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 md:p-10">
                  <p className="text-white font-bold text-lg md:text-2xl mb-1">Curated with heart.</p>
                  <p className="text-white/80 text-xs md:text-sm">Every box tells a story of connection.</p>
                </div>
              </div>
              <div className="space-y-6 md:space-y-10">
                <div className="flex gap-4 md:gap-6">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 md:w-7 md:h-7 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base md:text-xl text-stone-900 mb-1 md:mb-2">Emotion-Driven Choice</h3>
                    <p className="text-stone-500 text-xs md:text-sm leading-relaxed">Our AI understands the nuances of human relationships to suggest items that resonate deeply.</p>
                  </div>
                </div>
                <div className="flex gap-4 md:gap-6">
                  <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-pink-50 flex items-center justify-center shrink-0">
                    <Edit3 className="w-5 h-5 md:w-7 md:h-7 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base md:text-xl text-stone-900 mb-1 md:mb-2">Bespoke Customization</h3>
                    <p className="text-stone-500 text-xs md:text-sm leading-relaxed">From calligraphy notes to premium wrapping textures, we handle every detail with artisan care.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Visual Decoration (Step 3) */}
          {quizStep === 3 && (
            <div className="mt-10 md:mt-20 lg:mt-32 relative w-full h-[250px] md:h-[350px] lg:h-[400px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=1200" 
                alt="Artistic gifting" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent flex items-end p-4 md:p-12">
                <div className="max-w-xl">
                  <h3 className="text-white text-xl md:text-3xl font-bold mb-2 md:mb-4">The Language of Gifting</h3>
                  <p className="text-white/80 text-sm md:text-lg leading-relaxed">
                    Every selection you make helps us weave a story that resonates deeply with your recipient.
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      );
    }

    // Default layout for other steps
    return (
      <motion.div 
        key={`quiz-step-${quizStep}`}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="max-w-2xl mx-auto py-12 px-4"
      >
        <ProgressBar current={quizStep} total={5} />
        
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4 text-stone-500 font-medium uppercase tracking-widest text-xs">
            {(currentStep as any).icon}
            <span>Step {quizStep} of 5</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900">{currentStep.title}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {(currentStep.options as string[]).map((option) => (
            <button
              key={option}
              onClick={() => updateQuizData(currentStep.key as keyof QuizData, option)}
              className={`p-6 rounded-2xl text-left transition-all border-2 ${
                quizData[currentStep.key as keyof QuizData] === option
                  ? "border-stone-900 bg-stone-900 text-white shadow-lg"
                  : "border-stone-100 bg-white text-stone-600 hover:border-stone-200 hover:bg-stone-50"
              }`}
            >
              <span className="text-lg font-medium">{option}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button 
            onClick={handleQuizBack}
            className="flex items-center gap-2 text-stone-500 hover:text-stone-900 font-medium transition-colors"
          >
            <ChevronLeft className="w-5 h-5" /> Back
          </button>
          <Button 
            onClick={handleQuizNext} 
            disabled={!quizData[currentStep.key as keyof QuizData]}
            className="px-8"
          >
            {quizStep === 5 ? "See Results" : "Continue"} <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>
    );
  };

  const renderResults = () => {
    const digitalGifts = [
      { id: "d1", name: "Spotify Premium", price: 10, description: "Ad-free music streaming with offline downloads and unlimited skips.", image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&q=80&w=400", bestSeller: true },
      { id: "d2", name: "Netflix Gift Card", price: 25, description: "Unlock endless entertainment with movies, shows, and exclusive originals.", image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=400" },
      { id: "d3", name: "Amazon Prime", price: 14, description: "Fast shipping, streaming movies, music, and exclusive deals.", image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&q=80&w=400" },
      { id: "d4", name: "Duolingo Plus", price: 12, description: "Learn languages with ad-free access and offline lessons.", image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=400" },
      { id: "d5", name: "Apple Music", price: 11, description: "90 million songs, exclusive releases, and spatial audio.", image: "https://images.unsplash.com/photo-1611339555312-e607c8352fd7?auto=format&fit=crop&q=80&w=400" },
      { id: "d6", name: "Headspace", price: 70, description: "Annual meditation and mindfulness subscription.", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400" },
      { id: "d7", name: "Disney+", price: 8, description: "Stream Disney, Marvel, Pixar, Star Wars, and National Geographic.", image: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?auto=format&fit=crop&q=80&w=400" },
      { id: "d8", name: "YouTube Premium", price: 14, description: "Ad-free videos, offline downloads, and YouTube Music included.", image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400" },
      { id: "d9", name: "Hulu", price: 8, description: "Stream live TV, original series, and on-demand favorites.", image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&q=80&w=400", bestSeller: true },
      { id: "d10", name: "Audible", price: 15, description: "Audiobooks and original podcasts, one credit per month.", image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=400" },
      { id: "d11", name: "Microsoft 365", price: 10, description: "Office apps, cloud storage, and premium features.", image: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&q=80&w=400" },
      { id: "d12", name: "Calm App", price: 70, description: "Sleep stories, meditation, and relaxation content.", image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=400" },
    ];

    const physicalGifts = {
      featured: { id: "p1", name: "Gourmet Chocolate Box", price: 35, description: "Handcrafted artisan chocolates in assorted flavors, beautifully packaged.", image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&q=80&w=400" },
      others: [
        { id: "p2", name: "Scented Candle Set", price: 28, description: "Luxury soy candles with essential oils in decorative holders.", image: "https://images.unsplash.com/photo-1602607434860-b5b2f7e0a2c2?auto=format&fit=crop&q=80&w=400" },
        { id: "p3", name: "Plush Teddy Bear", price: 22, description: "Ultra-soft cuddly bear, perfect for hugging and gifting.", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400" },
        { id: "p4", name: "Gourmet Coffee Kit", price: 40, description: "Premium coffee beans with elegant brewing accessories.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400" },
        { id: "p5", name: "Succulent Plant Set", price: 25, description: "Assorted low-maintenance succulents in geometric pots.", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=400" },
        { id: "p6", name: "Artisan Soap Set", price: 18, description: "Handmade natural soaps with botanical fragrances.", image: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&q=80&w=400" },
        { id: "p7", name: "Wine Gift Box", price: 55, description: "Premium wine selection with elegant packaging.", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=400" },
        { id: "p8", name: "Silk Eye Mask", price: 20, description: "Luxurious silk sleep mask for restful sleep.", image: "https://images.unsplash.com/photo-1520209759809-a9bcb6cb3241?auto=format&fit=crop&q=80&w=400" },
        { id: "p9", name: "Jigsaw Puzzle", price: 15, description: "Beautiful 1000-piece puzzle with stunning artwork.", image: "https://images.unsplash.com/photo-1494059980473-813e73ee784b?auto=format&fit=crop&q=80&w=400" },
        { id: "p10", name: "Gourmet Tea Set", price: 30, description: "Premium loose leaf teas from around the world.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400" },
        { id: "p11", name: "Bluetooth Speaker", price: 45, description: "Portable waterproof speaker with premium sound.", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400" },
        { id: "p12", name: "Cozy Blanket", price: 35, description: "Ultra-soft fleece blanket, perfect for relaxation.", image: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?auto=format&fit=crop&q=80&w=400" },
      ]
    };

    const experienceGifts = [
      { id: "e1", name: "Movie Ticket Pair", price: 30, description: "Two tickets to any standard screening at participating theaters.", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=400" },
      { id: "e2", name: "Spa Day Voucher", price: 120, description: "Full access to spa facilities with a relaxing massage session.", image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400" },
      { id: "e3", name: "Escape Room", price: 60, description: "Adventure puzzle experience for two at top-rated venues.", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400" },
      { id: "e4", name: "Cooking Class", price: 85, description: "Interactive cooking lesson with a professional chef.", image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400" },
      { id: "e5", name: "Bowling Night", price: 40, description: "Two hours of bowling with shoe rental included.", image: "https://images.unsplash.com/photo-1535136316710-87115f8e8c93?auto=format&fit=crop&q=80&w=400" },
      { id: "e6", name: "Wine Tasting", price: 75, description: "Guided wine tasting experience at local winery.", image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=400" },
      { id: "e7", name: "Concert Tickets", price: 150, description: "Two tickets to see your favorite artist live.", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=400" },
      { id: "e8", name: "Kayaking Adventure", price: 90, description: "Guided kayaking tour through scenic waterways.", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=400" },
    ];

    const handleSelectGift = (gift: any) => {
      setSelectedGift(gift);
      setPage('template');
    };

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-white pb-16 md:pb-32"
      >
        <div className="max-w-[1300px] mx-auto px-4 md:px-8 pt-6 md:pt-12">
          {/* Hero Header */}
          <div className="mb-6 md:mb-16 max-w-2xl text-center md:text-left">
            <h1 className="text-xl md:text-4xl font-bold text-stone-900 tracking-tight mb-2 md:mb-6 leading-tight">Your Curated Gift Results</h1>
            <p className="text-xs md:text-base text-stone-500 leading-relaxed">
              We've hand-selected these options based on your preferences.
            </p>
          </div>

          {/* Section 1: Digital Gifts */}
          <section className="mb-8 md:mb-32">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-4 md:mb-12">
              <div className="space-y-1 md:space-y-2 text-center md:text-left">
                <span className="text-pink-600 font-semibold tracking-widest text-[10px] uppercase">Instant Delivery</span>
                <h2 className="text-lg md:text-xl font-bold text-stone-900">Digital Gifts</h2>
              </div>
              <button className="text-pink-600 font-bold flex items-center gap-1 md:gap-2 hover:underline text-xs md:text-sm">
                View all <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8">
              {digitalGifts.map((gift) => (
                <motion.div 
                  key={gift.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-lg md:rounded-[2rem] overflow-hidden group border border-stone-100 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="aspect-square md:aspect-[4/3] overflow-hidden relative">
                    <img 
                      src={gift.image} 
                      alt={gift.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    {gift.bestSeller && (
                      <div className="absolute top-2 md:top-6 right-2 md:right-6 bg-white/90 backdrop-blur-md px-1.5 md:px-4 py-0.5 md:py-1.5 rounded-full text-[6px] md:text-[10px] font-bold text-pink-600 tracking-widest uppercase shadow-sm">
                        Best Seller
                      </div>
                    )}
                  </div>
                  <div className="p-2 md:p-8 space-y-2 md:space-y-6">
                    <div className="flex justify-between items-start gap-1 md:gap-4">
                      <h3 className="text-[10px] md:text-xl font-bold text-stone-900 leading-tight">{gift.name}</h3>
                      <span className="font-bold text-[10px] md:text-xl text-stone-900">${gift.price}</span>
                    </div>
                    <p className="text-[9px] md:text-sm text-stone-500 line-clamp-1 md:line-clamp-2 leading-relaxed hidden md:block">{gift.description}</p>
                    <Button 
                      onClick={() => handleSelectGift(gift)}
                      variant="none"
                      className="w-full py-1.5 md:py-4 rounded-full editorial-gradient text-white font-bold text-[9px] md:text-sm shadow-md md:shadow-lg shadow-pink-200 hover:scale-[0.98] transition-all active:scale-95"
                    >
                      Customize
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Section 2: Physical Gifts */}
          <section className="mb-8 md:mb-32 bg-stone-50/50 -mx-4 md:-mx-8 px-4 md:px-8 py-8 md:py-24 rounded-2xl md:rounded-[3rem]">
            <div className="max-w-[1300px] mx-auto">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-4 md:mb-12 space-y-1 md:space-y-2">
                <div className="text-center md:text-left">
                  <span className="text-purple-600 font-semibold tracking-widest text-[10px] uppercase">Ready to Gift</span>
                  <h2 className="text-lg md:text-xl font-bold text-stone-900">Physical Gifts</h2>
                </div>
                <button className="text-purple-600 font-bold flex items-center justify-center gap-1 md:gap-2 hover:underline text-xs md:text-sm">
                  View all <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-3 md:gap-10">
                {/* Featured Card */}
                <div className="col-span-2 md:col-span-2 lg:col-span-7 bg-white rounded-lg md:rounded-[2.5rem] overflow-hidden group shadow-sm border border-stone-100">
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="md:w-1/2 overflow-hidden h-[120px] md:h-auto">
                      <img 
                        src={physicalGifts.featured.image} 
                        alt={physicalGifts.featured.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                    <div className="md:w-1/2 p-3 md:p-12 flex flex-col justify-center space-y-2 md:space-y-8">
                      <h3 className="text-sm md:text-3xl font-bold text-stone-900 leading-tight">{physicalGifts.featured.name}</h3>
                      <p className="text-[10px] md:text-lg text-stone-500 line-clamp-2 md:line-clamp-none leading-relaxed">{physicalGifts.featured.description}</p>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 md:gap-6 pt-1 md:pt-4">
                        <span className="text-lg md:text-3xl font-bold text-stone-900">${physicalGifts.featured.price}</span>
                        <Button 
                          onClick={() => handleSelectGift(physicalGifts.featured)}
                          variant="none"
                          className="flex-1 py-1.5 md:py-4 rounded-full editorial-gradient text-white font-bold text-[9px] md:text-sm shadow-md md:shadow-lg shadow-pink-200"
                        >
                          Customize
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Side Cards */}
                <div className="col-span-2 md:col-span-1 lg:col-span-5 flex flex-col gap-3 md:gap-8">
                  {physicalGifts.others.map((gift) => (
                    <div key={gift.id} className="bg-white rounded-lg md:rounded-[2rem] p-2 md:p-6 flex gap-2 md:gap-6 group border border-stone-100 shadow-sm hover:shadow-md transition-all">
                      <div className="w-14 md:w-32 h-14 md:h-32 rounded-lg md:rounded-2xl overflow-hidden shrink-0 shadow-inner">
                        <img 
                          src={gift.image} 
                          alt={gift.name} 
                          className="w-full h-full object-cover group-hover:rotate-3 transition-transform duration-300" 
                        />
                      </div>
                      <div className="flex flex-col justify-between py-0.5 flex-grow">
                        <div className="space-y-0.5">
                          <h4 className="font-bold text-[10px] md:text-lg text-stone-900">{gift.name}</h4>
                          <p className="text-[8px] md:text-sm text-stone-500 line-clamp-1">{gift.description}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[10px] md:text-xl text-stone-900">${gift.price}</span>
                          <button 
                            onClick={() => handleSelectGift(gift)}
                            className="text-pink-600 font-bold text-[8px] md:text-sm border-b border-pink-100 hover:border-pink-500 transition-all"
                          >
                            Customize
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Experience Gifts */}
          <section className="mb-8 md:mb-32">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-4 md:mb-12 space-y-1 md:space-y-2">
              <div className="text-center md:text-left">
                <span className="text-blue-600 font-semibold tracking-widest text-[10px] uppercase">Create Memories</span>
                <h2 className="text-lg md:text-xl font-bold text-stone-900">Experience Gifts</h2>
              </div>
              <button className="text-blue-600 font-bold flex items-center justify-center gap-1 md:gap-2 hover:underline text-xs md:text-sm">
                View all <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-12">
              {experienceGifts.map((gift) => (
                <div key={gift.id} className="relative rounded-xl md:rounded-[2.5rem] overflow-hidden group h-[200px] md:h-[550px] shadow-xl">
                  <img 
                    src={gift.image} 
                    alt={gift.name} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-3 md:p-12 w-full flex flex-col gap-2 md:gap-6 text-white">
                    <div className="flex flex-col sm:flex-row justify-between items-end gap-2 md:gap-8">
                      <div className="max-w-xs space-y-1 md:space-y-3">
                        <h3 className="text-sm md:text-4xl font-bold leading-tight">{gift.name}</h3>
                        <p className="text-white/70 text-[9px] md:text-sm leading-relaxed line-clamp-1 md:line-clamp-none">{gift.description}</p>
                      </div>
                      <div className="text-right space-y-1 md:space-y-6">
                        <p className="text-lg md:text-4xl font-bold tracking-tighter">${gift.price}</p>
                        <Button 
                          onClick={() => handleSelectGift(gift)}
                          variant="none"
                          className="px-4 md:px-10 py-1.5 md:py-4 rounded-full bg-white text-pink-600 font-bold text-[9px] md:text-sm hover:bg-pink-50 transition-colors shadow-lg md:shadow-xl"
                        >
                          Customize
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Upsell Banner */}
          <section className="editorial-gradient text-white rounded-2xl md:rounded-[3rem] p-8 md:p-16 lg:p-24 relative overflow-hidden shadow-2xl shadow-pink-200">
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-12">
              <div className="max-w-xl text-center lg:text-left space-y-4 md:space-y-6">
                <h2 className="text-xl md:text-3xl font-bold text-white leading-tight">Still looking for the perfect match?</h2>
                <p className="text-pink-100 text-sm md:text-base font-medium">Our Gifting Concierge can help you craft a truly unique experience.</p>
              </div>
              <Button 
                variant="none"
                className="px-8 md:px-12 py-3 md:py-6 bg-white text-pink-600 rounded-full font-bold text-sm md:text-xl hover:bg-pink-50 transition-all scale-100 active:scale-95 shadow-2xl"
              >
                Contact Our Concierge
              </Button>
            </div>
            {/* Decorative circles */}
            <div className="absolute -top-16 -right-16 md:-top-24 md:-right-24 w-48 md:w-96 h-48 md:h-96 bg-white/10 rounded-full blur-2xl md:blur-3xl" />
            <div className="absolute -bottom-16 -left-16 md:-bottom-24 md:-left-24 w-48 md:w-96 h-48 md:h-96 bg-black/10 rounded-full blur-2xl md:blur-3xl" />
          </section>
        </div>
      </motion.div>
    );
  };

  const renderTemplate = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-stone-50/50"
    >
      <main className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 md:py-8 flex flex-col lg:flex-row gap-4 md:gap-8 h-auto lg:h-[calc(100vh-120px)]">
        {/* Left Panel: Choose Template */}
        <aside className="w-full lg:w-80 flex flex-col gap-4 md:gap-6 shrink-0 overflow-y-auto pr-2 custom-scrollbar lg:order-1 order-2">
          <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm border border-stone-100">
            <h2 className="text-base md:text-lg font-bold font-display text-stone-900 mb-4 md:mb-6 tracking-tight">Choose Template</h2>
            <div className="flex lg:flex-col gap-3 md:space-y-6 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  className={`group relative flex-shrink-0 lg:flex-shrink flex flex-col items-start gap-2 md:gap-3 p-2 md:p-4 rounded-xl md:rounded-2xl border-2 transition-all duration-300 ${
                    selectedTemplate.id === template.id 
                      ? "border-pink-500 bg-pink-50/50" 
                      : "border-transparent bg-stone-50 hover:bg-stone-100"
                  }`}
                >
                  <div className="w-20 md:w-full h-16 md:h-32 rounded-lg md:rounded-xl overflow-hidden shadow-inner relative">
                    <img 
                      src={template.image || "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=400"} 
                      alt={template.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    {selectedTemplate.id === template.id && (
                      <div className="absolute top-2 md:top-3 right-2 md:right-3 editorial-gradient text-white text-[8px] md:text-[10px] font-bold px-1.5 md:px-2 py-0.5 md:py-1 rounded-full tracking-widest uppercase shadow-lg">
                        Active
                      </div>
                    )}
                  </div>
                  <span className={`font-bold font-display text-xs md:text-sm ${selectedTemplate.id === template.id ? 'text-pink-600' : 'text-stone-600'}`}>
                    {template.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Center Panel: Preview Canvas */}
        <section className="flex-grow flex flex-col gap-4 md:gap-6 min-w-0 lg:order-2 order-1">
          <div className="relative flex-grow bg-stone-100/50 rounded-2xl md:rounded-3xl canvas-bg flex items-center justify-center p-4 md:p-12 overflow-hidden border border-stone-200">
            {/* Preview Label */}
            <div className="absolute top-4 md:top-8 left-4 md:left-8 flex items-center gap-2 bg-white/80 backdrop-blur-md px-3 md:px-5 py-1.5 md:py-2.5 rounded-full shadow-sm border border-white/50">
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-pink-600" />
              <span className="text-[8px] md:text-[10px] font-bold tracking-widest text-stone-900 uppercase">Preview View</span>
            </div>

            {/* Main Preview */}
            <div className="relative w-full max-w-xl aspect-square bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden p-1 md:p-2 group border border-white/20">
              <div className={`absolute inset-0 ${selectedTemplate.color} opacity-20 transition-colors duration-700`} />
              <img 
                src={selectedGift?.image || "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800"} 
                alt="Gift Preview" 
                className="w-full h-full object-cover rounded-xl md:rounded-2xl shadow-inner" 
              />
              {/* Customization Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-4 md:p-12">
                <div className="bg-white/40 backdrop-blur-md p-4 md:p-8 rounded-xl md:rounded-2xl border border-white/60 shadow-xl text-center max-w-[140px] md:max-w-xs">
                  <p className="text-base md:text-2xl font-bold font-display text-pink-600 tracking-tight leading-tight uppercase">
                    Happy Birthday,<br/>Sarah
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Tools */}
            <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 md:gap-6 bg-white/90 backdrop-blur-md shadow-xl px-4 md:px-8 py-2 md:py-4 rounded-full border border-white/50">
              <button className="text-stone-400 hover:text-pink-600 transition-colors"><RotateCcw className="w-4 h-4 md:w-5 md:h-5" /></button>
              <div className="w-px h-4 md:h-5 bg-stone-200" />
              <button className="text-stone-400 hover:text-pink-600 transition-colors"><ZoomIn className="w-4 h-4 md:w-5 md:h-5" /></button>
              <button className="text-stone-400 hover:text-pink-600 transition-colors"><ZoomOut className="w-4 h-4 md:w-5 md:h-5" /></button>
              <div className="w-px h-4 md:h-5 bg-stone-200" />
              <button className="text-stone-400 hover:text-pink-600 transition-colors"><RotateCw className="w-4 h-4 md:w-5 md:h-5" /></button>
            </div>
          </div>
        </section>

        {/* Right Panel: Studio Tools */}
        <aside className="w-full lg:w-80 flex flex-col gap-4 md:gap-6 shrink-0 overflow-y-auto custom-scrollbar lg:order-3 order-3">
          <div className="bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl shadow-sm border border-stone-100 flex flex-col h-full">
            <h2 className="text-base md:text-lg font-bold font-display text-stone-900 mb-4 md:mb-6 tracking-tight">Studio Tools</h2>
            
            <div className="space-y-3 md:space-y-4 mb-8 md:mb-12">
              <button className="w-full flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl md:rounded-2xl bg-stone-50 hover:bg-pink-50 transition-all group">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full editorial-gradient flex items-center justify-center text-white shadow-lg shadow-pink-200 group-hover:scale-110 transition-transform">
                  <Type className="w-4 h-4 md:w-6 md:h-6" />
                </div>
                <span className="font-bold text-sm md:text-base text-stone-900">Add Text</span>
              </button>
              
              <button className="w-full flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl md:rounded-2xl bg-stone-50 hover:bg-purple-50 transition-all group">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-200 group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-4 h-4 md:w-6 md:h-6" />
                </div>
                <span className="font-bold text-sm md:text-base text-stone-900">Upload Image</span>
              </button>
              
              <button className="w-full flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl md:rounded-2xl bg-stone-50 hover:bg-blue-50 transition-all group">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
                  <Palette className="w-4 h-4 md:w-6 md:h-6" />
                </div>
                <span className="font-bold text-sm md:text-base text-stone-900">Change Theme</span>
              </button>
            </div>

            {/* Text Properties */}
            <div className="pt-4 md:pt-8 border-t border-stone-100 mb-4 md:mb-8">
              <h3 className="text-[10px] font-semibold text-stone-500 uppercase tracking-[0.2em] mb-4 md:mb-6">Text Properties</h3>
              <div className="space-y-4 md:space-y-6">
                <div>
                  <label className="text-xs font-semibold text-stone-700 mb-2 md:mb-3 block">Font Family</label>
                  <div className="relative">
                    <select className="w-full bg-stone-50 border-none rounded-lg md:rounded-xl py-2 md:py-3 px-3 md:px-4 text-xs md:text-sm font-medium focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 appearance-none cursor-pointer">
                      <option>Plus Jakarta Sans</option>
                      <option>Manrope</option>
                      <option>Playfair Display</option>
                    </select>
                    <ChevronRight className="w-3 h-3 md:w-4 md:h-4 text-stone-400 absolute right-3 md:right-4 top-1/2 -translate-y-1/2 rotate-90 pointer-events-none" />
                  </div>
                </div>
                
                <div className="flex gap-2 md:gap-3">
                  <button className="flex-1 h-10 md:h-12 rounded-lg md:rounded-xl bg-stone-50 hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-center">
                    <Bold className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                  <button className="flex-1 h-10 md:h-12 rounded-lg md:rounded-xl bg-stone-50 hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-center">
                    <Italic className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                  <button className="flex-1 h-10 md:h-12 rounded-lg md:rounded-xl bg-stone-50 hover:bg-pink-50 hover:text-pink-600 transition-colors flex items-center justify-center">
                    <AlignCenter className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Final Action */}
            <div className="mt-auto pt-4 md:pt-8">
              <Button 
                onClick={() => setPage('summary')} 
                variant="none"
                className="w-full py-3 md:py-5 rounded-full editorial-gradient text-white font-bold text-sm md:text-lg shadow-xl shadow-pink-200 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 md:gap-3"
              >
                Preview Gift
                <ArrowRight className="w-4 h-4 md:w-6 md:h-6" />
              </Button>
            </div>
          </div>
        </aside>
      </main>
    </motion.div>
  );

  const renderSummary = () => {
    const studioFee = 15;
    const totalPrice = (selectedGift?.price || 0) + studioFee;

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-white pb-16 md:pb-32"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 md:pt-16">
          {/* Hero Section */}
          <div className="mb-8 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-pink-50 text-pink-600 px-3 md:px-4 py-1 md:py-1.5 rounded-full text-[10px] font-bold mb-4 md:mb-6 tracking-widest uppercase border border-pink-100">
              <CheckCircle className="w-3 h-3" /> Custom Studio Preview
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-stone-900 leading-tight mb-3 md:mb-4 tracking-tight">
              Your Masterpiece, <span className="text-pink-600 italic">Perfected</span>.
            </h1>
            <p className="text-sm md:text-base text-stone-500 max-w-2xl leading-relaxed">
              Review your selection and custom details before we begin the curation process.
            </p>
          </div>

          {/* Main Preview Card */}
          <div className="relative w-full aspect-[4/3] md:aspect-[21/9] rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl mb-10 md:mb-20 group">
            <img 
              src={selectedGift?.image || "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=1200"} 
              alt="Gift Preview" 
              className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 md:bottom-12 left-4 md:left-12 right-4 md:right-12 flex flex-col md:flex-row justify-between items-end gap-3 md:gap-0">
              <div>
                <span className="text-white/70 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-1 md:mb-2 block">Selected Gift Set</span>
                <h2 className="text-xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight">{selectedGift?.name} Collection</h2>
              </div>
              <button className="bg-white/20 backdrop-blur-md text-white px-4 md:px-8 py-2 md:py-3.5 rounded-full border border-white/30 font-bold hover:bg-white/30 transition-all text-xs md:text-sm">
                View Contents
              </button>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-start">
            {/* Left Column: Your Selection */}
            <div className="lg:col-span-7">
              <div className="bg-stone-50/50 rounded-2xl md:rounded-[2.5rem] p-4 md:p-10 border border-stone-100">
                <div className="flex items-center justify-between mb-4 md:mb-8 pb-4 md:pb-6 border-b border-stone-200/50">
                  <h3 className="text-base md:text-lg font-bold text-stone-900 tracking-tight">Your Selection</h3>
                  <button 
                    onClick={() => setPage('template')}
                    className="text-pink-600 font-bold text-xs md:text-sm flex items-center gap-1 md:gap-2 hover:underline underline-offset-4"
                  >
                    <Edit3 className="w-3 h-3 md:w-4 md:h-4" /> Edit Details
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-6 md:mb-10">
                  <div className="space-y-1 md:space-y-2">
                    <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest">Template Style</span>
                    <p className="text-base md:text-lg font-bold text-stone-900">{selectedTemplate.name}</p>
                  </div>
                  <div className="space-y-1 md:space-y-2">
                    <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest">Delivery Method</span>
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 md:w-5 md:h-5 text-pink-600" />
                      <p className="text-base md:text-lg font-bold text-stone-900">Physical (Premium)</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 md:space-y-4 mb-6 md:mb-10">
                  <span className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest">Custom Message</span>
                  <div className="bg-white p-4 md:p-8 rounded-xl md:rounded-3xl italic text-sm md:text-lg text-stone-600 leading-relaxed shadow-sm border border-stone-100 relative">
                    "To my dearest Sarah, thank you for being the constant light in my life. May this gift bring a smile to your face as big as the one you give me every single day. Happy Anniversary!"
                  </div>
                </div>

                <div className="flex items-center gap-3 md:gap-4">
                  <div className="flex -space-x-2 md:-space-x-3">
                    {[
                      "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=100",
                      "https://images.unsplash.com/photo-1549007994-cb92cfd7d47d?auto=format&fit=crop&q=80&w=100",
                      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&q=80&w=100"
                    ].map((img, i) => (
                      <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white overflow-hidden shadow-sm">
                        <img src={img} className="w-full h-full object-cover" alt="Item" />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs md:text-sm font-medium text-stone-400">+ 4 other luxury items</span>
                </div>
              </div>
            </div>

            {/* Right Column: Summary Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="bg-white rounded-2xl md:rounded-[2.5rem] p-4 md:p-10 shadow-2xl shadow-stone-200/30 border border-stone-100">
                <h3 className="text-base md:text-lg font-bold text-stone-900 mb-4 md:mb-6 tracking-tight">Summary</h3>
                
                <div className="space-y-4 md:space-y-6 mb-6 md:mb-8">
                  <div className="flex justify-between items-center text-stone-500">
                    <span className="font-medium text-sm md:text-base">{selectedGift?.name} Box</span>
                    <span className="font-bold text-stone-900">${selectedGift?.price}.00</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-500">
                    <span className="font-medium text-sm md:text-base">Customization & Studio Fee</span>
                    <span className="font-bold text-stone-900">${studioFee}.00</span>
                  </div>
                  <div className="flex justify-between items-center text-stone-500">
                    <span className="font-medium text-sm md:text-base">Premium Shipping</span>
                    <span className="text-pink-600 font-bold">FREE</span>
                  </div>
                </div>

                <div className="h-px bg-stone-100 mb-6 md:mb-8" />

                <div className="flex justify-between items-end mb-6 md:mb-8">
                  <div>
                    <p className="text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-1 md:mb-2">Total Amount</p>
                    <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-stone-900 tracking-tighter">${totalPrice}.00</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-pink-600 uppercase tracking-widest mb-1">Arriving By</p>
                    <p className="text-xs md:text-sm font-bold text-stone-900">Oct 24, 2024</p>
                  </div>
                </div>

                <div className="p-3 md:p-4 bg-pink-50/50 rounded-xl md:rounded-2xl flex gap-3 md:gap-4 border border-pink-100/50">
                  <Leaf className="w-4 h-4 md:w-5 md:h-5 text-pink-600 shrink-0" />
                  <p className="text-xs text-stone-500 leading-relaxed">
                    <span className="font-bold text-stone-900">Sustainability Match:</span> This selection uses 100% biodegradable packaging and carbon-neutral shipping.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA Section */}
          <div className="mt-12 md:mt-24 flex flex-col items-center gap-6 md:gap-10">
            <Button 
              onClick={() => setPage('shipping')}
              variant="none"
              className="px-8 md:px-12 lg:px-20 py-3 md:py-4 lg:py-6 rounded-full editorial-gradient text-white font-bold text-sm md:text-base lg:text-xl shadow-2xl shadow-pink-200 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2 md:gap-3 lg:gap-4"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
            </Button>

            <div className="flex flex-wrap justify-center gap-4 md:gap-12 text-stone-400">
              <div className="flex items-center gap-2 md:gap-3">
                <ShieldCheck className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Secure Payment</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <RotateCcw className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Easy Modification</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <Headphones className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">24/7 Gifting Support</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderShipping = () => {
    const studioFee = 15;
    const subtotal = selectedGift?.price || 0;
    const total = subtotal + studioFee;

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-stone-50/30 pb-16 md:pb-32"
      >
        <div className="max-w-[1300px] mx-auto px-4 md:px-8 pt-8 md:pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12 items-start">
            {/* Left Column: Shipping & Payment */}
            <div className="lg:col-span-7 space-y-6 md:space-y-12">
              {/* Shipping Information */}
              <section className="bg-white p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] shadow-sm border border-stone-100">
                <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-10">
                  <div className="w-10 md:w-12 h-10 md:h-12 rounded-xl md:rounded-2xl bg-pink-50 flex items-center justify-center">
                    <Truck className="w-5 md:w-6 h-5 md:h-6 text-pink-600" />
                  </div>
                  <h2 className="text-base md:text-xl font-bold text-stone-900 tracking-tight">Shipping Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-semibold text-stone-700 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl p-3 md:p-5 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 placeholder:text-stone-400 text-sm md:text-base"
                      placeholder="Enter your full name"
                      value={shippingInfo.fullName}
                      onChange={(e) => setShippingInfo({...shippingInfo, fullName: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-semibold text-stone-700 ml-1">Shipping Address</label>
                    <input 
                      type="text" 
                      className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl p-3 md:p-5 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 placeholder:text-stone-400 text-sm md:text-base"
                      placeholder="Street address, apartment, suite"
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-stone-700 ml-1">City</label>
                    <input 
                      type="text" 
                      className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl p-3 md:p-5 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 placeholder:text-stone-400 text-sm md:text-base"
                      placeholder="City"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-stone-700 ml-1">Postal Code</label>
                    <input 
                      type="text" 
                      className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl p-3 md:p-5 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 placeholder:text-stone-400 text-sm md:text-base"
                      placeholder="Zip code"
                      value={shippingInfo.zipCode}
                      onChange={(e) => setShippingInfo({...shippingInfo, zipCode: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-semibold text-stone-700 ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl p-3 md:p-5 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 placeholder:text-stone-400 text-sm md:text-base"
                      placeholder="+92 XXX XXXXXXX"
                      value={shippingInfo.phone}
                      onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section className="bg-white p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] shadow-sm border border-stone-100">
                <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-10">
                  <div className="w-10 md:w-12 h-10 md:h-12 rounded-xl md:rounded-2xl bg-pink-50 flex items-center justify-center">
                    <Banknote className="w-5 md:w-6 h-5 md:h-6 text-pink-600" />
                  </div>
                  <h2 className="text-base md:text-xl font-bold text-stone-900 tracking-tight">Payment Method</h2>
                </div>

                <div className="space-y-3 md:space-y-4">
                  {/* Card Option */}
                  <div 
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 md:p-6 rounded-xl md:rounded-3xl border-2 transition-all cursor-pointer ${
                      paymentMethod === 'card' 
                        ? "border-pink-500 bg-pink-50/30" 
                        : "border-stone-100 bg-stone-50/50 hover:bg-stone-50"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-4 md:mb-8">
                      <div className="flex items-center gap-3 md:gap-4">
                        <CreditCard className={`w-5 md:w-6 h-5 md:h-6 ${paymentMethod === 'card' ? 'text-pink-600' : 'text-stone-400'}`} />
                        <span className="font-bold text-sm md:text-lg text-stone-900">Credit/Debit Card</span>
                      </div>
                      <div className={`w-5 md:w-6 h-5 md:h-6 rounded-full border-3 md:border-4 transition-all ${
                        paymentMethod === 'card' ? 'border-pink-600 bg-white' : 'border-stone-200 bg-white'
                      }`} />
                    </div>
                    
                    {paymentMethod === 'card' && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6"
                      >
                        <div className="md:col-span-2 space-y-2">
                          <label className="text-[10px] font-semibold uppercase tracking-widest text-stone-500">Card Number</label>
                          <input 
                            className="w-full bg-white border-none rounded-lg md:rounded-xl p-3 md:p-4 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 text-sm md:text-base" 
                            placeholder="XXXX XXXX XXXX XXXX" 
                            type="text"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-semibold uppercase tracking-widest text-stone-500">Expiry</label>
                          <input 
                            className="w-full bg-white border-none rounded-lg md:rounded-xl p-3 md:p-4 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 text-sm md:text-base" 
                            placeholder="MM/YY" 
                            type="text"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-semibold uppercase tracking-widest text-stone-500">CVV</label>
                          <input 
                            className="w-full bg-white border-none rounded-lg md:rounded-xl p-3 md:p-4 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-stone-900 text-sm md:text-base" 
                            placeholder="***" 
                            type="password"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Cash Option */}
                  <div 
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 md:p-6 rounded-xl md:rounded-3xl border-2 transition-all cursor-pointer flex justify-between items-center ${
                      paymentMethod === 'cod' 
                        ? "border-pink-500 bg-pink-50/30" 
                        : "border-stone-100 bg-stone-50/50 hover:bg-stone-50"
                    }`}
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <Banknote className={`w-5 md:w-6 h-5 md:h-6 ${paymentMethod === 'cod' ? 'text-pink-600' : 'text-stone-400'}`} />
                      <span className="font-bold text-sm md:text-lg text-stone-900">Cash on Delivery</span>
                    </div>
                    <div className={`w-5 md:w-6 h-5 md:h-6 rounded-full border-3 md:border-4 transition-all ${
                      paymentMethod === 'cod' ? 'border-pink-600 bg-white' : 'border-stone-200 bg-white'
                    }`} />
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="bg-white p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] shadow-2xl shadow-stone-200/30 border border-stone-100">
                <h2 className="text-base md:text-lg font-bold text-stone-900 mb-4 md:mb-6 tracking-tight">Order Summary</h2>
                
                {/* Item Detail */}
                <div className="flex gap-4 md:gap-6 mb-6 md:mb-10">
                  <div className="w-16 md:w-24 h-16 md:h-24 rounded-xl md:rounded-2xl overflow-hidden shadow-inner shrink-0">
                    <img 
                      src={selectedGift?.image || "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=400"} 
                      alt={selectedGift?.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="font-bold text-sm md:text-lg text-stone-900 leading-tight">{selectedGift?.name} Collection</h3>
                    <p className="text-xs md:text-sm text-stone-400 mt-1 italic">The Curated Collection</p>
                    <p className="text-pink-600 font-bold mt-1 md:mt-2">${subtotal}.00</p>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-6 md:mb-10">
                  <div className="flex gap-2 md:gap-3">
                    <input 
                      className="flex-grow bg-stone-50 border-none rounded-lg md:rounded-xl p-3 md:p-4 focus:ring-2 focus:ring-pink-500/20 focus:ring-pink-500/20 transition-all outline-none text-xs md:text-sm" 
                      placeholder="Promo Code" 
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <button className="px-4 md:px-8 py-3 md:py-4 bg-stone-100 rounded-lg md:rounded-xl font-bold text-xs md:text-sm hover:bg-stone-200 transition-colors">Apply</button>
                  </div>
                </div>

                {/* Breakdown */}
                <div className="space-y-3 md:space-y-4 border-t border-stone-100 pt-6 md:pt-10 mb-6 md:mb-10">
                  <div className="flex justify-between text-stone-500">
                    <span className="font-medium text-sm md:text-base">Subtotal</span>
                    <span className="font-bold text-stone-900">${subtotal}.00</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span className="font-medium text-sm md:text-base">Customization Fee</span>
                    <span className="font-bold text-stone-900">${studioFee}.00</span>
                  </div>
                  <div className="flex justify-between text-stone-500">
                    <span className="font-medium text-sm md:text-base">Shipping</span>
                    <span className="text-green-600 font-bold">Free</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 md:pt-6 border-t border-stone-100">
                    <span className="text-lg md:text-2xl font-bold text-stone-900">Total</span>
                    <span className="text-xl md:text-3xl font-bold text-pink-600">${total}.00</span>
                  </div>
                </div>

                {/* CTA */}
                <div className="text-center space-y-4 md:space-y-6">
                  <Button 
                    onClick={() => setPage('success')}
                    variant="none"
                    className="w-full py-3 md:py-6 rounded-full editorial-gradient text-white font-bold text-sm md:text-xl shadow-xl shadow-pink-200 hover:scale-[0.98] transition-all active:scale-95"
                  >
                    Place Order
                  </Button>
                  <div className="flex items-center justify-center gap-2 text-[10px] md:text-xs text-stone-400 font-medium">
                    <Lock className="w-3 h-3" />
                    Secure payment powered by Giftly
                  </div>
                </div>
              </div>

              {/* Emotional Touches */}
              <div className="mt-6 md:mt-10 px-4 md:px-6 flex gap-3 md:gap-4 items-center opacity-70">
                <Smile className="w-5 md:w-6 h-5 md:h-6 text-pink-600 shrink-0" />
                <p className="text-xs md:text-sm italic font-medium text-stone-500">
                  "Your thoughtful gift is about to begin its journey to make someone's day special."
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderSuccess = () => {
    const orderNumber = "#GF-88429";
    const expectedDate = "Oct 22";

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-stone-50/30 pb-16 md:pb-32"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-8 pt-8 md:pt-16">
          {/* Hero Section */}
          <section className="text-center mb-8 md:mb-16">
            <div className="inline-flex items-center justify-center w-14 md:w-20 h-14 md:h-20 rounded-full bg-pink-50 mb-4 md:mb-8">
              <Truck className="w-7 md:w-10 h-7 md:h-10 text-pink-600" />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-stone-900 tracking-tight mb-3 md:mb-4">Your gift is on the way!</h1>
            <p className="text-sm md:text-lg text-stone-500 max-w-lg mx-auto leading-relaxed">
              Your thoughtful choice is being prepared with love and care.
            </p>
            <div className="mt-4 md:mt-8">
              <span className="px-4 md:px-6 py-1.5 md:py-2 rounded-full bg-stone-100 text-stone-600 font-bold text-[10px] md:text-xs tracking-widest uppercase">
                Order Number: {orderNumber}
              </span>
            </div>
          </section>

          {/* Tracking Timeline Card */}
          <div className="bg-white rounded-2xl md:rounded-[2.5rem] p-4 md:p-12 shadow-sm border border-stone-100 mb-8 md:mb-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 editorial-gradient" />
            <h2 className="text-base md:text-xl font-bold text-stone-900 mb-6 md:mb-12 flex items-center gap-2 md:gap-3">
              <TrendingUp className="w-4 md:w-5 h-4 md:h-5 text-pink-600" />
              Tracking Timeline
            </h2>

            <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8">
              {/* Progress Line (Desktop) */}
              <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-stone-100 z-0">
                <div className="h-full editorial-gradient w-2/3" />
              </div>

              {/* Stage 1 */}
              <div className="relative z-10 flex md:flex-col items-center md:items-center gap-2 md:gap-4 text-left md:text-center w-full md:w-auto">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full editorial-gradient flex items-center justify-center text-white shadow-lg ring-3 md:ring-4 ring-white">
                  <CheckCircle className="w-5 md:w-6 h-5 md:h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm md:text-base text-stone-900">Order Placed</p>
                  <p className="text-[10px] md:text-xs text-stone-400">Oct 18, 2024</p>
                </div>
              </div>

              {/* Stage 2 */}
              <div className="relative z-10 flex md:flex-col items-center md:items-center gap-2 md:gap-4 text-left md:text-center w-full md:w-auto">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full editorial-gradient flex items-center justify-center text-white shadow-lg ring-3 md:ring-4 ring-white">
                  <CheckCircle className="w-5 md:w-6 h-5 md:h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm md:text-base text-stone-900">Processing</p>
                  <p className="text-[10px] md:text-xs text-stone-400">Oct 19, 2024</p>
                </div>
              </div>

              {/* Stage 3 (Current) */}
              <div className="relative z-10 flex md:flex-col items-center md:items-center gap-2 md:gap-4 text-left md:text-center w-full md:w-auto">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full editorial-gradient flex items-center justify-center text-white shadow-lg ring-4 md:ring-8 ring-pink-50">
                  <Truck className="w-5 md:w-6 h-5 md:h-6 animate-pulse" />
                </div>
                <div>
                  <p className="font-bold text-sm md:text-base text-pink-600">Shipped</p>
                  <p className="text-[10px] md:text-xs text-pink-500 font-medium">Expected: {expectedDate}</p>
                </div>
              </div>

              {/* Stage 4 */}
              <div className="relative z-10 flex md:flex-col items-center md:items-center gap-2 md:gap-4 text-left md:text-center w-full md:w-auto opacity-40">
                <div className="w-10 md:w-12 h-10 md:h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 ring-3 md:ring-4 ring-white">
                  <Sparkles className="w-5 md:w-6 h-5 md:h-6" />
                </div>
                <div>
                  <p className="font-bold text-sm md:text-base text-stone-900">Delivered</p>
                  <p className="text-[10px] md:text-xs text-stone-400">Pending</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Details Grid */}
          <div className="grid md:grid-cols-5 gap-4 md:gap-8 items-stretch">
            {/* Product Card */}
            <div className="md:col-span-3 bg-white rounded-2xl md:rounded-[2.5rem] p-4 md:p-8 shadow-sm border border-stone-100 flex flex-col md:flex-row gap-4 md:gap-8 items-center">
              <div className="w-full md:w-32 lg:w-40 h-32 md:h-32 lg:h-40 rounded-xl md:rounded-2xl overflow-hidden flex-shrink-0">
                <img 
                  src={selectedGift?.image || "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=400"} 
                  alt={selectedGift?.name} 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="flex-grow">
                <h3 className="text-lg md:text-2xl font-bold text-stone-900 mb-1 md:mb-2 tracking-tight">{selectedGift?.name} Collection</h3>
                <p className="text-stone-500 text-xs md:text-sm mb-3 md:mb-4 leading-relaxed">A curated selection of artisanal scents and textiles designed for the discerning home.</p>
                <div className="flex items-center gap-2 md:gap-4">
                  <div className="flex -space-x-1 md:-space-x-2">
                    <div className="w-6 md:w-8 h-6 md:h-8 rounded-full border-2 border-white bg-blue-100" />
                    <div className="w-6 md:w-8 h-6 md:h-8 rounded-full border-2 border-white bg-pink-100" />
                  </div>
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Personalized Gift</span>
                </div>
              </div>
            </div>

            {/* Delivery Info Card */}
            <div className="md:col-span-2 bg-blue-50/30 rounded-2xl md:rounded-[2.5rem] p-4 md:p-8 shadow-sm border border-blue-100/50 flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-3 md:mb-4">Delivery Address</h4>
                <p className="text-stone-900 text-xs md:text-sm font-medium leading-relaxed">
                  {shippingInfo.fullName || "Sarah Jenkins"}<br/>
                  {shippingInfo.address || "1224 Primrose Lane, Suite 405"}<br/>
                  {shippingInfo.city || "Nashville"}, {shippingInfo.zipCode || "TN 37203"}
                </p>
              </div>
              <div className="mt-4 md:mt-8 pt-4 md:pt-6 border-t border-blue-100">
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-1">Expected By</p>
                <p className="text-2xl md:text-4xl font-black text-pink-600 tracking-tighter">{expectedDate}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 md:mt-16 flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4">
            <Button 
              onClick={() => setPage('shipping')}
              variant="none"
              className="px-6 md:px-10 py-3 md:py-4 rounded-full editorial-gradient text-white font-bold text-sm md:text-base shadow-xl shadow-pink-200 hover:scale-[1.02] transition-all active:scale-95"
            >
              Modify Delivery Details
            </Button>
            <Button 
              variant="none"
              className="px-6 md:px-10 py-3 md:py-4 bg-stone-100 text-pink-600 font-bold rounded-full hover:bg-stone-200 transition-all text-sm md:text-base"
            >
              Contact Support
            </Button>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderGiftIdeas = () => {
    const trendingGifts = [
      { id: "t1", name: "The Minimalist Timepiece", price: 249, category: "Essential Luxury", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400" },
      { id: "t2", name: "Midnight Jasmine Candle", price: 48, category: "Aroma Therapy", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=400" },
      { id: "t3", name: "Hand-Glazed Ceramic Set", price: 92, category: "Home & Living", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=400" },
      { id: "t4", name: "Silk Dreams Lounge Kit", price: 135, category: "Wellness", image: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&q=80&w=400" },
    ];

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-stone-50"
      >
        {/* Hero Section */}
        <section className="pt-6 md:pt-12 px-4 md:px-8 max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl md:rounded-[3rem] bg-gradient-to-br from-pink-100 via-blue-100 to-stone-100 h-[300px] md:h-[500px] flex items-center px-6 md:px-16 border border-white/50 shadow-sm">
            <div className="max-w-xl z-10">
              <span className="bg-white/50 backdrop-blur-md px-3 md:px-4 py-1 rounded-full text-pink-600 font-bold text-[8px] md:text-[10px] tracking-widest uppercase mb-3 md:mb-6 inline-block">Curated Just For You</span>
              <h1 className="text-2xl md:text-4xl font-bold text-stone-900 leading-[1.1] mb-3 md:mb-6">Discovery meets <br/>thoughtfulness.</h1>
              <p className="text-sm md:text-lg text-stone-500 leading-relaxed mb-4 md:mb-10">Welcome back. We've handpicked these selections for you.</p>
              <Button onClick={() => setPage('quiz')} className="editorial-gradient text-white text-xs md:text-lg py-2 md:py-4 px-5 md:px-10">
                Start Curating <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Button>
            </div>
            <div className="absolute right-[-10%] md:right-[-5%] top-[10%] w-1/2 h-[80%] flex rotate-3 hidden lg:flex">
              <div className="w-full h-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-[8px] md:border-[12px] border-white/30">
                <img 
                  src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800" 
                  alt="Curated Gift" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Trending Now */}
        <section className="mt-12 md:mt-24 px-4 md:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 md:mb-12">
            <div>
              <h2 className="text-lg md:text-xl font-bold text-stone-900">Trending Now</h2>
              <p className="text-stone-500 mt-1 md:mt-2 text-sm md:text-lg">The pieces everyone is falling in love with.</p>
            </div>
            <button className="text-pink-600 font-bold flex items-center gap-1 hover:underline text-xs md:text-sm">
              View all trends <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
            {trendingGifts.map((gift) => (
              <motion.div 
                key={gift.id}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-xl md:rounded-[2rem] overflow-hidden shadow-sm border border-stone-100 transition-all duration-500 hover:shadow-xl"
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img src={gift.image} alt={gift.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <button className="absolute top-3 md:top-4 right-3 md:right-4 bg-white/80 backdrop-blur-md p-1.5 md:p-2 rounded-full text-stone-400 hover:text-pink-600 transition-colors">
                    <Heart className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
                <div className="p-3 md:p-8">
                  <span className="text-[8px] md:text-[10px] font-bold text-pink-600 uppercase tracking-widest mb-1 md:mb-2 block">{gift.category}</span>
                  <h3 className="text-sm md:text-xl font-bold text-stone-900 mb-3 md:mb-6">{gift.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-base md:text-2xl font-bold text-stone-900">${gift.price}</span>
                    <button className="bg-stone-50 hover:bg-stone-900 hover:text-white transition-all px-3 md:px-5 py-1.5 md:py-2 rounded-full text-[10px] md:text-xs font-bold">View</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Seasonal Favorites */}
        <section className="mt-12 md:mt-24 mb-12 md:mb-24 px-4 md:px-8 max-w-7xl mx-auto">
          <h2 className="text-lg md:text-xl font-bold text-stone-900 mb-4 md:mb-8">Seasonal Favorites</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
            <div className="relative group h-[300px] md:h-[500px] rounded-2xl md:rounded-[3rem] overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1605806616949-1e87b487fc2f?auto=format&fit=crop&q=80&w=800" 
                alt="Autumn" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent flex flex-col justify-end p-6 md:p-12">
                <span className="text-pink-400 font-bold text-[10px] md:text-xs uppercase tracking-widest mb-2 md:mb-4">Limited Edition</span>
                <h3 className="text-2xl md:text-5xl font-bold text-white mb-2 md:mb-6">Autumn Warmth</h3>
                <p className="text-stone-300 text-xs md:text-lg mb-3 md:mb-8 max-w-sm">Capture the essence of the season with our curated collection.</p>
                <Button className="bg-white text-stone-900 hover:bg-stone-100 border-none px-4 md:px-8 text-xs md:text-base py-2 md:py-3 w-fit">Explore</Button>
              </div>
            </div>

            <div className="relative group h-[300px] md:h-[500px] rounded-2xl md:rounded-[3rem] overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1544273677-c433136021d4?auto=format&fit=crop&q=80&w=800" 
                alt="Holiday" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent flex flex-col justify-end p-6 md:p-12">
                <span className="text-blue-300 font-bold text-[10px] md:text-xs uppercase tracking-widest mb-2 md:mb-4">Coming Soon</span>
                <h3 className="text-2xl md:text-5xl font-bold text-white mb-2 md:mb-6">Holiday Magic</h3>
                <p className="text-stone-300 text-xs md:text-lg mb-3 md:mb-8 max-w-sm">Be the first to see our festive arrivals.</p>
                <Button className="bg-blue-500 text-white hover:bg-blue-600 border-none px-4 md:px-8 text-xs md:text-base py-2 md:py-3 w-fit">Get Notified</Button>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    );
  };

  const renderReminders = () => {
    const reminders = [
      { id: 1, name: "Dad's Birthday", date: "April 12th", daysLeft: 22, type: "birthday", icon: Cake, color: "bg-blue-50 text-blue-600" },
      { id: 2, name: "Wedding Anniversary", date: "May 30th", daysLeft: 70, type: "anniversary", icon: Heart, color: "bg-pink-50 text-pink-600" },
      { id: 3, name: "Mia's Graduation", date: "June 15th", daysLeft: 86, type: "graduation", icon: School, color: "bg-stone-100 text-stone-600" },
    ];

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-stone-50 py-10 md:py-20 px-4 md:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <header className="mb-8 md:mb-16">
            <h1 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2 md:mb-4">Your Gift Registry & Reminders</h1>
            <p className="text-sm md:text-lg text-stone-500 max-w-2xl leading-relaxed">
              Stay thoughtful with our digital curator. We track the dates so you can focus on the sentiment.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-5 space-y-4 md:space-y-8">
              {/* Alert Card */}
              <div className="relative overflow-hidden p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] bg-pink-50 border border-pink-100 shadow-sm">
                <div className="relative z-10 flex flex-col gap-4 md:gap-6">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-8 md:w-10 h-8 md:h-10 editorial-gradient text-white rounded-full flex items-center justify-center">
                      <Bell className="w-4 md:w-5 h-4 md:h-5" />
                    </div>
                    <span className="uppercase tracking-widest text-[8px] md:text-[10px] font-bold text-pink-600">Approaching Soon</span>
                  </div>
                  <div>
                    <h2 className="text-xl md:text-3xl font-bold text-stone-900 mb-1 md:mb-2">Mom's birthday in 3 days</h2>
                    <p className="text-xs md:text-sm text-stone-500">March 24th • 60th Diamond Jubilee</p>
                  </div>
                  <Button className="w-fit px-5 md:px-8 py-2 md:py-3 editorial-gradient text-white text-xs md:text-sm">
                    Find a Gift <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
                  </Button>
                </div>
              </div>

              {/* Add Form */}
              <div className="bg-white p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-stone-100 shadow-sm">
                <div className="mb-4 md:mb-8">
                  <h3 className="text-base md:text-xl font-bold text-stone-900">Add Important Date</h3>
                  <p className="text-xs md:text-sm text-stone-500">Keep your circle feeling special.</p>
                </div>
                <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-2 ml-1">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 focus:ring-2 focus:ring-pink-500/20 transition-all outline-none text-sm" 
                      placeholder="e.g. Sarah Jenkins"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                    <div>
                      <label className="block text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-2 ml-1">Date</label>
                      <input 
                        type="date" 
                        className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 focus:ring-2 focus:ring-pink-500/20 transition-all outline-none text-sm" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-2 ml-1">Occasion</label>
                      <select className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 focus:ring-2 focus:ring-pink-500/20 transition-all outline-none appearance-none text-sm">
                        <option>Birthday</option>
                        <option>Anniversary</option>
                        <option>Graduation</option>
                      </select>
                    </div>
                  </div>
                  <Button variant="secondary" className="w-full py-3 md:py-4 text-stone-900 font-bold text-sm">
                    Save Reminder
                  </Button>
                </form>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-7">
              <div className="bg-stone-100/50 p-4 md:p-10 rounded-2xl md:rounded-[3rem] min-h-[400px] md:min-h-[600px]">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6 md:mb-10">
                  <div>
                    <h2 className="text-base md:text-xl font-bold text-stone-900">My Reminders</h2>
                    <p className="text-xs md:text-sm text-stone-500">A curated list of your upcoming celebrations.</p>
                  </div>
                  <div className="flex gap-2 md:gap-3">
                    <button className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-white flex items-center justify-center text-stone-400 hover:text-stone-900 shadow-sm transition-colors">
                      <Filter className="w-4 md:w-5 h-4 md:h-5" />
                    </button>
                    <button className="w-8 md:w-10 h-8 md:h-10 rounded-full bg-white flex items-center justify-center text-stone-400 hover:text-stone-900 shadow-sm transition-colors">
                      <SortAsc className="w-4 md:w-5 h-4 md:h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                  {reminders.map((reminder) => (
                    <motion.div 
                      key={reminder.id}
                      whileHover={{ y: -4 }}
                      className="bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl group shadow-sm border border-stone-100"
                    >
                      <div className="flex justify-between items-start mb-4 md:mb-6">
                        <div className={`w-10 md:w-12 h-10 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center ${reminder.color}`}>
                          <reminder.icon className="w-5 md:w-6 h-5 md:h-6" />
                        </div>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-1.5 md:p-2 text-stone-400 hover:text-stone-900"><Edit3 className="w-3 md:w-4 h-3 md:h-4" /></button>
                          <button className="p-1.5 md:p-2 text-stone-400 hover:text-red-500"><Trash2 className="w-3 md:w-4 h-3 md:h-4" /></button>
                        </div>
                      </div>
                      <h4 className="text-sm md:text-xl font-bold text-stone-900 mb-1">{reminder.name}</h4>
                      <p className="text-xs md:text-sm text-stone-500 font-medium mb-4 md:mb-6">{reminder.date}</p>
                      <div className="pt-4 md:pt-6 border-t border-stone-50 flex justify-between items-center">
                        <span className={`text-[8px] md:text-[10px] font-bold uppercase tracking-widest ${reminder.color.split(' ')[1]}`}>
                          In {reminder.daysLeft} Days
                        </span>
                        <ArrowRight className="w-3 md:w-4 h-3 md:h-4 text-stone-300 group-hover:text-stone-900 transition-colors" />
                      </div>
                    </motion.div>
                  ))}
                  
                  <div className="border-2 border-dashed border-stone-200 p-4 md:p-8 rounded-2xl md:rounded-3xl flex flex-col items-center justify-center text-stone-400 hover:bg-white hover:border-pink-500/50 hover:text-pink-600 transition-all cursor-pointer group">
                    <PlusCircle className="w-8 md:w-10 h-8 md:h-10 mb-2 md:mb-3 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-xs md:text-sm">Add Another</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Banner */}
          <section className="mt-12 md:mt-24 relative rounded-2xl md:rounded-[3rem] overflow-hidden min-h-[250px] md:min-h-[400px] flex items-center bg-stone-900">
            <div className="absolute inset-0 opacity-20">
              <img 
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=1200" 
                alt="Gifts" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-transparent" />
            </div>
            <div className="relative z-10 w-full lg:w-3/5 p-6 md:p-16">
              <h2 className="text-xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3 md:mb-6">Never miss a moment to show you care.</h2>
              <p className="text-sm md:text-lg text-stone-400 mb-4 md:mb-10 leading-relaxed">
                Giftly's Reminder System syncs with our Marketplace to suggest curated gifts.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
                <Button className="px-6 md:px-10 py-2 md:py-4 bg-white text-stone-900 hover:bg-stone-100 border-none text-sm md:text-base">Sync Calendar</Button>
                <Button variant="outline" className="px-6 md:px-10 py-2 md:py-4 border-stone-700 text-white hover:bg-stone-800 text-sm md:text-base">Explore Marketplace</Button>
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    );
  };

  const renderVendors = () => {
    const recentOrders = [
      { id: "#GF-9921", product: "Midnight Bloom Set", customer: "Sarah Jenkins", amount: 124, status: "Processing", image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=100" },
      { id: "#GF-9918", product: "Earth-Tone Mug", customer: "Marcus Thorne", amount: 42.50, status: "Shipped", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=100" },
      { id: "#GF-9915", product: "Lavender Mist Candle", customer: "Emily Watson", amount: 38, status: "Delivered", image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=100" },
    ];

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-stone-50 flex"
      >
        {/* Sidebar */}
        <aside className="w-72 bg-white border-r border-stone-100 p-8 hidden lg:flex flex-col sticky top-20 h-[calc(100vh-5rem)]">
          <div className="mb-10">
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-semibold mb-1">Vendor Portal</p>
            <h3 className="text-sm font-bold text-pink-600">The Curator</h3>
          </div>

          <nav className="space-y-1 flex-1">
            {[
              { icon: LayoutDashboard, label: 'Dashboard', active: true },
              { icon: BarChart3, label: 'Analytics' },
              { icon: ShoppingBag, label: 'Orders' },
              { icon: Package, label: 'Inventory' },
              { icon: CreditCard, label: 'Payouts' },
            ].map((item) => (
              <button 
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-full text-sm font-medium transition-all ${
                  item.active 
                    ? 'bg-pink-50 text-pink-600' 
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-8 space-y-4">
            <Button className="w-full editorial-gradient text-white py-3 text-sm">
              Add New Product
            </Button>
            <div className="pt-4 border-t border-stone-100">
              <button className="flex items-center gap-3 px-4 py-2 text-sm text-stone-400 hover:text-stone-900 transition-colors w-full">
                <HelpCircle className="w-4 h-4" /> Help Center
              </button>
              <button className="flex items-center gap-3 px-4 py-2 text-sm text-stone-400 hover:text-stone-900 transition-colors w-full">
                <LogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 lg:p-12">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-6 mb-8 md:mb-12">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-stone-900 mb-1 md:mb-2">Welcome back, Artisan</h1>
              <p className="text-sm md:text-base text-stone-500 font-medium">Your curation is making someone's day special today.</p>
            </div>
            <div className="bg-white border border-stone-100 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-[10px] md:text-xs font-bold text-stone-400 flex items-center gap-1 md:gap-2">
              <Calendar className="w-3 h-3 md:w-4 md:h-4" /> OCT 24 - OCT 31
            </div>
          </header>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12">
            <div className="lg:col-span-2 bg-white p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-stone-100 shadow-sm relative overflow-hidden flex flex-col justify-between min-h-[200px] md:min-h-[300px]">
              <div className="relative z-10">
                <p className="text-xs md:text-sm font-bold text-stone-400 mb-1">Total Revenue</p>
                <h2 className="text-3xl md:text-6xl font-bold text-stone-900 tracking-tight">$14,280.00</h2>
                <div className="flex items-center gap-1 md:gap-2 text-green-600 font-bold text-xs md:text-sm mt-1 md:mt-2">
                  <TrendingUp className="w-3 h-3 md:w-4 md:h-4" /> +12.4% from last month
                </div>
              </div>
              
              {/* Simple Chart Placeholder */}
              <div className="flex items-end gap-1 md:gap-2 h-12 md:h-24 mt-4 md:mt-8">
                {[40, 60, 45, 80, 55, 100, 85].map((h, i) => (
                  <div 
                    key={i} 
                    className={`flex-1 rounded-t-lg md:rounded-t-xl transition-all duration-500 ${i === 5 ? 'bg-pink-500' : 'bg-pink-100'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div className="bg-white p-4 md:p-8 rounded-2xl md:rounded-[2rem] border border-stone-100 shadow-sm">
                <p className="text-xs md:text-sm font-bold text-stone-400 mb-1">Monthly Sales</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl md:text-4xl font-bold text-stone-900">248</h3>
                  <span className="text-[10px] md:text-xs font-bold text-blue-500">Units</span>
                </div>
              </div>
              <div className="bg-blue-50 p-4 md:p-8 rounded-2xl md:rounded-[2rem] border border-blue-100 shadow-sm">
                <p className="text-xs md:text-sm font-bold text-blue-600 mb-1">Active Orders</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-2xl md:text-4xl font-bold text-stone-900">12</h3>
                  <span className="text-[10px] md:text-xs font-bold text-blue-600">Awaiting</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="mb-8 md:mb-12">
            <div className="flex justify-between items-center mb-4 md:mb-6">
              <h2 className="text-base md:text-lg font-bold">Recent Orders</h2>
              <button className="text-xs md:text-sm font-bold text-pink-600 hover:underline">View All</button>
            </div>
            <div className="bg-white rounded-2xl md:rounded-[2rem] border border-stone-100 shadow-sm overflow-hidden">
              {/* Mobile: Card View */}
              <div className="lg:hidden divide-y divide-stone-50">
                {recentOrders.map((order) => (
                  <div key={order.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={order.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-bold text-stone-900 text-sm">{order.product}</p>
                        <p className="text-xs text-stone-500">{order.customer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-stone-900 text-sm">${order.amount.toFixed(2)}</p>
                      <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-wider ${
                        order.status === 'Processing' ? 'bg-amber-50 text-amber-600' :
                        order.status === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                        'bg-green-50 text-green-600'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop: Table View */}
              <table className="w-full text-left border-collapse hidden lg:table">
                <thead>
                  <tr className="bg-stone-50 text-stone-400 text-xs font-bold uppercase tracking-widest">
                    <th className="px-8 py-5">Order ID</th>
                    <th className="px-6 py-5">Product</th>
                    <th className="px-6 py-5">Customer</th>
                    <th className="px-6 py-5">Amount</th>
                    <th className="px-6 py-5">Status</th>
                    <th className="px-8 py-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-t border-stone-50 hover:bg-stone-50/50 transition-colors">
                      <td className="px-8 py-6 font-bold text-stone-900">{order.id}</td>
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <img src={order.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                          <span className="font-medium text-stone-900">{order.product}</span>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-stone-600">{order.customer}</td>
                      <td className="px-6 py-6 font-bold text-stone-900">${order.amount.toFixed(2)}</td>
                      <td className="px-6 py-6">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          order.status === 'Processing' ? 'bg-amber-50 text-amber-600' :
                          order.status === 'Shipped' ? 'bg-blue-50 text-blue-600' :
                          'bg-green-50 text-green-600'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="text-stone-400 hover:text-stone-900">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Upload & Tip */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-12">
            <div>
              <h2 className="text-base md:text-lg font-bold mb-4 md:mb-6">Quick Upload</h2>
              <div className="bg-white p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-stone-100 shadow-sm">
                <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-2 ml-1">Product Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 focus:ring-2 focus:ring-pink-500/20 transition-all outline-none text-sm" 
                      placeholder="e.g. Handcrafted Oak Platter"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                    <div>
                      <label className="block text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-2 ml-1">Category</label>
                      <select className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 focus:ring-2 focus:ring-pink-500/20 transition-all outline-none appearance-none text-sm">
                        <option>Home Decor</option>
                        <option>Kitchenware</option>
                        <option>Personalized Gifts</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-2 ml-1">Price ($)</label>
                      <input 
                        type="number" 
                        className="w-full bg-stone-50 border-none rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 focus:ring-2 focus:ring-pink-500/20 transition-all outline-none text-sm" 
                        placeholder="45.00"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-stone-500 uppercase tracking-widest mb-2 ml-1">Product Image</label>
                    <div className="border-2 border-dashed border-stone-100 rounded-2xl md:rounded-3xl p-6 md:p-10 text-center flex flex-col items-center justify-center gap-2 md:gap-3 bg-stone-50 hover:bg-pink-50/50 transition-colors cursor-pointer group">
                      <div className="w-10 md:w-12 h-10 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                        <Plus className="w-5 md:w-6 h-5 md:h-6 text-stone-400 group-hover:text-pink-600" />
                      </div>
                      <p className="text-xs md:text-sm font-medium text-stone-500">Drop images here or <span className="text-pink-600 font-bold">browse</span></p>
                      <p className="text-[10px] text-stone-400">PNG, JPG up to 10MB</p>
                    </div>
                  </div>
                  <Button className="w-full editorial-gradient text-white py-3 md:py-4 text-sm md:text-base">
                    List Product Now
                  </Button>
                </form>
              </div>
            </div>

            <div className="lg:pt-0">
              <div className="bg-blue-50 p-6 md:p-12 rounded-2xl md:rounded-[2.5rem] relative overflow-hidden h-full border border-blue-100">
                <div className="relative z-10">
                  <span className="inline-block px-3 md:px-4 py-1 bg-white/50 backdrop-blur-sm rounded-full text-[8px] md:text-[10px] font-bold tracking-widest uppercase text-blue-600 mb-4 md:mb-8">Curator's Tip</span>
                  <h3 className="text-lg md:text-2xl font-bold text-stone-900 leading-tight mb-3 md:mb-6">Gifting is an <br/>Emotional Journey</h3>
                  <p className="text-stone-600 leading-relaxed mb-4 md:mb-10 text-sm md:text-lg">
                    Items with at least 3 lifestyle photos convert 40% better on Giftly.
                  </p>
                  <button className="text-xs md:text-sm font-bold text-stone-900 flex items-center gap-1 md:gap-2 hover:gap-2 md:gap-4 transition-all">
                    Read more tips <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
                <div className="absolute bottom-0 right-0 w-32 md:w-64 h-32 md:h-64 -mr-8 md:-mr-16 -mb-8 md:-mb-16 opacity-10">
                  <Package className="w-full h-full text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </motion.div>
    );
  };

  const renderMarketplace = () => {
    const categories = ["Home & Living", "Personal Care", "Gourmet Treats", "Experiences"];
    const marketplaceGifts = [
      {
        id: "m1",
        name: "Organic Sculpted Mug",
        price: 42,
        category: "Home & Living",
        vendor: "Atelier Luna",
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "m2",
        name: "Midnight Mist Decanter",
        price: 128,
        category: "Gourmet",
        vendor: "Glassworks Collective",
        image: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "m3",
        name: "Velvet Rose Ritual Set",
        price: 85,
        category: "Personal Care",
        vendor: "Flora Apothecary",
        image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "m4",
        name: "Fireside Linen Throw",
        price: 165,
        category: "Home & Living",
        vendor: "Weave & Willow",
        image: "https://images.unsplash.com/photo-1446071103084-c257b5f70672?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "m5",
        name: "Truffle Discovery Box",
        price: 55,
        category: "Gourmet",
        vendor: "Cacao Artisans",
        image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&q=80&w=400"
      },
      {
        id: "m6",
        name: "Morning Ember Candle",
        price: 34,
        category: "Home & Living",
        vendor: "Lumos Scent Studio",
        image: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&q=80&w=400"
      }
    ];

    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-stone-50"
      >
        {/* Marketplace Hero */}
        <div className="bg-pink-50 py-10 md:py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-6 md:gap-12">
            <div className="md:w-1/2 order-2 md:order-1">
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-stone-900 leading-tight">
                Artisan Goods, <br/><span className="text-pink-600 italic font-serif">Curated</span> for You.
              </h1>
              <p className="text-sm md:text-base text-stone-600 mb-4 md:mb-6 max-w-md">
                Discover a world of thoughtful treasures from independent creators.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
                <Button className="editorial-gradient text-white text-sm md:text-base py-2 md:py-3 px-4 md:px-6">Explore Collection</Button>
                <Button variant="secondary" className="text-sm md:text-base py-2 md:py-3 px-4 md:px-6">Become a Vendor</Button>
              </div>
            </div>
            <div className="md:w-1/2 relative order-1 md:order-2">
              <div className="aspect-[4/3] md:aspect-[4/5] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl rotate-2 md:rotate-3 scale-100 md:scale-105">
                <img 
                  src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800" 
                  alt="Curated Gift" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 -left-3 md:-bottom-6 md:-left-6 bg-white p-3 md:p-6 rounded-xl md:rounded-2xl shadow-xl max-w-[160px] md:max-w-[200px] -rotate-3 md:-rotate-6 border border-stone-100">
                <p className="font-bold text-pink-600 text-[10px] md:text-xs uppercase tracking-widest mb-1">Featured Artist</p>
                <p className="text-stone-900 font-medium italic text-xs md:text-sm">"Gifting is an art form of the soul."</p>
              </div>
            </div>
          </div>
        </div>

        {/* Marketplace Content */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-20 flex flex-col md:flex-row gap-6 md:gap-12">
          {/* Sidebar */}
          <aside className="w-full md:w-64 space-y-6 md:space-y-10 order-2 md:order-1">
            <div className="bg-stone-900 p-4 md:p-8 rounded-2xl md:rounded-3xl text-white relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="font-bold text-base md:text-xl mb-2 md:mb-3">Sell on Giftly</h3>
                <p className="text-xs md:text-sm mb-4 md:mb-6 opacity-80">Reach thousands of curated shoppers.</p>
                <Button variant="secondary" className="w-full py-2 text-xs md:text-sm">Open Shop</Button>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-base md:text-lg mb-4 md:mb-6 flex items-center gap-2">
                <Package className="w-4 md:w-5 h-4 md:h-5 text-pink-600" /> Category
              </h4>
              <div className="space-y-3 md:space-y-4">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-2 md:gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 md:w-5 md:h-5 rounded border-stone-200 text-pink-600 focus:ring-2 focus:ring-pink-500/20" />
                    <span className="font-medium text-xs md:text-sm text-stone-600 group-hover:text-stone-900 transition-colors">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-base md:text-lg mb-4 md:mb-6 flex items-center gap-2">
                <DollarSign className="w-4 md:w-5 h-4 md:h-5 text-pink-600" /> Price Range
              </h4>
              <input type="range" className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-pink-600" />
              <div className="flex justify-between mt-2 md:mt-4 text-[10px] md:text-xs font-bold text-stone-400 uppercase tracking-wider">
                <span>$0</span>
                <span>$1,000+</span>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1 order-1 md:order-2">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 md:mb-10">
              <h2 className="text-base md:text-lg font-bold">Curated Collection <span className="text-stone-400 text-sm font-normal ml-2">(428 items)</span></h2>
              <select className="bg-white border border-stone-200 rounded-full px-4 md:px-6 py-2 text-xs md:text-sm font-medium focus:ring-2 focus:ring-pink-500/20 outline-none w-full sm:w-auto">
                <option>Newest Arrivals</option>
                <option>Price: Low to High</option>
                <option>Curator's Choice</option>
              </select>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
              {marketplaceGifts.map((gift) => (
                <motion.div 
                  key={gift.id}
                  whileHover={{ y: -8 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-square rounded-xl md:rounded-2xl overflow-hidden mb-3 md:5 bg-white shadow-sm border border-stone-100 transition-all duration-500 group-hover:shadow-xl">
                    <img 
                      src={gift.image} 
                      alt={gift.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs font-bold text-pink-600 uppercase tracking-widest mb-1">{gift.category}</p>
                    <h3 className="font-bold text-sm md:text-lg text-stone-900 mb-1 group-hover:text-pink-600 transition-colors">{gift.name}</h3>
                    <p className="text-xs md:text-sm text-stone-500 mb-2 md:mb-3">by {gift.vendor}</p>
                    <p className="font-bold text-base md:text-xl text-stone-900">${gift.price}.00</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Meet the Makers */}
        <section className="bg-white py-12 md:py-24 border-t border-stone-100">
          <div className="max-w-6xl mx-auto px-4 md:px-8">
            <div className="text-center mb-8 md:mb-16">
              <h2 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">Meet the Makers</h2>
              <p className="text-stone-500 max-w-2xl mx-auto text-sm md:text-base">Discover the incredible human stories behind the products we love.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
              <div className="relative group overflow-hidden rounded-2xl md:rounded-3xl aspect-[4/3] md:aspect-[16/9]">
                <img 
                  src="https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&q=80&w=800" 
                  alt="Maker" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 md:p-10">
                  <p className="text-pink-400 font-bold tracking-widest text-[10px] md:text-sm uppercase mb-1 md:mb-2">Featured Story</p>
                  <h3 className="text-white text-xl md:text-3xl font-bold mb-2 md:mb-4">The Art of Imperfection</h3>
                  <p className="text-white/80 max-w-sm mb-3 md:mb-6 text-xs md:text-base">How Elena Rossi turned a hobby into a world-renowned ceramics studio.</p>
                  <button className="text-white font-bold flex items-center gap-1 md:gap-2 hover:translate-x-2 transition-transform text-xs md:text-sm">
                    Read Interview <ArrowRight className="w-3 h-3 md:w-5 md:h-5" />
                  </button>
                </div>
              </div>

              <div className="bg-stone-50 p-6 md:p-12 rounded-2xl md:rounded-3xl flex flex-col justify-center border border-stone-100">
                <h4 className="text-xl md:text-3xl font-bold mb-3 md:mb-4 text-stone-900">Join the Community</h4>
                <p className="text-stone-600 mb-4 md:mb-8 leading-relaxed text-sm md:text-lg">
                  We support local creators with fair platform fees and dedicated marketing support.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-6">
                  <Button className="editorial-gradient text-white text-sm md:text-base py-2 md:py-3 px-4 md:px-8">Start Selling</Button>
                  <button className="text-stone-900 font-bold border-b-2 border-pink-600 hover:border-pink-700 transition-all text-sm">Vendor Guidelines</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl shadow-sm sticky top-0 z-50 border-b border-stone-100">
        <nav className="max-w-[1400px] mx-auto flex justify-between items-center px-4 md:px-8 py-3 md:py-4">
          <div className="flex items-center gap-4 md:gap-8">
            <span 
              className="text-xl md:text-2xl font-black text-pink-600 tracking-tighter cursor-pointer" 
              onClick={() => { setPage('home'); setMobileMenuOpen(false); }}
            >
              Giftly
            </span>
            <div className="hidden lg:flex gap-6">
              <button onClick={() => setPage('home')} className={`text-sm font-medium transition-all duration-300 ${page === 'home' ? 'text-pink-600 font-semibold border-b-2 border-pink-600 pb-1' : 'text-stone-500 hover:text-pink-600'}`}>Home</button>
              <button onClick={() => setPage('quiz')} className={`text-sm font-medium transition-all duration-300 ${page === 'quiz' ? 'text-pink-600 font-semibold border-b-2 border-pink-600 pb-1' : 'text-stone-500 hover:text-pink-600'}`}>Start Journey</button>
              <button onClick={() => setPage('gift-ideas')} className={`text-sm font-medium transition-all duration-300 ${page === 'gift-ideas' ? 'text-pink-600 font-semibold border-b-2 border-pink-600 pb-1' : 'text-stone-500 hover:text-pink-600'}`}>Gift Ideas</button>
              <button onClick={() => setPage('marketplace')} className={`text-sm font-medium transition-all duration-300 ${page === 'marketplace' ? 'text-pink-600 font-semibold border-b-2 border-pink-600 pb-1' : 'text-stone-500 hover:text-pink-600'}`}>Marketplace</button>
              <button onClick={() => setPage('vendors')} className={`text-sm font-medium transition-all duration-300 ${page === 'vendors' ? 'text-pink-600 font-semibold border-b-2 border-pink-600 pb-1' : 'text-stone-500 hover:text-pink-600'}`}>Vendors</button>
              <button onClick={() => setPage('reminders')} className={`text-sm font-medium transition-all duration-300 ${page === 'reminders' ? 'text-pink-600 font-semibold border-b-2 border-pink-600 pb-1' : 'text-stone-500 hover:text-pink-600'}`}>Reminders</button>
            </div>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden lg:flex items-center bg-stone-50 px-4 py-2 rounded-full border border-stone-100">
              <Search className="text-stone-400 w-4 h-4" />
              <input 
                className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-stone-400" 
                placeholder="Search templates..." 
                type="text"
              />
            </div>
            <button className="p-2 text-stone-500 hover:text-pink-600 transition-all duration-300">
              <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button className="p-2 text-pink-600 transition-all duration-300">
              <User className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-stone-500 hover:text-pink-600 transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-100">
            <div className="px-4 py-4 space-y-2">
              <button 
                onClick={() => { setPage('home'); setMobileMenuOpen(false); }} 
                className={`block w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-all ${page === 'home' ? 'text-pink-600 bg-pink-50' : 'text-stone-600 hover:bg-stone-50'}`}
              >
                Home
              </button>
              <button 
                onClick={() => { setPage('quiz'); setMobileMenuOpen(false); }} 
                className={`block w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-all ${page === 'quiz' ? 'text-pink-600 bg-pink-50' : 'text-stone-600 hover:bg-stone-50'}`}
              >
                Start Journey
              </button>
              <button 
                onClick={() => { setPage('gift-ideas'); setMobileMenuOpen(false); }} 
                className={`block w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-all ${page === 'gift-ideas' ? 'text-pink-600 bg-pink-50' : 'text-stone-600 hover:bg-stone-50'}`}
              >
                Gift Ideas
              </button>
              <button 
                onClick={() => { setPage('marketplace'); setMobileMenuOpen(false); }} 
                className={`block w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-all ${page === 'marketplace' ? 'text-pink-600 bg-pink-50' : 'text-stone-600 hover:bg-stone-50'}`}
              >
                Marketplace
              </button>
              <button 
                onClick={() => { setPage('vendors'); setMobileMenuOpen(false); }} 
                className={`block w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-all ${page === 'vendors' ? 'text-pink-600 bg-pink-50' : 'text-stone-600 hover:bg-stone-50'}`}
              >
                Vendors
              </button>
              <button 
                onClick={() => { setPage('reminders'); setMobileMenuOpen(false); }} 
                className={`block w-full text-left py-2 px-3 rounded-lg text-sm font-medium transition-all ${page === 'reminders' ? 'text-pink-600 bg-pink-50' : 'text-stone-600 hover:bg-stone-50'}`}
              >
                Reminders
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {page === 'home' && renderHome()}
          {page === 'quiz' && renderQuiz()}
          {page === 'results' && renderResults()}
          {page === 'template' && renderTemplate()}
          {page === 'summary' && renderSummary()}
          {page === 'shipping' && renderShipping()}
          {page === 'success' && renderSuccess()}
          {page === 'marketplace' && renderMarketplace()}
          {page === 'vendors' && renderVendors()}
          {page === 'reminders' && renderReminders()}
          {page === 'gift-ideas' && renderGiftIdeas()}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-stone-50 rounded-t-[2rem] md:rounded-t-[3rem] mt-12 md:mt-20 border-t border-stone-100">
        <div className="max-w-[1300px] mx-auto px-4 md:px-8 py-10 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-sm leading-relaxed">
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="text-lg md:text-xl font-bold text-stone-900">Giftly</div>
            <p className="text-stone-500 max-w-xs">
              © 2024 Giftly. The Digital Curator. Reimagining the art of giving through thoughtful technology and emotional storytelling.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8">
            <div className="flex flex-col gap-3 md:gap-4">
              <h4 className="font-bold text-stone-900">Platform</h4>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Digital</a>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Physical</a>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Experiences</a>
            </div>
            <div className="flex flex-col gap-3 md:gap-4">
              <h4 className="font-bold text-stone-900">Explore</h4>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">About Us</a>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Gift Guides</a>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Privacy Policy</a>
            </div>
            <div className="flex flex-col gap-3 md:gap-4">
              <h4 className="font-bold text-stone-900">Connect</h4>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Contact</a>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Instagram</a>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Pinterest</a>
            </div>
            <div className="flex flex-col gap-3 md:gap-4">
              <h4 className="font-bold text-stone-900">Help</h4>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">Support</a>
              <a className="text-stone-500 hover:text-pink-600 transition-colors" href="#">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
