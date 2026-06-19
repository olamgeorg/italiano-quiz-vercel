import React from "react";
import { 
  BookOpen, 
  Award, 
  MessageSquare, 
  HelpCircle, 
  ChevronRight, 
  Volume2, 
  RotateCcw, 
  Flame, 
  CheckCircle2, 
  AlertCircle, 
  Lightbulb, 
  Globe, 
  TrendingUp, 
  GraduationCap, 
  Layers,
  ArrowLeft,
  Sparkles
} from "lucide-react";
import { TopicInfo, UserStats, QuizQuestion, Level } from "../types";

interface DesignProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  level: Level;
  setLevel: (lvl: Level) => void;
  selectedTopicId: string | null;
  setSelectedTopicId: (id: string | null) => void;
  stats: UserStats;
  resetAllStats: () => void;
  questionIndex: number;
  setQuestionIndex: React.Dispatch<React.SetStateAction<number>>;
  currentQuestion: QuizQuestion | null;
  selectedOption: string | null;
  handleOptionSelect: (option: string) => void;
  isAnswered: boolean;
  isCorrect: boolean;
  handleNextQuestion: () => void;
  showTranslationHelp: boolean;
  setShowTranslationHelp: React.Dispatch<React.SetStateAction<boolean>>;
  chatInput: string;
  setChatInput: (input: string) => void;
  chatMessages: Array<{ sender: "user" | "bot"; text: string }>;
  isChatLoading: boolean;
  sendChatMessage: (textToSend: string) => Promise<void>;
  chatEndRef: React.RefObject<HTMLDivElement | null>;
  speakItalianText: (text: string) => void;
  currentDesign: string;
  setCurrentDesign: (design: string) => void;
  topics: TopicInfo[];
  vocabDb: Array<{ italian: string; german: string; category: string }>;
  topicProgress?: Record<string, number>;
}

export default function ModernLearning({
  activeTab,
  setActiveTab,
  level,
  setLevel,
  selectedTopicId,
  setSelectedTopicId,
  stats,
  resetAllStats,
  questionIndex,
  setQuestionIndex,
  currentQuestion,
  selectedOption,
  handleOptionSelect,
  isAnswered,
  isCorrect,
  handleNextQuestion,
  showTranslationHelp,
  setShowTranslationHelp,
  chatInput,
  setChatInput,
  chatMessages,
  isChatLoading,
  sendChatMessage,
  chatEndRef,
  speakItalianText,
  currentDesign,
  setCurrentDesign,
  topics,
  vocabDb,
  topicProgress
}: DesignProps) {

  const renderTopicIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-indigo-600" };
    switch (iconName) {
      case "BookOpen": return <BookOpen {...props} />;
      case "Layers": return <Layers {...props} />;
      case "HelpCircle": return <HelpCircle {...props} />;
      case "Globe": return <Globe {...props} />;
      case "TrendingUp": return <TrendingUp {...props} />;
      default: return <BookOpen {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50/70 via-white to-pink-50/30 text-slate-800 flex flex-col font-sans">
      
      {/* Design Switcher Bar (Playful, Colorful tag) */}
      <div className="bg-indigo-600/10 border-b border-indigo-100 px-4 py-2 flex justify-between items-center text-xs text-indigo-700 font-semibold shrink-0">
        <span className="flex items-center gap-1">✨ Stil: <strong className="text-indigo-900">Modern Learning</strong></span>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentDesign("1")} 
            className="px-2.5 py-1 rounded bg-white/60 hover:bg-white text-slate-600 transition"
          >
            Minimal
          </button>
          <button 
            onClick={() => setCurrentDesign("2")} 
            className="px-2.5 py-1 rounded bg-[#ffcc00] border border-yellow-500 font-extrabold text-slate-800"
          >
            Modern
          </button>
          <button 
            onClick={() => setCurrentDesign("3")} 
            className="px-2.5 py-1 rounded bg-white/60 hover:bg-white text-slate-600 transition"
          >
            Compact Pro
          </button>
        </div>
      </div>

      {/* Playful Header */}
      <header className="bg-white border-b-[3px] border-slate-100 py-4 px-6 shrink-0">
        <div className="max-w-[600px] mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 tracking-tight">
              italiano
            </span>
            <div id="flag-modern" className="w-5 h-5 rounded-full overflow-hidden flex shadow-sm animate-pulse">
              <div className="w-1/3 bg-[#009246]" />
              <div className="w-1/3 bg-white" />
              <div className="w-1/3 bg-[#ce2b37]" />
            </div>
          </div>

          {(selectedTopicId !== null || activeTab !== "quiz") && (
            <button
              onClick={() => {
                if (selectedTopicId !== null) {
                  setSelectedTopicId(null);
                } else {
                  setActiveTab("quiz");
                }
              }}
              className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-2xl border-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-50 active:translate-y-1 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Zurück
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-[92%] sm:w-full max-w-[600px] mx-auto py-6 sm:py-8 space-y-6 sm:space-y-8 pb-32">
        
        {/* TAB 1: QUIZ / LESSONS */}
        {activeTab === "quiz" && (
          <div className="space-y-6 sm:space-y-8">
            {!selectedTopicId ? (
              // MENU SELECTION
              <div className="space-y-6 sm:space-y-8 animate-fadeIn">
                
                {/* Colorful Hero Greeting Card */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-[24px] p-6 sm:p-8 shadow-lg relative overflow-hidden">
                  <div className="space-y-2 relative z-10">
                    <span className="inline-flex gap-1 items-center bg-white/20 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
                      <Sparkles className="w-3.5 h-3.5" /> Lernabenteuer
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                      Bereit für Italienisch?
                    </h2>
                    <p className="text-indigo-100 text-xs sm:text-sm leading-relaxed">
                      Spielfreundliche, interaktive Grammatikkurse optimiert für deinen Integrationsfortschritt.
                    </p>
                  </div>

                  {/* Decorative background shape */}
                  <div className="absolute right-[-20px] bottom-[-20px] w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                </div>

                {/* Duolingo level switcher tabs */}
                <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1.5 h-14 border border-slate-200">
                  <button 
                    onClick={() => setLevel("A1")}
                    className={`flex-1 font-black text-sm sm:text-base rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      level === "A1" 
                        ? "bg-[#ffcc00] text-slate-800 shadow-md border-b-4 border-yellow-600" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    🌱 Level A1
                  </button>
                  <button 
                    onClick={() => setLevel("A2")}
                    className={`flex-1 font-black text-sm sm:text-base rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                      level === "A2" 
                        ? "bg-[#ffcc00] text-slate-800 shadow-md border-b-4 border-yellow-600" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    🏆 Level A2
                  </button>
                </div>

                {/* Duolingo Category list (extra-rounded cards with thick borders) */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center px-1">
                    <h3 className="text-base font-black text-slate-800 block">Kurs-Sektionen</h3>
                    <span className="text-xs font-bold text-indigo-600 animate-pulse bg-indigo-50 px-2.5 py-1 rounded-full">
                      Offline-Aktiviert ⚡
                    </span>
                  </div>

                  <div className="space-y-4">
                    {topics.map((topic) => (
                      <button 
                        key={topic.id}
                        className="w-full bg-white hover:bg-slate-50/50 border-2 border-b-[6px] border-slate-200 hover:border-slate-300 rounded-[22px] p-5 transition-all text-left flex items-center gap-4 cursor-pointer active:translate-y-1 active:border-b-2"
                        onClick={() => {
                          setSelectedTopicId(topic.id);
                          setQuestionIndex(0);
                        }}
                      >
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 border-2 border-indigo-100 flex items-center justify-center shrink-0">
                          {renderTopicIcon(topic.iconName)}
                        </div>
                        <div className="flex-1 space-y-1 min-w-0">
                          <div className="flex items-center justify-between gap-1.5">
                            <h4 className="text-base font-bold text-slate-800">
                              {topic.titleGerman}
                            </h4>
                            <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase shrink-0">
                              {topic.titleItalian}
                            </span>
                          </div>
                          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-1">
                            {topic.descriptionGerman}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Secondary buttons */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <button
                    onClick={() => setActiveTab("fibel")}
                    className="bg-white hover:bg-indigo-50/30 border-2 border-b-[5px] border-slate-200 rounded-[20px] p-4 text-center cursor-pointer transition active:translate-y-[2px] active:border-b-2 flex flex-col items-center justify-center gap-1.5 min-h-[96px]"
                  >
                    <Lightbulb className="w-6 h-6 text-amber-500" />
                    <span className="text-xs font-black text-slate-700">Fibel</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("wortschatz")}
                    className="bg-white hover:bg-pink-50/30 border-2 border-b-[5px] border-slate-200 rounded-[20px] p-4 text-center cursor-pointer transition active:translate-y-[2px] active:border-b-2 flex flex-col items-center justify-center gap-1.5 min-h-[96px]"
                  >
                    <Layers className="w-6 h-6 text-pink-500" />
                    <span className="text-xs font-black text-slate-700">Karten</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("progress")}
                    className="bg-white hover:bg-emerald-50/30 border-2 border-b-[5px] border-slate-200 rounded-[20px] p-4 text-center cursor-pointer transition active:translate-y-[2px] active:border-b-2 flex flex-col items-center justify-center gap-1.5 min-h-[96px]"
                  >
                    <GraduationCap className="w-6 h-6 text-emerald-500" />
                    <span className="text-xs font-black text-slate-700">Erfolge</span>
                  </button>
                </div>

              </div>
            ) : (
              
              // ACTIVE LESSON CONTAINER
              <div className="bg-white border-2 border-b-[8px] border-slate-200 rounded-[28px] p-6 sm:p-8 space-y-6 sm:space-y-8 animate-fadeIn">
                
                {/* Lesson Header with beautiful Progress percentage representation */}
                <div className="flex items-center justify-between border-b-2 border-slate-100 pb-4">
                  <span className="text-sm font-black text-white bg-indigo-600 px-3.5 py-1.5 rounded-2xl uppercase tracking-wider animate-pulse">
                    Frage {questionIndex + 1}
                  </span>
                  
                  <span className="text-xs text-slate-500 font-extrabold bg-slate-100 px-2.5 py-1 rounded-xl">
                    {topics.find(t => t.id === selectedTopicId)?.titleGerman}
                  </span>
                </div>

                {currentQuestion ? (
                  <div className="space-y-6">
                    
                    {/* TTS readout speaker */}
                    <div className="flex justify-between items-center gap-3 bg-slate-50 p-2.5 rounded-2xl border border-slate-150">
                      <p className="text-xs font-bold text-slate-500">
                        Übersetze oder ergänze den italienischen Satz:
                      </p>
                      <button 
                        onClick={() => speakItalianText(currentQuestion.italianText)}
                        className="h-10 px-4 flex items-center gap-1.5 text-xs text-indigo-700 bg-indigo-100/75 hover:bg-indigo-100 rounded-xl transition font-black cursor-pointer shrink-0 border-b-[3px] border-indigo-200 active:translate-y-0.5"
                      >
                        <Volume2 className="w-4 h-4 text-indigo-600" />
                        Aussprache
                      </button>
                    </div>

                    {/* Clean formatted question label, size 22 */}
                    <div className="py-4 bg-slate-50/50 rounded-[20px] border-2 border-dashed border-slate-200 p-4">
                      <p className="text-[22px] font-black text-slate-800 text-center leading-relaxed">
                        {currentQuestion.promptText}
                      </p>
                    </div>

                    {/* Accordeon Translation toggle */}
                    <div className="border-t border-slate-100 pt-3 text-center">
                      <button
                        type="button"
                        onClick={() => setShowTranslationHelp(prev => !prev)}
                        className="mx-auto inline-flex items-center gap-1 text-xs text-indigo-600 font-black cursor-pointer hover:underline"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        {showTranslationHelp ? "Deutsche Hilfe schließen 🙈" : "Deutsche Hilfe nötig? 🤔"}
                      </button>
                      
                      {showTranslationHelp && (
                        <div className="mt-2.5 text-center text-sm text-indigo-900 bg-indigo-50 p-3 rounded-xl border border-indigo-100 animate-fadeIn font-extrabold max-w-sm mx-auto">
                          {currentQuestion.translationText}
                        </div>
                      )}
                    </div>

                    {/* Options list, min 48px height, 3D bottom press style */}
                    <div className="space-y-3 pt-2">
                      {currentQuestion.options.map((option, idx) => {
                        const isThisOptionSelected = selectedOption === option;
                        const isCorrectOption = option === currentQuestion.correctAnswer;
                        
                        let btnStyle = "bg-white border-2 border-b-[6px] border-slate-200 text-slate-855 hover:bg-slate-50/40 active:translate-y-[2px] active:border-b-2";
                        let statusIcon = null;

                        if (isAnswered) {
                          if (isCorrectOption) {
                            btnStyle = "bg-emerald-50 border-emerald-400 border-b-[6px] border-b-emerald-600 text-emerald-800 font-extrabold";
                            statusIcon = <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
                          } else if (isThisOptionSelected) {
                            btnStyle = "bg-rose-50 border-rose-300 border-b-[6px] border-b-rose-500 text-rose-800 font-extrabold";
                            statusIcon = <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />;
                          } else {
                            btnStyle = "bg-white border-slate-100 text-slate-300 opacity-40 hover:bg-white";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswered}
                            onClick={() => handleOptionSelect(option)}
                            className={`w-full min-h-[54px] py-4 px-5 text-left text-base rounded-[20px] flex items-center justify-between gap-4 transition-all cursor-pointer ${btnStyle}`}
                          >
                            <div className="flex items-center gap-3.5">
                              <span className="w-9 h-9 rounded-full bg-indigo-55 border-2 border-indigo-200 text-indigo-750 font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">
                                {["A", "B", "C", "D"][idx]}
                              </span>
                              <span className="font-extrabold text-base text-slate-800 leading-normal">{option}</span>
                            </div>
                            {statusIcon}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanations revealed bottom section */}
                    {isAnswered && (
                      <div className="space-y-4 pt-4 border-t border-slate-150 animate-fadeIn">
                        
                        <div className={`p-4 rounded-2xl flex items-start gap-3 border-2 ${
                          isCorrect 
                            ? "bg-emerald-50 text-emerald-900 border-emerald-300" 
                            : "bg-rose-50 text-rose-900 border-rose-200"
                        }`}>
                          <div className="pt-0.5">
                            {isCorrect 
                              ? <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              : <AlertCircle className="w-4 h-4 text-rose-600" />
                            }
                          </div>
                          <div>
                            <p className="text-xs font-black uppercase tracking-wider">
                              {isCorrect ? "Super gelöst! Correcto 🎉" : "Schade! Leider falsch"}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-600 mt-1">
                              {isCorrect 
                                ? "Fantastisch gemacht. Steigere deine Serie weiter!" 
                                : `Die richte Variante lautet: "${currentQuestion.correctAnswer}".`
                              }
                            </p>
                          </div>
                        </div>

                        {/* Grammatik-Tutor advice info */}
                        <div className="bg-amber-50/50 rounded-2xl p-4 border border-amber-200/80 space-y-1">
                          <div className="flex items-center gap-1 text-amber-700 font-black text-xs uppercase tracking-wider">
                            <Lightbulb className="w-4 h-4" />
                            <span>Luca Grammatik-Erklärung:</span>
                          </div>
                          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                            {currentQuestion.explanationInGerman}
                          </p>
                        </div>

                        {/* PRIMARY CALL TO ACTION (Duolingo Yellow check button) */}
                        <button
                          onClick={handleNextQuestion}
                          className="w-full min-h-[48px] py-4 bg-[#ffcc00] hover:bg-yellow-400 text-slate-850 font-black text-base rounded-[18px] transition border-b-[5px] border-yellow-600 hover:border-b-[3px] active:translate-y-0.5 flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                        >
                          Weiter und punkten
                          <ChevronRight className="w-5 h-5 text-slate-900" />
                        </button>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="text-center py-10">
                    <p className="text-slate-400 font-bold">Lade Übung...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CHAT WITH LUCA (AI TEACHER) */}
        {activeTab === "chat" && (
          <div className="bg-white border-2 border-b-[8px] border-slate-200 rounded-[24px] p-5 sm:p-6 flex flex-col h-[70vh] sm:h-[550px] shadow-sm animate-fadeIn">
            
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-indigo-50 border-2 border-indigo-100 font-bold text-lg select-none">
                  👨‍🏫
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-1">
                    Luca • Grammatik Coach
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </h3>
                  <p className="text-[10px] sm:text-xs text-slate-400">Tippe auf den grünen Button um vorzulesen</p>
                </div>
              </div>
            </div>

            {/* Chat list */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 px-1 scrollbar-thin">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl p-4 text-sm sm:text-base leading-relaxed border-2 ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white border-indigo-700 rounded-br-none"
                      : "bg-slate-50 text-slate-800 border-slate-150 rounded-bl-none"
                  }`}>
                    <div className="whitespace-pre-line font-medium leading-relaxed font-sans select-text">{msg.text}</div>
                    
                    {msg.sender === "bot" && (
                      <button
                        onClick={() => speakItalianText(msg.text)}
                        className="mt-2.5 inline-flex items-center gap-1 text-xs text-indigo-600 font-black hover:underline cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Vorlesen
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                    <span className="text-xs text-slate-400 font-bold">Luca tippt...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions */}
            <div className="shrink-0 mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="text-[10px] font-black uppercase text-slate-400">Schnell-Auswahl:</span>
              <div className="flex gap-2 overflow-x-auto pb-1 max-w-[550px] scrollbar-none">
                {["Erkläre mir 'determinativi' im Plural", "Wie verwende ich 'ho mangiato'?"].map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendChatMessage(preset)}
                    className="text-xs bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1.5 rounded-xl transition duration-150 font-bold cursor-pointer shrink-0"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Input form */}
            <form onSubmit={(e) => { e.preventDefault(); sendChatMessage(chatInput); }} className="flex gap-2 shrink-0 h-12">
              <input
                type="text"
                placeholder="Frag Luca etwas zur Grammatik..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isChatLoading}
                className="flex-1 bg-white text-slate-900 border-2 border-slate-200 rounded-xl px-4 py-2 text-sm sm:text-base outline-none focus:border-indigo-400 select-text"
              />
              <button
                type="submit"
                disabled={isChatLoading || !chatInput.trim()}
                className="bg-[#ffcc00] hover:bg-yellow-400 disabled:bg-slate-100 text-slate-800 font-black px-5 rounded-2xl transition border-b-4 border-yellow-600 cursor-pointer text-sm"
              >
                Fragen
              </button>
            </form>

          </div>
        )}

        {/* TAB 3: GRAMMATIK FIBEL */}
        {activeTab === "fibel" && (
          <div className="bg-white border-2 border-b-[8px] border-slate-200 rounded-[28px] p-6 sm:p-8 space-y-6 sm:space-y-8 select-text animate-fadeIn">
            <div className="space-y-1 border-b border-slate-105 pb-4">
              <h2 className="text-2xl font-black text-slate-800">Grammatik-Tabelle</h2>
              <p className="text-slate-500 text-xs sm:text-sm">Parat komplett offline zum schnellen Nachsehen.</p>
            </div>

            {/* Content list */}
            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                <h4 className="font-extrabold text-xs text-indigo-800 uppercase tracking-wider mb-1">Masc. Singular / Plural</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  il cane → i cani <br />
                  lo studente → gli studenti <br />
                  l'amico → gli amici
                </p>
              </div>

              <div className="p-4 bg-pink-50 border border-pink-100 rounded-2xl">
                <h4 className="font-extrabold text-xs text-pink-800 uppercase tracking-wider mb-1">Fem. Singular / Plural</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  la casa → le case <br />
                  l'ora → le ore
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab("quiz")}
              className="w-full min-h-[48px] py-3.5 bg-[#ffcc00] hover:bg-yellow-400 text-slate-800 font-black text-base rounded-[18px] transition border-b-4 border-yellow-600 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-5 h-5 pointer-events-none" />
              Zurück zum Hauptmenü
            </button>
          </div>
        )}

        {/* TAB 4: KARTEIKARTEN */}
        {activeTab === "wortschatz" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white border-2 border-b-[6px] border-slate-200 rounded-[24px] p-5 sm:p-6 space-y-1">
              <h2 className="text-xl font-bold text-slate-900">Wortschatz-Karten</h2>
              <p className="text-slate-500 text-xs sm:text-sm">Tippe auf ein Kärtchen um dir den italienischen Sound anzuhören!</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vocabDb.map((item, idx) => (
                <button 
                  key={idx}
                  className="bg-white hover:bg-slate-50 border-2 border-b-[5px] border-slate-200 hover:border-slate-300 rounded-[22px] p-5 transition-all text-left flex flex-col justify-between h-40 cursor-pointer shadow-sm"
                  onClick={() => speakItalianText(item.italian)}
                >
                  <div className="w-full space-y-1">
                    <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full uppercase">
                      {item.category}
                    </span>
                    <p className="text-xl font-extrabold text-slate-850 font-sans pt-1">
                      {item.italian}
                    </p>
                  </div>

                  <div className="w-full border-t border-slate-100 pt-2 flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-extrabold uppercase text-[10px]">Deutscher Sinn:</span>
                    <span className="font-extrabold text-indigo-650 text-sm">
                      {item.german}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setActiveTab("quiz")}
              className="w-full min-h-[48px] py-3.5 bg-[#ffcc00] hover:bg-yellow-400 text-slate-800 font-black text-base rounded-[18px] transition border-b-4 border-yellow-600 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-5 h-5 pointer-events-none" />
              Zurück zum Hauptmenü
            </button>
          </div>
        )}

        {/* TAB 5: SUCCESS & ERFOLGE */}
        {activeTab === "progress" && (
          <div className="bg-white border-2 border-b-[8px] border-slate-200 rounded-[28px] p-6 sm:p-8 space-y-6 sm:space-y-8 select-text animate-fadeIn">
            <div className="space-y-1 border-b border-slate-105 pb-4">
              <h2 className="text-2xl font-black text-slate-800">Akademische Erfolge</h2>
              <p className="text-slate-500 text-xs sm:text-sm">Deine im Integrations-Quiz gesammelten Leistungspunkte.</p>
            </div>

            <div className="bg-indigo-50 border-2 border-indigo-150 rounded-[22px] p-6 space-y-4">
              <div className="flex justify-between font-black text-slate-700 text-sm">
                <span>Übungen gelöst:</span>
                <span className="text-indigo-800 text-base">{stats.completedCount}</span>
              </div>
              <div className="flex justify-between font-black text-slate-700 text-sm">
                <span>Genauigkeit:</span>
                <span className="text-indigo-800 text-base">
                  {stats.completedCount > 0 ? `${Math.round((stats.correctAnswersCount / stats.completedCount) * 100)}%` : "0%"}
                </span>
              </div>
              <div className="flex justify-between font-black text-slate-700 text-sm">
                <span>Streak Rekord:</span>
                <span className="text-indigo-800 text-base">{stats.maxStreak} 🔥</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <button
                onClick={resetAllStats}
                className="w-full min-h-[48px] py-3 px-4 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl transition font-extrabold text-xs flex items-center justify-center gap-1.5 border border-rose-200 cursor-pointer active:translate-y-0.5"
              >
                <RotateCcw className="w-4 h-4 text-rose-700" />
                Statistiken löschen
              </button>

              <button
                onClick={() => setActiveTab("quiz")}
                className="w-full min-h-[48px] py-3.5 bg-[#ffcc00] hover:bg-yellow-400 text-slate-850 font-black text-base rounded-[18px] transition border-b-4 border-yellow-600 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-5 h-5 pointer-events-none" />
                Zurück zum Hauptmenü
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Playful Bottom navigation - flows naturally below main content */}
      <footer className="border-t-2 border-slate-100 bg-white p-6 mt-12 shrink-0">
        <div className="max-w-[600px] mx-auto space-y-4">
          
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-extrabold px-1">
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-rose-600 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded-full text-xs">
                <Flame className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
                {stats.streak} Streak
              </span>
              <span className="flex items-center gap-1 text-slate-700 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full text-xs">
                <Award className="w-3.5 h-3.5 text-indigo-600" />
                {stats.score} Pkt.
              </span>
            </div>
            <span className="text-[9px] bg-emerald-50 text-emerald-800 border-emerald-100 border px-2 py-0.5 rounded-full font-bold">
              Offline Ready
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => { setActiveTab("quiz"); }}
              className={`min-h-[48px] py-3.5 px-4 rounded-[18px] font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer active:translate-y-0.5 border-2 ${
                activeTab === "quiz" || activeTab === "fibel" || activeTab === "wortschatz" || activeTab === "progress"
                  ? "bg-[#ffcc00] text-slate-850 border-yellow-600 border-b-4 shadow" 
                  : "bg-white text-slate-500 border-slate-200 border-b-4 hover:bg-slate-50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Lernen & Quiz
            </button>

            <button 
              onClick={() => { setActiveTab("chat"); }}
              className={`min-h-[48px] py-3.5 px-4 rounded-[18px] font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer active:translate-y-0.5 border-2 ${
                activeTab === "chat" 
                  ? "bg-[#ffcc00] text-slate-850 border-yellow-600 border-b-4 shadow" 
                  : "bg-white text-slate-500 border-slate-200 border-b-4 hover:bg-slate-50"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Luca KI-Lehrer
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
