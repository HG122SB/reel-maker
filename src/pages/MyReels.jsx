import React, { useState } from "react";
import ReelCard from "../components/ReelCard";

export default function MyReels() {
  const [searchTerm, setSearchTerm] = useState("");

  // Dummy Data (You can later connect this to backend / localStorage)
  const [reels, setReels] = useState([
    {
      id: 1,
      tamilText: "வெற்றி உன் மனதில் தொடங்குகிறது",
      englishText: "Success begins in your mind",
      bgColor: "#1e3a8a",
      createdAt: "May 30, 2026",
      thumbnail: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      id: 2,
      tamilText: "ஒருபோதும் கைவிடாதே",
      englishText: "Never Give Up",
      bgColor: "#7c3aed",
      createdAt: "May 29, 2026",
      thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    },
    {
      id: 3,
      tamilText: "கனவுகளை நோக்கி நட",
      englishText: "Walk towards your dreams",
      bgColor: "#b45309",
      createdAt: "May 28, 2026",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    },
  ]);

  const filteredReels = reels.filter(reel =>
    reel.englishText.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reel.tamilText.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const deleteReel = (id) => {
    if (window.confirm("Delete this reel?")) {
      setReels(reels.filter(reel => reel.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6 pt-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-bold">📚 My Reels</h1>
            <p className="text-gray-400 mt-1">{reels.length} motivational reels created</p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search reels..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-3xl py-4 pl-12 pr-6 focus:outline-none focus:border-orange-500"
            />
            <span className="absolute left-5 top-4 text-gray-500">🔍</span>
          </div>
        </div>

        {filteredReels.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500">No reels found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredReels.map((reel) => (
              <ReelCard 
                key={reel.id} 
                reel={reel} 
                onDelete={deleteReel}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}