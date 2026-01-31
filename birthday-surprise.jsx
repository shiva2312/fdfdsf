import React, { useState, useEffect, useRef } from 'react';

// Floating Hearts Background Component
const FloatingHearts = () => {
  const hearts = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 8,
    size: 10 + Math.random() * 20,
    opacity: 0.3 + Math.random() * 0.4
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-float-up"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity
          }}
        >
          💕
        </div>
      ))}
    </div>
  );
};

// Sparkle Effect Component
const Sparkles = () => {
  const [sparkles, setSparkles] = useState([]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const newSparkle = {
        id: Date.now(),
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 4 + Math.random() * 8
      };
      setSparkles(prev => [...prev.slice(-20), newSparkle]);
    }, 300);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="absolute animate-sparkle"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            width: sparkle.size,
            height: sparkle.size
          }}
        >
          ✨
        </div>
      ))}
    </div>
  );
};

// Envelope Component for Love Letter
const LoveEnvelope = ({ isOpen, onClick, children }) => {
  return (
    <div 
      className={`relative cursor-pointer transition-all duration-700 ${isOpen ? 'scale-110' : 'hover:scale-105'}`}
      onClick={onClick}
    >
      <div className={`relative bg-gradient-to-br from-rose-200 to-pink-300 rounded-lg shadow-2xl transition-all duration-700 ${isOpen ? 'h-auto' : 'h-48'}`}
           style={{ width: '320px', minHeight: isOpen ? '400px' : '200px' }}>
        {/* Envelope Flap */}
        <div 
          className={`absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-rose-300 to-pink-400 transition-all duration-700 origin-top ${isOpen ? 'rotate-x-180 -translate-y-24' : ''}`}
          style={{
            clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
            transformStyle: 'preserve-3d',
            transform: isOpen ? 'rotateX(180deg) translateY(-96px)' : 'rotateX(0deg)'
          }}
        />
        {/* Heart Seal */}
        {!isOpen && (
          <div className="absolute top-12 left-1/2 -translate-x-1/2 text-4xl animate-pulse z-10">
            💝
          </div>
        )}
        {/* Letter Content */}
        <div className={`p-6 pt-8 transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
          {children}
        </div>
        {!isOpen && (
          <p className="absolute bottom-4 left-0 right-0 text-center text-rose-600 font-medium animate-bounce">
            Click to open 💌
          </p>
        )}
      </div>
    </div>
  );
};

// Surprise Card Component
const SurpriseCard = ({ title, content, icon, delay }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  
  return (
    <div 
      className="relative w-72 h-80 cursor-pointer perspective-1000"
      onClick={() => setIsRevealed(!isRevealed)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`relative w-full h-full transition-all duration-700 transform-style-preserve-3d ${isRevealed ? 'rotate-y-180' : ''}`}>
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-rose-100 via-pink-100 to-rose-200 rounded-2xl shadow-xl flex flex-col items-center justify-center p-6 border-2 border-rose-200">
          <span className="text-6xl mb-4 animate-bounce">{icon}</span>
          <p className="text-rose-500 font-semibold text-lg text-center">{title}</p>
          <p className="text-rose-400 text-sm mt-2 animate-pulse">Tap to reveal ✨</p>
        </div>
        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-pink-200 via-rose-100 to-pink-200 rounded-2xl shadow-xl flex items-center justify-center p-6 border-2 border-pink-300">
          <p className="text-rose-700 text-center leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            {content}
          </p>
        </div>
      </div>
    </div>
  );
};

// Timeline Component
const Timeline = () => {
  const milestones = [
    { year: '2014', event: 'Where it all began 💫', detail: 'July 2014 - The start of our beautiful story' },
    { year: '2016', event: 'Two hearts, one soul 💕', detail: '2 years of love, laughter & togetherness' },
    { year: '2019', event: 'Halfway to forever 🌟', detail: '5 years of building dreams together' },
    { year: '2022', event: 'Growing stronger 💪', detail: '8 years - Nothing can break us' },
    { year: '2025', event: '11 years of magic ✨', detail: 'And this is just the beginning...' }
  ];

  return (
    <div className="relative py-8">
      <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-rose-300 via-pink-400 to-rose-300 transform -translate-x-1/2" />
      {milestones.map((milestone, index) => (
        <div 
          key={index}
          className={`relative flex items-center mb-12 animate-fade-in-up ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
          style={{ animationDelay: `${index * 200}ms` }}
        >
          <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-rose-100 hover:scale-105 transition-transform">
              <span className="text-2xl font-bold text-rose-500">{milestone.year}</span>
              <h4 className="text-lg font-semibold text-rose-600 mt-1">{milestone.event}</h4>
              <p className="text-rose-400 text-sm mt-1">{milestone.detail}</p>
            </div>
          </div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-rose-400 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
            <span className="text-white text-xs">💗</span>
          </div>
          <div className="w-5/12" />
        </div>
      ))}
    </div>
  );
};

// AI Message Generator Component
const AIMessageGenerator = () => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('romantic');

  const generateMessage = async () => {
    setLoading(true);
    setMessage('');
    
    const prompts = {
      romantic: "Write a short, sweet romantic message for my girlfriend's birthday. Make it heartfelt and poetic, around 2-3 sentences. Include a touch of magic and forever love.",
      funny: "Write a cute, funny birthday message for my girlfriend that will make her smile. Keep it sweet but playful, around 2-3 sentences.",
      promise: "Write a beautiful promise of love for my girlfriend on her birthday. Make it sincere and touching, about our future together. 2-3 sentences."
    };

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            { 
              role: "user", 
              content: prompts[category] + " Context: We've been together for 11 wonderful years since July 2014. Today is February 1st, her birthday."
            }
          ],
        })
      });

      const data = await response.json();
      const text = data.content?.map(item => item.text || "").join("") || "Your love is the most beautiful chapter of my life. Happy Birthday, my forever! 💕";
      setMessage(text);
    } catch (error) {
      // Fallback messages if API fails
      const fallbacks = {
        romantic: "In the book of my life, every beautiful page has your name written on it. Happy Birthday to the love who makes my heart dance! 💕",
        funny: "11 years and you still haven't figured out you're way out of my league! Lucky me! Happy Birthday, gorgeous! 😄💕",
        promise: "I promise to love you more with each passing year, to be your strength when you're weak, and to always be your biggest fan. Forever yours! 💍"
      };
      setMessage(fallbacks[category]);
    }
    
    setLoading(false);
  };

  return (
    <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-rose-100 max-w-md mx-auto">
      <h3 className="text-xl font-bold text-rose-600 mb-4 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
        ✨ Generate a Special Message ✨
      </h3>
      <div className="flex gap-2 justify-center mb-4 flex-wrap">
        {['romantic', 'funny', 'promise'].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              category === cat 
                ? 'bg-rose-500 text-white shadow-lg' 
                : 'bg-rose-100 text-rose-500 hover:bg-rose-200'
            }`}
          >
            {cat === 'romantic' ? '💕 Romantic' : cat === 'funny' ? '😄 Sweet & Funny' : '💍 Promise'}
          </button>
        ))}
      </div>
      <button
        onClick={generateMessage}
        disabled={loading}
        className="w-full py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-xl font-semibold hover:from-rose-500 hover:to-pink-600 transition-all shadow-lg disabled:opacity-50"
      >
        {loading ? '✨ Creating magic...' : '💝 Generate Love Message'}
      </button>
      {message && (
        <div className="mt-4 p-4 bg-rose-50 rounded-xl border border-rose-200 animate-fade-in">
          <p className="text-rose-700 text-center italic leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem' }}>
            "{message}"
          </p>
        </div>
      )}
    </div>
  );
};

// Main Birthday Component
export default function BirthdaySurprise() {
  const [currentSection, setCurrentSection] = useState(0);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);

  const sections = ['welcome', 'letter', 'journey', 'surprises', 'message', 'finale'];

  useEffect(() => {
    // Trigger confetti on finale
    if (currentSection === 5) {
      setShowConfetti(true);
    }
  }, [currentSection]);

  const nextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
    }
  };

  // Confetti Component
  const Confetti = () => {
    const confettiPieces = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      color: ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'][Math.floor(Math.random() * 6)],
      rotation: Math.random() * 360
    }));

    return (
      <div className="fixed inset-0 pointer-events-none z-50">
        {confettiPieces.map(piece => (
          <div
            key={piece.id}
            className="absolute animate-confetti"
            style={{
              left: `${piece.left}%`,
              top: '-20px',
              animationDelay: `${piece.delay}s`,
              backgroundColor: piece.color,
              width: '10px',
              height: '10px',
              transform: `rotate(${piece.rotation}deg)`
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 relative overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Dancing+Script:wght@400;700&display=swap');
        
        @keyframes float-up {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.1); }
          50% { transform: scale(1); }
          75% { transform: scale(1.15); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(244, 63, 94, 0.4); }
          50% { box-shadow: 0 0 40px rgba(244, 63, 94, 0.8); }
        }
        
        @keyframes typewriter {
          from { width: 0; }
          to { width: 100%; }
        }
        
        .animate-float-up { animation: float-up linear infinite; }
        .animate-sparkle { animation: sparkle 1.5s ease-in-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
        .animate-confetti { animation: confetti 4s ease-out forwards; }
        .animate-heartbeat { animation: heartbeat 1.5s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in-up 0.5s ease-out forwards; }
        
        .perspective-1000 { perspective: 1000px; }
        .transform-style-preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .rotate-x-180 { transform: rotateX(180deg); }
        
        .text-shadow-glow { text-shadow: 0 0 30px rgba(244, 63, 94, 0.5); }
        
        .gradient-text {
          background: linear-gradient(135deg, #e11d48, #db2777, #e11d48);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
      
      <FloatingHearts />
      <Sparkles />
      {showConfetti && <Confetti />}
      
      {/* Navigation Dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3">
        {sections.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSection(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentSection === index 
                ? 'bg-rose-500 scale-125 shadow-lg' 
                : 'bg-rose-200 hover:bg-rose-300'
            }`}
          />
        ))}
      </div>

      {/* Section 0: Welcome */}
      {currentSection === 0 && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 animate-fade-in-up">
          <div className="text-8xl mb-6 animate-heartbeat">💝</div>
          <h1 
            className="text-5xl md:text-7xl font-bold gradient-text text-center mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Happy Birthday
          </h1>
          <p 
            className="text-2xl md:text-3xl text-rose-400 mb-2"
            style={{ fontFamily: 'Dancing Script, cursive' }}
          >
            My Beautiful Love
          </p>
          <p className="text-rose-500 text-lg mb-8">1st February 2025</p>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl max-w-lg text-center mb-8">
            <p className="text-rose-600 text-lg leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem' }}>
              "Tumhare bina zindagi ki kalpana bhi mushkil hai... Tum mere liye sirf birthday nahi, har din special ho. Aaj tumhara din hai, aur main tumhe batana chahta hoon ki tum mere liye kitni special ho."
            </p>
          </div>
          <button 
            onClick={nextSection}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full text-lg font-semibold hover:from-rose-500 hover:to-pink-600 transition-all shadow-xl animate-glow"
          >
            Begin Our Journey 💕
          </button>
        </div>
      )}

      {/* Section 1: Love Letter */}
      {currentSection === 1 && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 animate-fade-in-up">
          <h2 
            className="text-3xl md:text-4xl font-bold text-rose-600 mb-8 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            A Letter From My Heart 💌
          </h2>
          <LoveEnvelope isOpen={envelopeOpen} onClick={() => setEnvelopeOpen(!envelopeOpen)}>
            <div className="text-rose-700 leading-relaxed" style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.1rem' }}>
              <p className="mb-4">My Dearest Love,</p>
              <p className="mb-4">
                11 saal... can you believe it? July 2014 mein shuru hua ye safar aaj bhi utna hi khoobsurat hai jitna pehle din tha. Tumne meri duniya ko rang diye, meri life ko meaning di.
              </p>
              <p className="mb-4">
                You're not just my girlfriend, tum meri best friend ho, meri partner in crime ho, meri strength ho. Har mushkil mein tumne mera saath diya, har khushi mein tum meri wajah rahi.
              </p>
              <p className="mb-4">
                Aaj tumhare birthday pe, I want you to know - you are the best thing that ever happened to me. Tum mere liye sirf pyaar nahi, tum meri poori duniya ho.
              </p>
              <p className="text-right italic mt-6">Forever and always yours,<br/>❤️</p>
            </div>
          </LoveEnvelope>
          <div className="flex gap-4 mt-8">
            <button onClick={prevSection} className="px-6 py-3 bg-white text-rose-500 rounded-full font-medium hover:bg-rose-50 transition-all shadow-lg">
              ← Back
            </button>
            <button onClick={nextSection} className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full font-medium hover:from-rose-500 hover:to-pink-600 transition-all shadow-lg">
              Our Journey →
            </button>
          </div>
        </div>
      )}

      {/* Section 2: Journey Timeline */}
      {currentSection === 2 && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in-up">
          <h2 
            className="text-3xl md:text-4xl font-bold text-rose-600 mb-4 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Beautiful Journey 💕
          </h2>
          <p className="text-rose-400 mb-8 text-center" style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.5rem' }}>
            11 Years of Love, Laughter & Forever
          </p>
          <div className="max-w-3xl w-full">
            <Timeline />
          </div>
          <div className="flex gap-4 mt-8">
            <button onClick={prevSection} className="px-6 py-3 bg-white text-rose-500 rounded-full font-medium hover:bg-rose-50 transition-all shadow-lg">
              ← Back
            </button>
            <button onClick={nextSection} className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full font-medium hover:from-rose-500 hover:to-pink-600 transition-all shadow-lg">
              Surprises →
            </button>
          </div>
        </div>
      )}

      {/* Section 3: Surprise Cards */}
      {currentSection === 3 && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in-up">
          <h2 
            className="text-3xl md:text-4xl font-bold text-rose-600 mb-4 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Tap to Reveal Surprises 🎁
          </h2>
          <p className="text-rose-400 mb-8 text-center">Each card holds something special...</p>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl">
            <SurpriseCard 
              title="Why I Love You"
              icon="💖"
              content="Tumhari smile dekh ke mera din ban jaata hai. Tumhari care, tumhari understanding, sab kuch perfect hai. You make me want to be a better person every single day."
              delay={0}
            />
            <SurpriseCard 
              title="My Favorite Memory"
              icon="🌟"
              content="Woh pehli baar jab humne saath mein time spend kiya... us moment ne meri life change kar di. That's when I knew - tum hi ho meri wali."
              delay={200}
            />
            <SurpriseCard 
              title="My Promise"
              icon="💍"
              content="Main promise karta hoon - hamesha tumhara saath dunga, har mushkil mein, har khushi mein. Tum mere liye sab kuch ho, aur hamesha rahogi."
              delay={400}
            />
          </div>
          <div className="flex gap-4 mt-8">
            <button onClick={prevSection} className="px-6 py-3 bg-white text-rose-500 rounded-full font-medium hover:bg-rose-50 transition-all shadow-lg">
              ← Back
            </button>
            <button onClick={nextSection} className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full font-medium hover:from-rose-500 hover:to-pink-600 transition-all shadow-lg">
              Special Message →
            </button>
          </div>
        </div>
      )}

      {/* Section 4: AI Message Generator */}
      {currentSection === 4 && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in-up">
          <h2 
            className="text-3xl md:text-4xl font-bold text-rose-600 mb-4 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Infinite Love Messages 💝
          </h2>
          <p className="text-rose-400 mb-8 text-center max-w-md">
            Click the button to generate unique love messages just for you...
          </p>
          <AIMessageGenerator />
          <div className="flex gap-4 mt-8">
            <button onClick={prevSection} className="px-6 py-3 bg-white text-rose-500 rounded-full font-medium hover:bg-rose-50 transition-all shadow-lg">
              ← Back
            </button>
            <button onClick={nextSection} className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full font-medium hover:from-rose-500 hover:to-pink-600 transition-all shadow-lg">
              Final Surprise →
            </button>
          </div>
        </div>
      )}

      {/* Section 5: Finale */}
      {currentSection === 5 && (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 animate-fade-in-up">
          <div className="text-9xl mb-6 animate-heartbeat">🎂</div>
          <h2 
            className="text-4xl md:text-6xl font-bold gradient-text mb-4 text-center"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Happy 11 Years of Us!
          </h2>
          <p 
            className="text-2xl text-rose-400 mb-8 text-center"
            style={{ fontFamily: 'Dancing Script, cursive' }}
          >
            And here's to forever more...
          </p>
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl max-w-2xl text-center border-2 border-rose-200 animate-glow">
            <p className="text-rose-700 text-xl leading-relaxed mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              "Meri jaan, aaj tumhara special din hai. Yeh 11 saal humne saath mein jeete hain - har hassi, har aansu, har challenge, har victory.
            </p>
            <p className="text-rose-700 text-xl leading-relaxed mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Tum mere liye sirf pyaar nahi ho... tum meri zindagi ho. Tumhare bina main incomplete hoon.
            </p>
            <p className="text-rose-700 text-xl leading-relaxed mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Aaj main wahi kahunga jo dil mein hai - I LOVE YOU more than words can ever express. Thank you for being my everything.
            </p>
            <p className="text-rose-600 text-2xl font-bold" style={{ fontFamily: 'Dancing Script, cursive' }}>
              Happy Birthday, Meri Jaan! 💕
            </p>
            <p className="text-rose-500 mt-4">
              Here's to the next 11 years... and forever after that! 🥂
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button onClick={prevSection} className="px-6 py-3 bg-white text-rose-500 rounded-full font-medium hover:bg-rose-50 transition-all shadow-lg">
              ← Back
            </button>
            <button 
              onClick={() => setCurrentSection(0)} 
              className="px-6 py-3 bg-gradient-to-r from-rose-400 to-pink-500 text-white rounded-full font-medium hover:from-rose-500 hover:to-pink-600 transition-all shadow-lg"
            >
              Experience Again 💕
            </button>
          </div>
          <div className="mt-8 flex gap-6 text-4xl">
            <span className="animate-bounce" style={{ animationDelay: '0ms' }}>🎈</span>
            <span className="animate-bounce" style={{ animationDelay: '100ms' }}>🎉</span>
            <span className="animate-bounce" style={{ animationDelay: '200ms' }}>🎂</span>
            <span className="animate-bounce" style={{ animationDelay: '300ms' }}>🎁</span>
            <span className="animate-bounce" style={{ animationDelay: '400ms' }}>💝</span>
          </div>
        </div>
      )}
    </div>
  );
}
