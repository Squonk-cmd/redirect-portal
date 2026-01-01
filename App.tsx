
import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI } from "@google/genai";
import Dropdown from './components/Dropdown';
import LinkResult from './components/LinkResult';
import { CLASSES, SECTIONS, GROUP_LINKS } from './constants';

const App: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [selectedSection, setSelectedSection] = useState<string>('');
  const [aiGreeting, setAiGreeting] = useState<string>('Select your details to join your class group!');
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);

  // Memoized link search
  const foundLink = useMemo(() => {
    if (!selectedClass || !selectedSection) return null;
    return GROUP_LINKS.find(
      (link) => link.class === selectedClass && link.section === selectedSection
    ) || null;
  }, [selectedClass, selectedSection]);

  // Use Gemini to generate a welcoming tip or message based on selection
  useEffect(() => {
    const fetchAiGreeting = async () => {
      if (!selectedClass) return;
      
      setIsLoadingAi(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Create a very short, encouraging 1-sentence welcome message for a student joining the Class ${selectedClass} Telegram group. Make it positive.`,
          config: {
            temperature: 0.7,
            maxOutputTokens: 50,
          }
        });
        setAiGreeting(response.text || 'Welcome to your new class community!');
      } catch (error) {
        console.error("Gemini failed:", error);
        setAiGreeting(`Welcome to Class ${selectedClass}! We're excited to have you.`);
      } finally {
        setIsLoadingAi(false);
      }
    };

    fetchAiGreeting();
  }, [selectedClass]);

  return (
    <div className="max-w-xl mx-auto px-6 py-12 md:py-24">
      {/* Header Section */}
      <header className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-000 rounded-3xl shadow-xl shadow-indigo-200 mb-6">
          {/*<svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>*/}
          <img src="https://ukacollegiate.school/img/UKA_logo.png" alt="ukacollagiatelogo" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
          UKA Collegiate School
        </h1>
        <h3 className="text-slate-500 text-lg font-medium max-w-sm mx-auto leading-relaxed">
          Class Telegram Group Link.
        </h3>
      </header>

      {/* Main Card */}
      <main className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100">
        <div className="mb-10 min-h-[4rem] flex items-center justify-center text-center">
          {isLoadingAi ? (
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          ) : (
            <p className="text-indigo-600 font-semibold italic text-lg leading-snug">
              “{aiGreeting}”
            </p>
          )}
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Dropdown
              label="Which Class?"
              options={CLASSES}
              value={selectedClass}
              onChange={setSelectedClass}
              placeholder="Pick a class..."
            />
            <Dropdown
              label="Which Section?"
              options={SECTIONS}
              value={selectedSection}
              onChange={setSelectedSection}
              placeholder="Pick a section..."
            />
          </div>

          <LinkResult
            link={foundLink}
            isVisible={!!(selectedClass && selectedSection)}
          />
        </div>
      </main>

      {/* Footer Info */}
      <footer className="mt-12 text-center text-slate-400 text-sm">
      <p className="mt-2">Need help? <br />
      <a href="#" className="text-indigo-500 hover:underline font-medium">Contact Support- 01407063434</a></p>
      </footer>
    </div>
  );
};

export default App;
