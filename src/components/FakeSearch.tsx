import React, { useState, useEffect } from 'react';
import { Search, Compass, CheckCircle } from 'lucide-react';

interface FakeSearchProps {
  guestName: string;
  onComplete: () => void;
}

export const FakeSearch: React.FC<FakeSearchProps> = ({ guestName, onComplete }) => {
  const [status, setStatus] = useState<'searching' | 'hmm' | 'found'>('searching');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Phase 1: Searching for 3 seconds
    const intervalTime = 30; // ms
    const totalDuration = 3000; // ms
    const step = 100 / (totalDuration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + step;
      });
    }, intervalTime);

    // After 3 seconds, change status to 'hmm'
    const statusHmmTimer = setTimeout(() => {
      setStatus('hmm');
    }, 3000);

    // After 4 seconds, change status to 'found'
    const statusFoundTimer = setTimeout(() => {
      setStatus('found');
    }, 4000);

    // After 5 seconds, trigger callback to Step 4
    const completionTimer = setTimeout(() => {
      onComplete();
    }, 5200);

    return () => {
      clearInterval(timer);
      clearTimeout(statusHmmTimer);
      clearTimeout(statusFoundTimer);
      clearTimeout(completionTimer);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="w-full max-w-md bg-white text-black p-8 rounded-2xl comic-border comic-shadow-lg text-center relative overflow-hidden">
        
        {/* Decorative Grid Pattern Background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>

        {/* Searching Status Icon */}
        <div className="relative z-10 flex justify-center mb-6">
          {status === 'searching' && (
            <div className="relative">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center border-4 border-black animate-pulse">
                <Search className="w-10 h-10 text-blue-600 animate-bounce" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-500"></span>
              </span>
            </div>
          )}

          {status === 'hmm' && (
            <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center border-4 border-black">
              <Compass className="w-10 h-10 text-yellow-600 animate-spin" />
            </div>
          )}

          {status === 'found' && (
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center border-4 border-black">
              <CheckCircle className="w-10 h-10 text-green-600 scale-125 transition-transform duration-300" />
            </div>
          )}
        </div>

        {/* Status Text Messages */}
        <div className="relative z-10 font-comic min-h-[80px]">
          {status === 'searching' && (
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-slate-800">Mencari nama...</h2>
              <p className="text-slate-500 text-sm">Menelusuri database undangan Zaki</p>
            </div>
          )}

          {status === 'hmm' && (
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-slate-800">Hmm...</h2>
              <p className="text-slate-500 text-sm">Nama "{guestName}" kayaknya familiar...</p>
            </div>
          )}

          {status === 'found' && (
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-green-600">Nama ditemukan! 🎉</h2>
              <p className="text-slate-600 text-sm font-semibold">Selamat! Anda masuk dalam daftar VIP Zaki</p>
            </div>
          )}
        </div>

        {/* Progress Bar Container */}
        <div className="relative z-10 mt-6 bg-slate-100 border-4 border-black rounded-full h-8 overflow-hidden p-1">
          <div 
            className="bg-yellow-400 h-full rounded-full border-r-4 border-black transition-all duration-100 ease-out flex items-center justify-end pr-2 text-xs font-bold text-black"
            style={{ width: `${progress}%` }}
          >
            {Math.floor(progress)}%
          </div>
        </div>

        {/* Console / Comic Info Block */}
        <div className="relative z-10 mt-6 bg-slate-900 text-green-400 font-mono text-xs text-left p-4 rounded-lg border-2 border-black max-h-32 overflow-hidden">
          <div>&gt; Initializing protocol invite_check...</div>
          <div>&gt; Searching queries for name: {guestName}</div>
          {progress > 30 && <div className="text-blue-400">&gt; Querying FTI UNAND records... OK</div>}
          {progress > 60 && <div className="text-blue-400">&gt; Fetching Graduation Ceremony RSVP list... OK</div>}
          {status === 'hmm' && <div className="text-yellow-400">&gt; Matching hash keys... (1 match found)</div>}
          {status === 'found' && <div className="text-green-400 font-semibold">&gt; SUCCESS: Guest match verified. Loading RSVP page...</div>}
        </div>

      </div>
    </div>
  );
};
