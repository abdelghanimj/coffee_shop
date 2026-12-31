
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import About from "./about";
import Hero from "./hero";
import Menu from "./menu";
import Navbar from "./Navbar";

function HomePage() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((previousMode) => !previousMode);
  };

  return (
    <>
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <Hero />
      <About />
      <Menu />
    </>
  );
}

export default HomePage;
