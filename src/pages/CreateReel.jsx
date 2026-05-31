import React, { useState, useEffect, useRef } from 'react';
import html2canvas from 'html2canvas';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CreateReel = ({ onClose }) => {
  const previewRef = useRef(null);
  const videoRef = useRef(null);
  const animationRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);
  const recordingRef = useRef(false);
  const startTimeRef = useRef(0);
  const audioContextRef = useRef(null);
  const audioSourceRef = useRef(null);

  // Text States
  const [englishText, setEnglishText] = useState("");
  const [tamilText, setTamilText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);

  // Background
  const [bgColor, setBgColor] = useState("#000000");
  const [bgImage, setBgImage] = useState(null);
  const [bgVideo, setBgVideo] = useState(null);

  // Text Styling
  const [englishFontSize, setEnglishFontSize] = useState(24);
  const [tamilFontSize, setTamilFontSize] = useState(18);
  const [englishColor, setEnglishColor] = useState("#ffffff");
  const [tamilColor, setTamilColor] = useState("#ffbf00");
  const [fontFamily, setFontFamily] = useState("Poppins");
  const [isBold, setIsBold] = useState(true);
  const [textShadow, setTextShadow] = useState(true);

  // Position & Alignment
  const [englishPosition, setEnglishPosition] = useState(30);
  const [tamilPosition, setTamilPosition] = useState(42);
  const [alignment, setAlignment] = useState("left");

  // Reel Settings
  const [duration, setDuration] = useState(15);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingProgress, setRecordingProgress] = useState(0);
  
  // Music
  const [musicFile, setMusicFile] = useState(null);
  const [musicUrl, setMusicUrl] = useState(null);
  const [musicVolume, setMusicVolume] = useState(0.5);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicName, setMusicName] = useState("");

  // Auto Translate
  useEffect(() => {
    const delay = setTimeout(() => {
      if (englishText.trim().length > 2) {
        translateToTamil();
      } else {
        setTamilText("");
      }
    }, 700);
    return () => clearTimeout(delay);
  }, [englishText]);

  // Cleanup music URL on unmount or change
  useEffect(() => {
    return () => {
      if (musicUrl) {
        URL.revokeObjectURL(musicUrl);
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [musicUrl]);

  const translateToTamil = async () => {
    setIsTranslating(true);
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ta&dt=t&q=${encodeURIComponent(englishText)}`;
      const res = await fetch(url);
      const data = await res.json();
      const translated = data[0].map(item => item[0]).join("");
      setTamilText(translated);
    } catch (error) {
      setTamilText("மொழிபெயர்ப்பு தோல்வியுற்றது");
    }
    setIsTranslating(false);
  };

  const handleBgImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (bgVideo) URL.revokeObjectURL(bgVideo);
      setBgVideo(null);
      if (bgImage) URL.revokeObjectURL(bgImage);
      setBgImage(URL.createObjectURL(file));
    }
  };

  const handleBgVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (bgImage) URL.revokeObjectURL(bgImage);
      setBgImage(null);
      if (bgVideo) URL.revokeObjectURL(bgVideo);
      setBgVideo(URL.createObjectURL(file));
    }
  };

  const handleMusicUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      if (musicUrl) {
        URL.revokeObjectURL(musicUrl);
      }
      const url = URL.createObjectURL(file);
      setMusicUrl(url);
      setMusicFile(file);
      setMusicName(file.name);
      toast.success(`🎵 "${file.name}" uploaded!`);
    } else {
      toast.error("Please upload a valid audio file (MP3, WAV, etc.)");
    }
  };

  const playMusic = async () => {
    if (!musicUrl) {
      toast.info("Please upload music first");
      return false;
    }
    
    try {
      if (audioContextRef.current) {
        await audioContextRef.current.close();
      }
      
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const response = await fetch(musicUrl);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await audioContextRef.current.decodeAudioData(arrayBuffer);
      
      audioSourceRef.current = audioContextRef.current.createBufferSource();
      audioSourceRef.current.buffer = audioBuffer;
      
      const gainNode = audioContextRef.current.createGain();
      gainNode.gain.value = musicVolume;
      
      audioSourceRef.current.connect(gainNode);
      gainNode.connect(audioContextRef.current.destination);
      
      audioSourceRef.current.loop = true;
      audioSourceRef.current.start();
      
      setIsMusicPlaying(true);
      return true;
    } catch (error) {
      console.error("Error playing music:", error);
      toast.error("Failed to play music");
      return false;
    }
  };

  const stopMusic = () => {
    if (audioSourceRef.current) {
      try {
        audioSourceRef.current.stop();
      } catch (e) {}
      audioSourceRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().then(() => {
        audioContextRef.current = null;
      });
    }
    setIsMusicPlaying(false);
  };

  const downloadPreviewImage = async () => {
    if (!previewRef.current) return;
    try {
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true });
      const link = document.createElement('a');
      link.download = 'motivational-reel.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.success("✅ Preview Image Downloaded Successfully!");
    } catch (error) {
      toast.error("Failed to download image");
    }
  };

  // ==================== FIXED 9:16 VIDEO EXPORT (No oklab error, forced 9:16 ratio) ====================
  // Add this state near other useStates
const [videoCounter, setVideoCounter] = useState(1);

// ==================== INSTANT VIDEO DOWNLOAD ====================
const downloadReel = async () => {
  if (!previewRef.current) return;

  setIsRecording(true);
  setRecordingProgress(20); // Show quick progress

  try {
    const previewElement = previewRef.current;

    // Fixed 9:16 Resolution (1080x1920) - Perfect for WhatsApp, FB, Insta
    const WIDTH = 1080;
    const HEIGHT = 1920;

    // Capture preview as image (only once - very fast)
    const canvas = await html2canvas(previewElement, {
      scale: 2,
      useCORS: true,
      backgroundColor: bgColor,
      width: previewElement.offsetWidth,
      height: previewElement.offsetHeight,
    });

    // Create video canvas
    const videoCanvas = document.createElement('canvas');
    videoCanvas.width = WIDTH;
    videoCanvas.height = HEIGHT;
    const ctx = videoCanvas.getContext('2d');

    const stream = videoCanvas.captureStream(30);
    let finalStream = stream;

    // Add music if uploaded
    if (musicUrl) {
      await playMusic();
      const audioDestination = audioContextRef.current.createMediaStreamDestination();
      const gainNode = audioContextRef.current.createGain();
      gainNode.gain.value = musicVolume;

      if (audioSourceRef.current) {
        audioSourceRef.current.connect(gainNode);
        gainNode.connect(audioDestination);
      }

      finalStream = new MediaStream([
        ...stream.getVideoTracks(),
        ...audioDestination.stream.getAudioTracks()
      ]);
    }

    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';

    mediaRecorderRef.current = new MediaRecorder(finalStream, {
      mimeType,
      videoBitsPerSecond: 6000000,
    });

    const chunks = [];

    mediaRecorderRef.current.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    mediaRecorderRef.current.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType });
      const url = URL.createObjectURL(blob);

      const fileName = `Motivational-Video-${videoCounter}.webm`;

      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      URL.revokeObjectURL(url);

      toast.success(`✅ ${fileName} Downloaded Successfully!`);

      setIsRecording(false);
      setRecordingProgress(0);
      setVideoCounter(prev => prev + 1);

      if (musicUrl) stopMusic();
    };

    // Start recording
    mediaRecorderRef.current.start();

    // Draw the same image for entire duration (this makes it instant)
    const fps = 30;
    const totalFrames = duration * fps;
    let frameCount = 0;

    const drawFrame = () => {
     ctx.clearRect(0, 0, WIDTH, HEIGHT);

// Black background
ctx.fillStyle = "#000000";
ctx.fillRect(0, 0, WIDTH, HEIGHT);

// Maintain exact 9:16 aspect ratio
const sourceWidth = canvas.width;
const sourceHeight = canvas.height;

const scale = Math.min(
  WIDTH / sourceWidth,
  HEIGHT / sourceHeight
);

const drawWidth = sourceWidth * scale;
const drawHeight = sourceHeight * scale;

const x = (WIDTH - drawWidth) / 2;
const y = (HEIGHT - drawHeight) / 2;

ctx.drawImage(
  canvas,
  0,
  0,
  sourceWidth,
  sourceHeight,
  x,
  y,
  drawWidth,
  drawHeight
);

      frameCount++;

      if (frameCount < totalFrames) {
        setRecordingProgress(Math.floor((frameCount / totalFrames) * 100));
        setTimeout(drawFrame, 1000 / fps);
      } else {
        mediaRecorderRef.current.stop();
      }
    };

    drawFrame();

  } catch (error) {
    console.error(error);
    toast.error("Failed to create video");
    setIsRecording(false);
    setRecordingProgress(0);
    if (musicUrl) stopMusic();
  }
};

  const previewStyle = {
    backgroundColor: bgColor,
    backgroundImage: bgImage ? `url(${bgImage})` : 'none',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 to-black text-white p-3 sm:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
            <span className="text-orange-500">🎬</span>
            Create Motivational Reel
          </h2>
          <button onClick={onClose} className="text-3xl text-gray-400 hover:text-white transition hover:rotate-90">
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          
          {/* PREVIEW - 9:16 Ratio (Strict Aspect) */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-[320px] xs:max-w-[280px] sm:max-w-[360px] md:max-w-[380px] lg:max-w-[420px] aspect-[9/16] rounded-3xl overflow-hidden border-8 border-zinc-800 shadow-2xl">
              <div
                ref={previewRef}
                className="relative w-full h-full"
                style={previewStyle}
              >
                {bgVideo && (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                    src={bgVideo}
                  />
                )}

                {isRecording && (
                  <div className="absolute top-4 left-4 right-4 bg-black/70 backdrop-blur-md rounded-full px-4 py-2 z-20 flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Recording {recordingProgress}%</span>
                    <div className="flex-1 h-1.5 bg-zinc-700 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 transition-all" style={{ width: `${recordingProgress}%` }} />
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-8 z-10">
                  <div
                    className={`break-words leading-tight transition-all ${isBold ? 'font-bold' : ''}`}
                    style={{
                      fontSize: `${englishFontSize}px`,
                      color: englishColor,
                      fontFamily: fontFamily,
                      textAlign: alignment,
                      position: 'absolute',
                      top: `${englishPosition}%`,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      textShadow: textShadow ? '0 4px 25px rgba(0,0,0,0.85)' : 'none',
                      width: '90%',
                    }}
                  >
                    {englishText || "YOUR MOTIVATIONAL TEXT"}
                  </div>

                  <div
                    className={`break-words leading-tight transition-all ${isBold ? 'font-bold' : ''}`}
                    style={{
                      fontSize: `${tamilFontSize}px`,
                      color: tamilColor,
                      fontFamily: fontFamily,
                      textAlign: alignment,
                      position: 'absolute',
                      top: `${tamilPosition}%`,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      textShadow: textShadow ? '0 4px 25px rgba(0,0,0,0.85)' : 'none',
                      width: '90%',
                    }}
                  >
                    {tamilText || "உங்கள் உத்வேகமூட்டும் செய்தி"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CONTROLS - Fully Responsive */}
          <div className="space-y-6 overflow-y-auto max-h-[85vh] pr-2">
            {/* English Input */}
            <div className="bg-zinc-900/90 backdrop-blur-sm p-5 rounded-3xl border border-zinc-800">
              <label className="block text-lg font-semibold mb-3 text-orange-400">
                📝 English Text (Auto → Tamil)
              </label>
              <textarea
                value={englishText}
                onChange={(e) => setEnglishText(e.target.value)}
                className="w-full h-28 bg-zinc-950 border border-zinc-700 rounded-2xl p-4 resize-none focus:border-orange-500 focus:outline-none"
                placeholder="Type your motivational message..."
              />
              {isTranslating && <p className="text-blue-400 text-sm mt-2">🔄 Translating...</p>}
            </div>

            {/* Text Settings */}
            <div className="bg-zinc-900/90 backdrop-blur-sm p-5 rounded-3xl border border-zinc-800">
              <h3 className="text-orange-400 font-semibold mb-4">✨ Text Settings</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-400 mb-2">English</p>
                  <input type="range" min="20" max="48" value={englishFontSize} onChange={(e) => setEnglishFontSize(Number(e.target.value))} className="w-full accent-orange-500" />
                  <p className="text-xs text-center mt-1">{englishFontSize}px</p>
                  <input type="color" value={englishColor} onChange={(e) => setEnglishColor(e.target.value)} className="w-full h-10 mt-3 rounded-xl" />
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-2">Tamil</p>
                  <input type="range" min="18" max="55" value={tamilFontSize} onChange={(e) => setTamilFontSize(Number(e.target.value))} className="w-full accent-orange-500" />
                  <p className="text-xs text-center mt-1">{tamilFontSize}px</p>
                  <input type="color" value={tamilColor} onChange={(e) => setTamilColor(e.target.value)} className="w-full h-10 mt-3 rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-6">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Font</label>
                  <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} className="w-full bg-zinc-800 rounded-2xl p-3 text-sm">
                    <option value="Poppins">Poppins</option>
                    <option value="Inter">Inter</option>
                    <option value="Arial">Arial</option>
                    <option value="Georgia">Georgia</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Weight</label>
                  <button onClick={() => setIsBold(!isBold)} className={`w-full py-3 rounded-2xl text-sm font-medium ${isBold ? 'bg-orange-600' : 'bg-zinc-800'}`}>
                    {isBold ? 'Bold ✓' : 'Normal'}
                  </button>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Shadow</label>
                  <button onClick={() => setTextShadow(!textShadow)} className={`w-full py-3 rounded-2xl text-sm font-medium ${textShadow ? 'bg-orange-600' : 'bg-zinc-800'}`}>
                    {textShadow ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
            </div>

            {/* Position & Alignment */}
            <div className="bg-zinc-900/90 backdrop-blur-sm p-5 rounded-3xl border border-zinc-800">
              <h3 className="text-orange-400 font-semibold mb-4">📍 Position</h3>
              <div className="space-y-5">
                <div>
                  <label className="text-sm">English Position: {englishPosition}%</label>
                  <input type="range" min="15" max="70" value={englishPosition} onChange={(e) => setEnglishPosition(Number(e.target.value))} className="w-full accent-orange-500" />
                </div>
                <div>
                  <label className="text-sm">Tamil Position: {tamilPosition}%</label>
                  <input type="range" min="35" max="85" value={tamilPosition} onChange={(e) => setTamilPosition(Number(e.target.value))} className="w-full accent-orange-500" />
                </div>
              </div>

              <div className="mt-6">
                <label className="text-sm block mb-2">Alignment</label>
                <div className="flex gap-2">
                  {['left', 'center', 'right'].map((a) => (
                    <button
                      key={a}
                      onClick={() => setAlignment(a)}
                      className={`flex-1 py-3 rounded-2xl text-sm capitalize ${alignment === a ? 'bg-orange-600' : 'bg-zinc-800 hover:bg-zinc-700'}`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Background */}
            <div className="bg-zinc-900/90 backdrop-blur-sm p-5 rounded-3xl border border-zinc-800">
              <h3 className="text-orange-400 font-semibold mb-4">🎨 Background</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm mb-1 block">Color</label>
                  <input type="color" value={bgColor} onChange={(e) => { setBgColor(e.target.value); setBgImage(null); setBgVideo(null); }} className="w-full h-12 rounded-2xl" />
                </div>
                <div>
                  <label className="text-sm mb-1 block">Image</label>
                  <label className="block bg-zinc-800 hover:bg-zinc-700 text-center py-3 rounded-2xl cursor-pointer text-sm">
                    📷 Upload Image
                    <input type="file" accept="image/*" onChange={handleBgImageUpload} className="hidden" />
                  </label>
                </div>
                <div className="col-span-2">
                  <label className="text-sm mb-1 block">Video</label>
                  <label className="block bg-zinc-800 hover:bg-zinc-700 text-center py-3 rounded-2xl cursor-pointer text-sm">
                    🎥 Upload MP4 Video
                    <input type="file" accept="video/*" onChange={handleBgVideoUpload} className="hidden" />
                  </label>
                </div>
              </div>
            </div>

            {/* Music Upload & Controls */}
            <div className="bg-zinc-900/90 backdrop-blur-sm p-5 rounded-3xl border border-zinc-800">
              <h3 className="text-orange-400 font-semibold mb-4">🎵 Background Music</h3>
              <div className="space-y-4">
                <div>
                  <label className="block bg-zinc-800 hover:bg-zinc-700 text-center py-3 rounded-2xl cursor-pointer text-sm">
                    🎵 Upload Music (MP3, WAV)
                    <input type="file" accept="audio/*" onChange={handleMusicUpload} className="hidden" />
                  </label>
                  {musicName && (
                    <p className="text-xs text-gray-400 mt-2 text-center truncate">🎧 {musicName}</p>
                  )}
                </div>
                
                {musicUrl && (
                  <>
                    <div>
                      <label className="text-sm text-gray-300 block mb-2">Volume: {Math.round(musicVolume * 100)}%</label>
                      <input 
                        type="range" 
                        min="0" 
                        max="1" 
                        step="0.01"
                        value={musicVolume} 
                        onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                        className="w-full accent-orange-500"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={isMusicPlaying ? stopMusic : () => playMusic()}
                        className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${isMusicPlaying ? 'bg-red-600 hover:bg-red-500' : 'bg-green-600 hover:bg-green-500'}`}
                      >
                        {isMusicPlaying ? '⏸️ Stop Music' : '▶️ Preview Music'}
                      </button>
                    </div>
                  </>
                )}
                <p className="text-xs text-gray-500 text-center">Music will be embedded in exported video</p>
              </div>
            </div>

            {/* Duration & Actions */}
            <div className="flex flex-col gap-3 pt-4">
              <div className="flex gap-2">
                {[10, 15, 30].map((sec) => (
                  <button
                    key={sec}
                    onClick={() => setDuration(sec)}
                    className={`flex-1 py-3 rounded-2xl font-medium ${duration === sec ? 'bg-orange-600' : 'bg-zinc-800 hover:bg-zinc-700'}`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>

              <button onClick={downloadPreviewImage} className="bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-semibold text-lg transition">
                📸 Download Preview (PNG)
              </button>

              <button
                onClick={downloadReel}
                disabled={isRecording}
                className={`py-4 rounded-2xl font-semibold text-lg transition ${isRecording ? 'bg-gray-600' : 'bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500'}`}
              >
                {isRecording ? `🎥 Recording ${recordingProgress}%` : `⬇️ Export Video (${duration}s)`}
              </button>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={3000} theme="dark" />
    </div>
  );
};

export default CreateReel;