
import React, { useState, useEffect } from 'react';
import { STAGES, FINAL_MESSAGE, MAGICAL_REASONS } from './constants';
import { AppState } from './types';
import BackgroundEffects from './components/BackgroundEffects';
import { Heart, Music, Sparkles, ChevronRight, Mail, Wand2, ArrowLeft, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>('START');
  const [currentStage, setCurrentStage] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 500);
    return () => clearTimeout(timer);
  }, [state, currentStage]);

  const handleNextQuiz = () => {
    setShowContent(false);
    setTimeout(() => {
      if (currentStage < STAGES.length - 1) {
        setCurrentStage(prev => prev + 1);
      } else {
        setState('CHOICE');
      }
      setShowContent(true);
    }, 400);
  };

  const handlePrevQuiz = () => {
    setShowContent(false);
    setTimeout(() => {
      if (currentStage > 0) {
        setCurrentStage(prev => prev - 1);
      } else {
        setState('START');
      }
      setShowContent(true);
    }, 400);
  };

  const startJourney = () => {
    setShowContent(false);
    setTimeout(() => {
      setState('QUIZ');
      setCurrentStage(0);
      setShowContent(true);
    }, 400);
  };

  const renderStart = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center px-6 max-w-xl mx-auto"
    >
      <Heart className="mx-auto text-rose-500 mb-8 w-16 h-16 animate-pulse" fill="#f43f5e" />
      <h1 className="font-serif text-4xl md:text-6xl mb-6 italic h1-custom">Hello Babygal...</h1>
      <p className="text-rose-900/70 mb-10 text-lg leading-relaxed font-light">
        I’ve built this little castle in my heart, and it fascinates me every time. 
        Would you wander through a few curiosities with me?
      </p>
      <button
        onClick={startJourney}
        className="group relative inline-flex items-center gap-2 px-8 py-4 bg-[#921631] text-white rounded-full font-medium overflow-hidden transition-all hover:bg-[#4d0000] shadow-lg active:scale-95"
      >
        <span>Begin our story</span>
        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </motion.div>
  );

  const renderQuiz = () => {
    const stage = STAGES[currentStage];
    return (
      <AnimatePresence mode="wait">
        <motion.div 
          key={currentStage}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="w-full max-w-2xl px-6"
        >
          <button 
            onClick={handlePrevQuiz}
            className="flex items-center gap-2 text-[#921631] hover:text-[#4d0000] mb-8 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium uppercase tracking-widest">
              {currentStage === 0 ? "Back to start" : "Previous Question"}
            </span>
          </button>

          <div className="text-center mb-12">
            <span className="text-[#921631]/60 text-sm font-medium tracking-widest uppercase mb-4 block">Step {currentStage + 1} of 4</span>
            <h2 className="font-serif text-3xl md:text-5xl mb-4 leading-tight italic h2-custom">
              {stage.question}
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={handleNextQuiz}
              className="group p-8 bg-white/40 backdrop-blur-sm border border-rose-100 rounded-2xl text-left transition-all hover:bg-white/60 hover:shadow-md active:scale-[0.98]"
            >
              <h3 className="text-xl font-medium mb-2 h3-custom">{stage.optionA.label}</h3>
              <p className="text-[#4d0000]/70 text-sm leading-relaxed font-light">{stage.optionA.description}</p>
            </button>
            
            <button
              onClick={handleNextQuiz}
              className="group p-8 bg-white/40 backdrop-blur-sm border border-rose-100 rounded-2xl text-left transition-all hover:bg-white/60 hover:shadow-md active:scale-[0.98]"
            >
              <h3 className="text-xl font-medium mb-2 h3-custom">{stage.optionB.label}</h3>
              <p className="text-[#4d0000]/70 text-sm leading-relaxed font-light">{stage.optionB.description}</p>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  };

  const renderChoice = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center px-6 w-full max-w-4xl"
    >
      <div className="flex justify-center mb-8">
        <button 
          onClick={() => setState('START')}
          className="flex items-center gap-2 text-[#921631] hover:text-[#4d0000] transition-colors group"
        >
          <RotateCcw className="w-4 h-4 group-hover:rotate-[-45deg] transition-transform" />
          <span className="text-sm font-medium uppercase tracking-widest">Back to start page</span>
        </button>
      </div>

      <h2 className="font-serif text-4xl md:text-5xl mb-12 italic h2-custom">Choose a path to my heart...</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <button
          onClick={() => setState('MESSAGE')}
          className="group relative flex flex-col items-center p-10 bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 overflow-hidden"
        >
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-[#921631] group-hover:scale-110 transition-transform">
            <Mail className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl mb-2 h3-custom">For You ✉</h3>
          <p className="text-[#4d0000]/60 font-light">A whisper of words held in time.</p>
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Heart className="w-20 h-20" />
          </div>
        </button>

        <button
          onClick={() => setState('MAGIC')}
          className="group relative flex flex-col items-center p-10 bg-white/60 backdrop-blur-md rounded-[2.5rem] border border-white shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 overflow-hidden"
        >
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-[#921631] group-hover:scale-110 transition-transform">
            <Wand2 className="w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl mb-2 h3-custom">The Magic ✨</h3>
          <p className="text-[#4d0000]/60 font-light">Reasons why you are the one.</p>
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Sparkles className="w-20 h-20" />
          </div>
        </button>
      </div>
    </motion.div>
  );

  const renderMessage = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl px-6 pb-12 relative"
    >
      {/* Blurred background image layer */}
      <div 
        className="absolute inset-x-6 inset-y-0 -z-10 bg-cover bg-center rounded-[2.5rem] blur-xl opacity-20"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1518599904199-0ca897819ddb?q=80&w=1920&auto=format&fit=crop")' }}
      ></div>

      <button 
        onClick={() => setState('CHOICE')}
        className="flex items-center gap-2 text-[#921631] hover:text-[#4d0000] mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium uppercase tracking-widest">Go Back</span>
      </button>

      <div className="bg-white/85 backdrop-blur-sm p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white relative overflow-hidden">
        <Sparkles className="absolute top-6 right-6 text-rose-300 w-8 h-8" />
        <h1 className="font-cursive text-5xl md:text-7xl mb-8 h1-custom">My Valentine...</h1>
        
        <p className="font-serif text-xl md:text-2xl text-[#4d0000] leading-relaxed italic whitespace-pre-wrap mb-10">
          {FINAL_MESSAGE}
        </p>
        
        <div className="pt-8 border-t border-rose-100 flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-3 text-[#921631]">
            <Music className="w-6 h-6 animate-bounce" />
            <span className="text-sm font-medium italic">Music: Disfruto - Carla Morrison</span>
          </div>
          <p className="font-cursive text-4xl text-[#921631]">Always yours.</p>
        </div>

        <div className="rounded-xl overflow-hidden shadow-sm aspect-video max-w-md mx-auto border border-rose-100 bg-black">
           <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/S_mU_6LCHmE" 
            title="Disfruto" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </motion.div>
  );

  const renderMagic = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl px-6 pb-12"
    >
      <button 
        onClick={() => setState('CHOICE')}
        className="flex items-center gap-2 text-[#921631] hover:text-[#4d0000] mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium uppercase tracking-widest">Go Back</span>
      </button>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <h2 className="font-serif text-4xl mb-8 italic h2-custom">Why I choose you...</h2>
          <div className="space-y-4">
            {MAGICAL_REASONS.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: index * 0.8, duration: 1, type: "spring" }}
                className="p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-rose-100 shadow-sm relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#921631] group-hover:bg-[#4d0000] transition-colors"></div>
                <div className="flex items-start gap-4">
                  <span className="font-cursive text-2xl text-[#921631]">{index + 1}.</span>
                  <p className="text-[#4d0000] leading-relaxed font-medium italic">{reason}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 3.5 }}
             className="bg-white/80 backdrop-blur-md p-8 rounded-[2rem] border border-white shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6 text-[#921631]">
              <Music className="w-5 h-5 animate-pulse" />
              <h3 className="text-sm font-medium tracking-widest uppercase">From Sheridan Brass</h3>
            </div>
            <p className="text-[#4d0000] mb-6 italic leading-relaxed font-light">
              "This melody always reminds me of the magic that happens whenever we are together..."
            </p>
            <div className="rounded-xl overflow-hidden shadow-sm aspect-video border border-rose-50 bg-black">
               <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/KSqJaawpjOM?start=111" 
                title="Sheridan Brass" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            <p className="text-center text-[#921631]/60 text-xs mt-4">Enjoy our magic soundtrack</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-[#fff5f5] selection:bg-rose-200">
      <BackgroundEffects />
      
      {/* Decorative corners */}
      <div className="fixed top-0 left-0 p-8 text-rose-200 opacity-30 pointer-events-none hidden md:block">
        <Heart className="w-12 h-12" />
      </div>
      <div className="fixed bottom-0 right-0 p-8 text-rose-200 opacity-30 pointer-events-none hidden md:block">
        <Heart className="w-12 h-12" />
      </div>

      <main className="relative z-10 py-16 w-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          {state === 'START' && renderStart()}
          {state === 'QUIZ' && renderQuiz()}
          {state === 'CHOICE' && renderChoice()}
          {state === 'MESSAGE' && renderMessage()}
          {state === 'MAGIC' && renderMagic()}
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-4 left-0 w-full text-center pointer-events-none opacity-40">
        <p className="text-xs font-light tracking-widest text-[#921631] uppercase">A Love Crafted with Creativity • 2026</p>
      </footer>
    </div>
  );
};

export default App;
