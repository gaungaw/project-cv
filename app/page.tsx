// app/page.tsx - VERSI DIOPTIMALKAN
import HeroSection from "./components/sections/HeroSection";
import RightSidebar from "./components/layouts/RightSideBar";
import EducationSection from "./components/sections/Education";
import ExperienceSection from "./components/sections/Experience";
import SkillsSection from "./components/sections/Skills";
import SimpleChatbot from "./components/Chatbot";

export default function Home() {
  return (
    <div className="min-h-screen p-3">
      {/* Container utama untuk 1 layar */}
      <div className="min-h-screen flex flex-col">
        
        {/* Welcome - ambil 30% tinggi */}
        <div className="grow flex items-end justify-center pb-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <div className="w-12 h-0.5 bg-gray-300 dark:bg-gray-600"></div>
              <div className="mx-4">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                  Hello There!
                </h1>
              </div>
              <div className="w-12 h-0.5 bg-gray-300 dark:bg-gray-600"></div>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Welcome to my professional journey
            </p>
          </div>
        </div>
        
        {/* Hero - ambil 70% tinggi */}
        <div className="grow pr-0 lg:pr-64">
          <HeroSection />
        </div>
      </div>
      
      {/* EducationSection */}
      <div className="pr-0 lg:pr-64">
        <EducationSection/>
      </div>

      {/* ExperienceSection */}
      <div className="pr-0 lg:pr-64">
        <ExperienceSection/>
      </div>

      {/* SkillsSection */}
      <div className="pr-0 lg:pr-64">
        <SkillsSection/>
      </div>
      
      {/* RightSidebar - DI LUAR flex container */}
      <div className="fixed right-4 top-32 w-60">
        <RightSidebar />
      </div>

      <SimpleChatbot/>
    </div>
  );
}