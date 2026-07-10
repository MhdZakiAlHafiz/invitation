import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { TrailBackground } from './components/TrailBackground';
import { Runner } from './components/Runner';
import { FakeSearch } from './components/FakeSearch';
import { InvitationCard } from './components/InvitationCard';
import { Flame, Sparkles, Trophy } from 'lucide-react';

function App() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [progress, setProgress] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [milestoneMsg, setMilestoneMsg] = useState('Mulai perjalanan wisuda Zaki!');
  const [isCelebrated, setIsCelebrated] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Trigger sound effect on click/actions
  const playBeep = (freq = 440, duration = 0.1, type: OscillatorType = 'sine') => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio play failed', e);
    }
  };

  // Milestone triggers based on running progress
  useEffect(() => {
    if (progress >= 100) {
      setMilestoneMsg("🎓 Graduation Finish Line");
      if (!isCelebrated) {
        setIsCelebrated(true);
        setIsJumping(true);
        playBeep(523.25, 0.4, 'sawtooth'); // High celebratory note
        setTimeout(() => playBeep(659.25, 0.4, 'sawtooth'), 150);
        setTimeout(() => playBeep(783.99, 0.6, 'sawtooth'), 300);

        // Confetti explosion
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });

        // Continuous confetti for 3 seconds
        const end = Date.now() + 3000;
        const interval = setInterval(() => {
          if (Date.now() > end) {
            clearInterval(interval);
            return;
          }
          confetti({
            startVelocity: 30,
            spread: 360,
            ticks: 60,
            origin: { x: Math.random(), y: Math.random() - 0.2 }
          });
        }, 200);

        // Transition to Step 2 after 3 seconds
        setTimeout(() => {
          setStep(2);
        }, 3000);
      }
    } else if (progress >= 95) {
      setMilestoneMsg("🏅 Gold Medal iRex");
    } else if (progress >= 80) {
      setMilestoneMsg("🌶️ CNN Chili Research");
    } else if (progress >= 60) {
      setMilestoneMsg("💼 Internship Checkpoint");
    } else if (progress >= 40) {
      setMilestoneMsg("📚 Deadline Valley");
    } else if (progress >= 20) {
      setMilestoneMsg("☕ Begadang Zone with Coding");
    }
  }, [progress, isCelebrated]);

  const handleRunClick = () => {
    if (progress >= 100) return;

    // Random progress between 4 and 8
    const increment = Math.floor(Math.random() * 5) + 4;
    setProgress((prev) => Math.min(prev + increment, 100));

    // Play bounce jump audio sound
    playBeep(220 + (progress * 5), 0.12, 'triangle');

    // Slight jump animation on runner when running
    setIsJumping(true);
    setTimeout(() => {
      setIsJumping(false);
    }, 200);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    setGuestName(nameInput.trim());
    playBeep(600, 0.15);
    setStep(3);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-x-hidden select-none bg-slate-900">

      <AnimatePresence mode="wait">

        {/* STEP 1: Running Challenge */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col justify-between"
          >
            {/* Parallax Container: Zooms smoothly when 100% is reached */}
            <div
              className="absolute inset-0 transition-transform duration-[3000ms] ease-out-quint"
              style={{
                transform: progress >= 100 ? 'scale(1.15)' : 'scale(1.0)',
              }}
            >
              {/* Parallax Cartoon Trail Background */}
              <TrailBackground progress={progress} />

              {/* SVG Runner silhouette component */}
              <Runner progress={progress} isJumping={isJumping} />

              {/* Glowing Finish Line Overlay when 100% reached */}
              {progress >= 100 && (
                <div className="absolute inset-0 bg-yellow-400/20 mix-blend-color-dodge animate-pulse z-20 pointer-events-none"></div>
              )}
            </div>

            {/* Top UI / Title and Progress */}
            <div className="relative z-30 w-full max-w-lg mx-auto p-4 flex flex-col gap-4 mt-6">

              {/* Header Title Board */}
              <div className="bg-white text-black p-4 rounded-2xl comic-border comic-shadow text-center">
                <h1 className="text-3xl font-extrabold font-comic tracking-tight flex items-center justify-center gap-2">
                  <Flame className="w-8 h-8 text-orange-500 fill-orange-500 animate-bounce" />
                  Zaki OTW S.Kom Challenge
                </h1>
                <p className="text-sm font-semibold text-slate-600 font-comic mt-1">
                  Help Zaki reach the graduation finish line!
                </p>
              </div>

              {/* Progress Bar with checkpoints */}
              <div className="bg-white text-black p-3 rounded-xl comic-border comic-shadow-sm space-y-1">
                <div className="flex justify-between font-bold font-comic text-[10px] sm:text-xs">
                  <span>Start</span>
                  <span>Internship</span>
                  <span>Lulus! 🎓</span>
                </div>
                <div className="bg-slate-200 border-2 border-black rounded-full h-6 p-0.5 overflow-hidden relative">
                  <div
                    className="bg-yellow-400 h-full rounded-full transition-all duration-300 border-r-2 border-black"
                    style={{ width: `${progress}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center font-bold text-xs font-mono drop-shadow">
                    {progress}%
                  </span>
                </div>
              </div>
            </div>

            {/* Graduation Unlocked Banner overlay */}
            {progress >= 100 && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 10 }}
                className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none"
              >
                {/* Floating Cap Animation */}
                <motion.div
                  animate={{ y: [0, -20, 0], rotate: [0, 360, 360] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-7xl mb-4"
                >
                  🎓
                </motion.div>

                <div className="bg-yellow-400 text-black border-4 border-black comic-shadow-lg p-6 rounded-3xl text-center">
                  <h2 className="text-4xl font-black font-comic tracking-tight uppercase flex items-center gap-2">
                    <Trophy className="w-10 h-10 text-slate-900 animate-bounce" />
                    Graduation Unlocked!
                  </h2>
                  <p className="text-lg font-bold mt-1">Starting celebration sequence...</p>
                </div>
              </motion.div>
            )}

            {/* Speech Bubble */}
            <div
              className="absolute z-30 transition-all duration-300 pointer-events-none"
              style={{
                left: `${20 + (progress * 0.5)}%`,
                bottom: '220px',
                transform: 'translateX(-50%)',
                transition: 'left 0.3s ease-out'
              }}
            >
              <div className="relative bg-white text-black text-xs sm:text-sm font-bold font-comic px-4 py-2.5 rounded-xl comic-border comic-bubble-border max-w-[200px] text-center">
                {milestoneMsg}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="relative z-30 w-full p-6 pb-12 flex justify-center bg-gradient-to-t from-slate-900/60 to-transparent">
              <button
                onClick={handleRunClick}
                disabled={progress >= 100}
                className="group relative px-12 py-5 bg-[#facc15] hover:bg-yellow-300 text-black text-2xl font-black rounded-2xl comic-border comic-shadow hover:translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:translate-x-0 active:translate-y-0 active:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-150 font-comic uppercase tracking-wider"
              >
                <span className="flex items-center gap-3">
                  LARI! 🏃‍♂️💨
                </span>
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Name Input Modal */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md bg-white text-black p-8 rounded-3xl comic-border comic-shadow-lg text-center relative"
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#3b82f6] border-4 border-black p-3 rounded-full comic-shadow-sm text-white">
                <Sparkles className="w-8 h-8 animate-spin" />
              </div>

              <h2 className="text-3xl font-extrabold font-comic mt-4 mb-2">Halo! 👋</h2>
              <p className="text-slate-600 font-bold font-comic mb-6">
                Inputin namanya dong biar aku cariin di list undangan Zaki 😆
              </p>

              <form onSubmit={handleSearchSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Masukkan nama kamu..."
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-5 py-4 text-lg font-semibold font-comic bg-slate-50 border-4 border-black rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all text-center"
                  required
                  maxLength={40}
                  autoFocus
                />

                <button
                  type="submit"
                  className="w-full py-4 bg-[#22c55e] hover:bg-green-400 text-white text-lg font-extrabold rounded-2xl comic-border comic-shadow hover:translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-150 font-comic"
                >
                  Gas Cari Nama 🚀
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* STEP 3: Fake Searching Screen */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <FakeSearch guestName={guestName} onComplete={() => setStep(4)} />
          </motion.div>
        )}

        {/* STEP 4: Graduation Invitation Details */}
        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full"
          >
            <InvitationCard guestName={guestName} />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}

export default App;
