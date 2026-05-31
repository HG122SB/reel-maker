import { useState } from 'react';
import Navbar from "../components/Navbar";
import CreateReel from "../pages/CreateReel";   // ← Updated

export default function Dashboard() {
  const [showStudio, setShowStudio] = useState(false);

  return (
    <>
      <Navbar />

      {!showStudio ? (
        <div className="min-h-screen bg-gray-950 text-white pt-20">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h1 className="text-5xl font-bold mb-6">
              Welcome to <span className="text-orange-500">beleive yourself official channel</span>
            </h1>
            <p className="text-xl text-gray-400 mb-12">
              Create powerful motivational reels in Tamil and English
            </p>

            <button
              onClick={() => setShowStudio(true)}
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 
                         px-12 py-6 rounded-3xl text-2xl font-semibold transition-all active:scale-95 shadow-xl"
            >
              🎬 Create New Reel
            </button>

            <p className="text-sm text-gray-500 mt-8">
              Type in English → Auto Translate to Tamil
            </p>
          </div>
        </div>
      ) : (
        <CreateReel onClose={() => setShowStudio(false)} />   // ← Updated
      )}
    </>
  );
}