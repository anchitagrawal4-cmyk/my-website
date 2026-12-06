import {useState} from 'react';
import {Commodity} from '../data/commodities';

interface CommodityVisualProps {
  commodity: Commodity;
  className?: string;
}

export function CommodityVisual({commodity, className = ''}: CommodityVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (commodity.imagePath && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#EDE7DA] ${className}`}>
        <img
          src={commodity.imagePath}
          alt={`${commodity.name} (${commodity.botanicalName}), agricultural commodity for bulk B2B supply`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECE5D7] ${className}`}>
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F1ECE1] to-[#E2D9C8]">
        <span className="font-mono text-xs tracking-wider text-[#4E5A52] uppercase">
          {commodity.botanicalName}
        </span>
        <span className="mt-2 font-display text-xl font-semibold text-[#1A241E]">
          {commodity.name}
        </span>
      </div>
    </div>
  );
}
