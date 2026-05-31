import React from "react";
import { Download, Edit, Trash2, Play } from "lucide-react";

const ReelCard = ({ reel, onDelete }) => {
  return (
    <div className="group bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-orange-500 transition-all duration-300">
      {/* Preview */}
      <div 
        className="relative aspect-[9/16] flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: reel.bgColor }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="text-center px-6 z-10">
          <p className="text-lg font-bold text-white leading-tight mb-4">
            {reel.tamilText}
          </p>
          <p className="text-sm text-orange-300">
            {reel.englishText}
          </p>
        </div>

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
          <div className="w-16 h-16 bg-black/70 rounded-full flex items-center justify-center backdrop-blur-sm">
            <Play size={32} className="text-white ml-1" />
          </div>
        </div>

        {/* Date */}
        <div className="absolute top-3 right-3 bg-black/60 text-xs px-3 py-1 rounded-full">
          {reel.createdAt}
        </div>
      </div>

      {/* Card Info */}
      <div className="p-5">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-white">{reel.englishText}</h3>
            <p className="text-xs text-gray-500 mt-1">Motivational Reel</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-6">
          <button className="flex-1 bg-zinc-800 hover:bg-zinc-700 py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2 transition-all">
            <Edit size={18} />
            Edit
          </button>

          <button 
            onClick={() => alert("Downloading Reel...")}
            className="flex-1 bg-orange-600 hover:bg-orange-700 py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2 transition-all"
          >
            <Download size={18} />
            Download
          </button>

          <button 
            onClick={() => onDelete(reel.id)}
            className="p-3 bg-zinc-800 hover:bg-red-600/20 hover:text-red-500 rounded-2xl transition-all"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReelCard;