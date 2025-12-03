import Navigation from "../component/Navigation";
import AppRoutes from "../routes/AppRoutes";
import { useState } from "react";
export default function App() {
  const [light, setLight] = useState(true);

  return (
    <div className={`dark: min-h-screen transition-colors duration-300  
      ${light ? "bg-white text-black" : "bg-black text-white"}`}>

      <Navigation light={light} setLight={setLight} />

      <AppRoutes />

    </div>
  );
}
