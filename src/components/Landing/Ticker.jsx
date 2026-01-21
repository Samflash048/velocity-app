import React from 'react';
import { Lightbulb, Quote } from 'lucide-react';

const TIPS = [
  "💡 Tip: Never risk more than 2% of your account on a single trade.",
  "❝ The trend is your friend until the end when it bends. ❞",
  "💡 Tip: Patience is also a position.",
  "❝ Risk comes from not knowing what you are doing. – Warren Buffett ❞",
  "💡 Tip: Don't chase the market. Let the price come to your level.",
  "❝ Cut your losses short and let your winners run. ❞",
  "💡 Tip: Always wait for the candle to close before entering.",
];

export default function Ticker() {
  return (
    <div className="w-full bg-brand-purple/10 border-y border-brand-purple/20 overflow-hidden py-3">
      {/* Container for the scrolling text */}
      <div className="whitespace-nowrap flex animate-scroll w-max">
        
        {/* Set 1 */}
        <div className="flex gap-16 mx-8">
          {TIPS.map((tip, index) => (
            <span key={index} className="text-slate-300 text-sm font-medium flex items-center gap-2">
              {tip.includes("Tip") ? <Lightbulb size={14} className="text-yellow-400"/> : <Quote size={14} className="text-brand-purple"/>}
              {tip.replace("💡 Tip: ", "").replace("❝ ", "").replace(" ❞", "")}
            </span>
          ))}
        </div>

        {/* Set 2 (Duplicate for seamless loop) */}
        <div className="flex gap-16 mx-8">
          {TIPS.map((tip, index) => (
            <span key={`dup-${index}`} className="text-slate-300 text-sm font-medium flex items-center gap-2">
              {tip.includes("Tip") ? <Lightbulb size={14} className="text-yellow-400"/> : <Quote size={14} className="text-brand-purple"/>}
              {tip.replace("💡 Tip: ", "").replace("❝ ", "").replace(" ❞", "")}
            </span>
          ))}
        </div>

      </div>
    </div>
  );
}