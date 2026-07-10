import React from 'react';

interface TrailBackgroundProps {
  progress: number; // 0 to 100
}

export const TrailBackground: React.FC<TrailBackgroundProps> = ({ progress }) => {
  // Parallax offsets (we shift left as the runner runs right)
  const cloudsOffset = progress * -0.1;
  const hillsOffset = progress * -0.3;
  const treesOffset = progress * -0.8;
  const roadDecorOffset = progress * -1.5;

  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-[#38bdf8] via-[#7dd3fc] to-[#bae6fd]">
      {/* Sun */}
      <div className="absolute top-10 right-[15%] w-20 h-20 bg-[#facc15] rounded-full border-4 border-black comic-shadow-sm animate-pulse"></div>

      {/* Clouds (Slow Parallax + Wind drift) */}
      <div 
        className="absolute top-16 left-[5%] w-36 h-12 bg-white rounded-full border-4 border-black animate-cloud-slow transition-transform duration-300"
        style={{ transform: `translateX(${cloudsOffset}px)` }}
      >
        <div className="absolute -top-6 left-6 w-16 h-16 bg-white rounded-full border-t-4 border-black"></div>
        <div className="absolute -top-4 left-16 w-12 h-12 bg-white rounded-full border-t-4 border-black"></div>
      </div>
      <div 
        className="absolute top-28 right-[10%] w-44 h-14 bg-white rounded-full border-4 border-black animate-cloud-fast transition-transform duration-300"
        style={{ transform: `translateX(${cloudsOffset * 1.5}px)` }}
      >
        <div className="absolute -top-8 left-8 w-20 h-20 bg-white rounded-full border-t-4 border-black"></div>
        <div className="absolute -top-6 left-20 w-14 h-14 bg-white rounded-full border-t-4 border-black"></div>
      </div>

      {/* Far Distant Hills (Slow Parallax) */}
      <div 
        className="absolute bottom-28 w-[200%] h-48 transition-transform duration-300"
        style={{ transform: `translateX(${hillsOffset}%)` }}
      >
        <svg className="w-full h-full text-[#4ade80]" viewBox="0 0 2880 200" preserveAspectRatio="none">
          <path 
            fill="currentColor" 
            stroke="#000" 
            strokeWidth="6"
            d="M0,150 Q360,90 720,130 T1440,110 T2160,140 T2880,120 L2880,200 L0,200 Z"
          />
        </svg>
      </div>

      {/* Mid Hills & Trees (Medium Parallax) */}
      <div 
        className="absolute bottom-20 w-[200%] h-48 transition-transform duration-300"
        style={{ transform: `translateX(${treesOffset}%)` }}
      >
        {/* Hills SVG */}
        <svg className="w-full h-full text-[#22c55e] relative" viewBox="0 0 2880 200" preserveAspectRatio="none">
          <path 
            fill="currentColor" 
            stroke="#000" 
            strokeWidth="6"
            d="M0,160 Q400,100 800,150 T1600,120 T2400,160 T2880,140 L2880,200 L0,200 Z"
          />
        </svg>

        {/* Tree Silhouettes scattered on the hills */}
        {/* Tree 1 */}
        <div className="absolute bottom-[40px] left-[150px] w-8 h-16 flex flex-col items-center">
          <div className="w-12 h-12 bg-[#15803d] border-4 border-black rounded-full comic-shadow-sm"></div>
          <div className="w-3 h-6 bg-[#78350f] border-x-4 border-b-4 border-black"></div>
        </div>
        {/* Tree 2 */}
        <div className="absolute bottom-[45px] left-[450px] w-10 h-20 flex flex-col items-center">
          <div className="w-14 h-14 bg-[#16a34a] border-4 border-black rounded-full comic-shadow-sm"></div>
          <div className="w-4 h-8 bg-[#78350f] border-x-4 border-b-4 border-black"></div>
        </div>
        {/* Tree 3 */}
        <div className="absolute bottom-[35px] left-[850px] w-8 h-16 flex flex-col items-center">
          <div className="w-10 h-10 bg-[#15803d] border-4 border-black rounded-full"></div>
          <div className="w-3 h-8 bg-[#78350f] border-x-4 border-b-4 border-black"></div>
        </div>
        {/* Tree 4 */}
        <div className="absolute bottom-[50px] left-[1350px] w-10 h-20 flex flex-col items-center">
          <div className="w-14 h-14 bg-[#16a34a] border-4 border-black rounded-full comic-shadow-sm"></div>
          <div className="w-4 h-8 bg-[#78350f] border-x-4 border-b-4 border-black"></div>
        </div>
        {/* Tree 5 */}
        <div className="absolute bottom-[40px] left-[1850px] w-8 h-16 flex flex-col items-center">
          <div className="w-12 h-12 bg-[#15803d] border-4 border-black rounded-full"></div>
          <div className="w-3 h-6 bg-[#78350f] border-x-4 border-b-4 border-black"></div>
        </div>
      </div>

      {/* Ground Grass / Trail Path (Fast Parallax) */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-[#86efac] border-t-8 border-black z-10">
        
        {/* The Running Road / Trail Path */}
        <div className="absolute inset-x-0 bottom-4 h-20 bg-[#eab308] border-y-4 border-black flex items-center overflow-hidden">
          {/* Dashed Road Divider Lines shifting */}
          <div 
            className="flex gap-12 w-[300%] transition-transform duration-300 ease-out pl-4"
            style={{ transform: `translateX(${roadDecorOffset}%)` }}
          >
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className="w-16 h-3 bg-white border-2 border-black rounded-full flex-shrink-0"></div>
            ))}
          </div>
        </div>

        {/* Trail Flowers / Rocks details */}
        <div 
          className="absolute inset-x-0 bottom-1 h-3 flex gap-24 w-[200%] transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${roadDecorOffset * 0.8}%)` }}
        >
          {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="flex gap-2 items-center">
              <div className="w-4 h-4 bg-red-400 border-2 border-black rounded-full"></div>
              <div className="w-3 h-3 bg-white border-2 border-black rounded-full -ml-2 -mt-2"></div>
            </div>
          ))}
        </div>

        {/* Finish Line (grows/zooms as runner nears 100%) */}
        {/* Standard finish line always visible far ahead at the right end */}
        <div 
          className="absolute bottom-8 right-[10%] z-20 transition-all duration-300"
          style={{
            transform: `scale(${0.6 + (progress * 0.006)})`,
            transformOrigin: 'bottom center',
            opacity: progress > 20 ? 1 : 0.4
          }}
        >
          {/* Finish Line Banner Posts */}
          <div className="relative flex flex-col items-center">
            {/* Checkerboard Finish Line Banner */}
            <div className="bg-white border-4 border-black p-1 text-black font-extrabold flex flex-col items-center comic-shadow-sm rounded-lg">
              <div className="w-32 h-6 flex flex-wrap bg-slate-900 overflow-hidden rounded border-2 border-black">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-4 h-3 ${((Math.floor(i / 4) + (i % 4)) % 2 === 0) ? 'bg-white' : 'bg-black'}`}
                  ></div>
                ))}
              </div>
              <span className="text-[10px] uppercase font-mono tracking-widest mt-0.5">FINISH</span>
            </div>

            {/* Posts */}
            <div className="flex justify-between w-32 -mt-1">
              <div className="w-3 h-20 bg-slate-400 border-x-2 border-b-4 border-black"></div>
              <div className="w-3 h-20 bg-slate-400 border-x-2 border-b-4 border-black"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
