import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import CreateReel from "../pages/CreateReel";
import MyReels from "../pages/MyReels";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/create" element={<CreateReel />} />
      <Route path="/reels" element={<MyReels />} />
      
    </Routes>
  );
}