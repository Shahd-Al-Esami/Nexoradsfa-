import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import MainLayouts from "./components/layouts/MainLayouts";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import SplashScreen from "./components/SplashScreen";

const App = () => {
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashDone = () => {
    window.__NEXORA_SPLASH_DONE__ = true;
    window.dispatchEvent(new CustomEvent("nexora:splash-done"));
    setSplashDone(true);
  };

  return (
    <>
      {!splashDone && <SplashScreen onDone={handleSplashDone} />}

      <Routes>
        <Route element={<MainLayouts />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="*" element={<Navigate to="/NotFound404" replace />} />
        <Route path="/NotFound404" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default App;