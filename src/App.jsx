import React, { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Lazy load Home
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Project = lazy(() => import("./pages/Projects"));
const Skills = lazy(() => import("./pages/Skills"));
const Experience = lazy(() => import("./pages/Experience"));
const Education = lazy(() => import("./pages/Education"));

// Spinner fallback
const Spinner = () => (
  <div className="flex justify-center items-center h-screen bg-gradient-to-br from-gray-50 to-red-50">
    <div className="w-32 h-32 border-8 border-red-500 border-t-transparent border-r-yellow-400 border-b-green-400 border-l-blue-500 rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <>
      <Navbar />
      <div className="pt-[75px]">
        <Suspense fallback={<Spinner />}>
          <Home />
          <About />
          <Project />
          <Skills />
          <Experience />
          <Education />
        </Suspense>
      </div>
      <Footer />
    </>
  );
}

export default App;
