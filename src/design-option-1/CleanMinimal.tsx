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
  Settings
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

export default function CleanMinimal({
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
    const props = { className: "w-5 h-5 text-slate-700" };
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
    <div className="min-h-screen bg-[#fafafa] text-slate-800 flex flex-col font-sans selection:bg-slate-200">
      
      {/* Design Switcher Bar (Discreet, Clean) */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex justify-between items-center text-xs text-slate-500 font-medium shrink-0">
        <span>Stil: <strong className="text-slate-800">Clean Minimal</strong></span>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentDesign("1")} 
            className="px-2.5 py-1 rounded bg-white border border-slate-300 font-bold text-slate-800"
          >
            Minimal
          </button>
          <button 
            onClick={() => setCurrentDesign("2")} 
            className="px-2.5 py-1 rounded hover:bg-white text-slate-600 transition"
          >
            Modern
          </button>
          <button 
            onClick={() => setCurrentDesign("3")} 
            className="px-2.5 py-1 rounded hover:bg-white text-slate-600 transition"
          >
            Compact Pro
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-5 px-6 shrink-0">
        <div className="max-w-[600px] mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg font-black tracking-tight text-slate-900">ITALIANO</span>
            <div className="flex gap-0.5 h-3.5 w-6 rounded border border-slate-300 overflow-hidden shrink-0">
              <div className="flex-1 bg-[#009246]" />
              <div className="flex-1 bg-white" />
              <div className="flex-1 bg-[#ce2b37]" />
            </div>
          </div>

          {/* Clean 'Zurück' Button in header if not on main topic menu */}
          {(selectedTopicId !== null || activeTab !== "quiz") && (
            <button
              onClick={() => {
                if (selectedTopicId !== null) {
                  setSelectedTopicId(null);
                } else {
                  setActiveTab("quiz");
                }
              }}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Zurück
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-[92%] sm:w-full max-w-[600px] mx-auto py-8 space-y-8 pb-32">
        
        {/* TAB 1: QUIZ / HOME */}
        {activeTab === "quiz" && (
          <div className="space-y-8">
            {!selectedTopicId ? (
              // Selecting category view
              <div className="space-y-8 animate-fadeIn">
                
                {/* Clean Intro Hero */}
                <div className="space-y-3 pb-2">
                  <h2 className="text-3xl font-light tracking-tight text-slate-900 leading-tight">
                    Sprache lernen. <br />
                    <span className="font-medium text-[#101010]">Einfach, strukturiert.</span>
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-md">
                    Wähle dein aktuelles Niveau und beginne mit den gezielten Grammatikprüfungen im Integrationsformat.
                  </p>
                </div>

                {/* Level toggle */}
                <div className="bg-slate-100 p-1 rounded-lg flex gap-1 h-12">
                  <button 
                    onClick={() => setLevel("A1")}
                    className={`flex-1 font-semibold text-xs sm:text-sm rounded-md transition-all cursor-pointer ${
                      level === "A1" 
                        ? "bg-white text-slate-900 shadow-sm border border-slate-200" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    A1 (Anfänger)
                  </button>
                  <button 
                    onClick={() => setLevel("A2")}
                    className={`flex-1 font-semibold text-xs sm:text-sm rounded-md transition-all cursor-pointer ${
                      level === "A2" 
                        ? "bg-white text-slate-900 shadow-sm border border-slate-200" 
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    A2 (Fortgeschritten)
                  </button>
                </div>

                {/* Topics section */}
                <div className="space-y-4">
                  <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                    Lernbereiche • {level}
                  </h3>

                  <div className="space-y-3">
                    {topics.map((topic) => {
                      const currentProgress = ((topicProgress || {})[`${topic.id}_${level}`] || 0) + 1;
                      return (
                        <button 
                          key={topic.id}
                          className="w-full bg-white border border-slate-200 rounded-xl p-5 transition-all hover:bg-slate-50 text-left flex items-start gap-4 cursor-pointer"
                          onClick={() => {
                            setSelectedTopicId(topic.id);
                          }}
                        >
                          <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                            {renderTopicIcon(topic.iconName)}
                          </div>
                          <div className="flex-1 space-y-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h4 className="text-sm font-semibold text-slate-900">
                                {topic.titleGerman}
                              </h4>
                              <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase shrink-0">
                                {topic.titleItalian}
                              </span>
                            </div>
                            <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                              {topic.descriptionGerman}
                            </p>
                            
                            <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-2 text-[10px] font-medium">
                              <span className="text-slate-400 font-mono">1000 Fragen gesamt</span>
                              <span className="text-indigo-600 bg-indigo-50/70 px-2 py-0.5 rounded font-semibold font-mono">
                                Zuletzt: Frage {currentProgress}
                              </span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Resources Rows */}
                <div className="space-y-3 pt-4">
                  <h3 className="text-xs uppercase font-bold tracking-wider text-slate-400">Fibel & Zusatztools</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setActiveTab("fibel")}
                      className="bg-white border border-slate-200 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50 transition flex flex-col items-center justify-center gap-1.5 min-h-[90px]"
                    >
                      <Lightbulb className="w-5 h-5 text-slate-700" />
                      <span className="text-xs font-medium text-slate-800">Spickzettel</span>
                    </button>

                    <button
                      onClick={() => setActiveTab("wortschatz")}
                      className="bg-white border border-slate-200 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50 transition flex flex-col items-center justify-center gap-1.5 min-h-[90px]"
                    >
                      <Layers className="w-5 h-5 text-slate-700" />
                      <span className="text-xs font-medium text-slate-800">Karteikarten</span>
                    </button>

                    <button
                      onClick={() => setActiveTab("progress")}
                      className="bg-white border border-slate-200 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50 transition flex flex-col items-center justify-center gap-1.5 min-h-[90px]"
                    >
                      <GraduationCap className="w-5 h-5 text-slate-700" />
                      <span className="text-xs font-medium text-slate-800">Statistik</span>
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              
              // ACTIVE LESSON VIEW (1 pure-minimal card)
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 sm:space-y-8 select-text animate-fadeIn">
                
                {/* Card Title Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                    Frage {questionIndex + 1} von 1000
                  </span>
                  <span className="text-xs text-slate-400 font-medium bg-slate-100 px-2 py-1 rounded">
                    {topics.find(t => t.id === selectedTopicId)?.titleGerman}
                  </span>
                </div>

                {currentQuestion ? (
                  <div className="space-y-6">
                    
                    {/* Speaker Header area */}
                    <div className="flex justify-between items-center gap-2">
                      <p className="text-xs text-slate-400">
                        Ergänze den passenden italienischen Ausdruck:
                      </p>
                      <button 
                        onClick={() => speakItalianText(currentQuestion.italianText)}
                        className="h-9 px-3 flex items-center gap-1.5 text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition font-semibold cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Anhören
                      </button>
                    </div>

                    {/* Highly polished Centered large prompt */}
                    <div className="py-4">
                      <p className="text-[22px] font-bold text-slate-900 text-center leading-[1.6] select-text">
                        {currentQuestion.promptText}
                      </p>
                    </div>

                    {/* Integrated clean translation help (accordion) */}
                    <div className="border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => setShowTranslationHelp(prev => !prev)}
                        className="mx-auto flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition font-medium cursor-pointer"
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        {showTranslationHelp ? "Deutsche Übersetzung verbergen" : "Deutsche Übersetzung zeigen"}
                      </button>
                      
                      {showTranslationHelp && (
                        <div className="mt-2 text-center text-xs text-slate-600 italic bg-slate-50 p-3 rounded-lg border border-slate-100 font-medium max-w-sm mx-auto">
                          {currentQuestion.translationText}
                        </div>
                      )}
                    </div>

                    {/* Answer selection - Pure clean list with nice padding, min 48px height */}
                    <div className="space-y-2.5 pt-2">
                      {currentQuestion.options.map((option, idx) => {
                        const isThisOptionSelected = selectedOption === option;
                        const isCorrectOption = option === currentQuestion.correctAnswer;
                        
                        let btnStyle = "bg-white border border-slate-200 text-slate-700 hover:border-slate-300";
                        let indicator = null;

                        if (isAnswered) {
                          if (isCorrectOption) {
                            btnStyle = "bg-slate-50 border-emerald-500 text-emerald-800 font-bold";
                            indicator = <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />;
                          } else if (isThisOptionSelected) {
                            btnStyle = "bg-slate-50 border-rose-400 text-rose-800 font-bold";
                            indicator = <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />;
                          } else {
                            btnStyle = "bg-white text-slate-300 opacity-40 border-slate-100";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            disabled={isAnswered}
                            onClick={() => handleOptionSelect(option)}
                            className={`w-full min-h-[52px] py-3.5 px-4 text-left rounded-xl flex items-center justify-between gap-4 transition-all cursor-pointer border ${btnStyle}`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center shrink-0">
                                {["A", "B", "C", "D"][idx]}
                              </span>
                              <span className="text-base font-semibold leading-normal">{option}</span>
                            </div>
                            {indicator}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation details revealed after submit */}
                    {isAnswered && (
                      <div className="space-y-5 pt-5 border-t border-slate-155 animate-fadeIn">
                        
                        <div className={`p-4 rounded-xl flex items-start gap-3 border ${
                          isCorrect 
                            ? "bg-slate-50 text-slate-800 border-emerald-400" 
                            : "bg-slate-50 text-slate-800 border-rose-300"
                        }`}>
                          <div className="pt-0.5">
                            {isCorrect 
                              ? <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              : <AlertCircle className="w-4 h-4 text-rose-600" />
                            }
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
                              {isCorrect ? "Ottimo! Korrekt" : "Falsche Antwort"}
                            </p>
                            <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                              {isCorrect 
                                ? "Großartige Leistung. Setze dein Lernen kontinuierlich fort!" 
                                : `Die exakte Antwort ist "${currentQuestion.correctAnswer}".`
                              }
                            </p>
                          </div>
                        </div>

                        {/* KI Grammatik-Tipp */}
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                          <div className="flex items-center gap-1.5 text-slate-800 font-semibold text-xs uppercase tracking-wider mb-1">
                            <Lightbulb className="w-4 h-4 text-indigo-600" />
                            <span>Grammatik-Tipp:</span>
                          </div>
                          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                            {currentQuestion.explanationInGerman}
                          </p>
                        </div>

                        {/* NEXT BUTTON - Clean Dark grey accent, 48px height */}
                        <button
                          onClick={handleNextQuestion}
                          className="w-full min-h-[48px] py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          Nächste Frage üben
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="text-center py-10">
                    <p className="text-slate-400 text-sm">Frage wird generiert...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CHAT WITH LUCA (AI TEACHER) */}
        {activeTab === "chat" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col h-[70vh] sm:h-[550px] shadow-sm animate-fadeIn">
            
            {/* Friendly Chat Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 font-bold text-lg select-none">
                  👨‍🏫
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    Luca • Integrations-Tutor
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </h3>
                  <p className="text-[10px] sm:text-xs text-slate-400">Frage ihn alles zur italienischen Grammatik</p>
                </div>
              </div>
            </div>

            {/* Chat message box */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4 px-1 scrollbar-thin">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-xl p-4 text-sm sm:text-base leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-slate-800 text-white rounded-tr-none"
                      : "bg-slate-50 text-slate-800 border border-slate-200 rounded-tl-none"
                  }`}>
                    <div className="whitespace-pre-line font-medium leading-relaxed font-sans select-text">{msg.text}</div>
                    {msg.sender === "bot" && (
                      <button
                        onClick={() => speakItalianText(msg.text)}
                        className="mt-2 flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 transition cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Vorlesen lassen
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Presets */}
            <div className="shrink-0 mb-3 bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-1.5">
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wide">Vorschläge:</p>
              <div className="flex gap-2 overflow-x-auto pb-1 max-w-[550px] scrollbar-none">
                {["In welchen Fällen nutzt man 'essere' beim Perfekt?", "Grammatik regeln für 'lo' und 'la'"].map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => sendChatMessage(preset)}
                    className="text-xs bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1.5 rounded-lg transition-all truncate font-medium cursor-pointer shrink-0"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Send chat block */}
            <form onSubmit={(e) => { e.preventDefault(); sendChatMessage(chatInput); }} className="flex gap-2 shrink-0 h-12">
              <input
                type="text"
                placeholder="Frag Luca etwas..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={isChatLoading}
                className="flex-1 bg-white text-slate-900 border border-slate-200 rounded-xl px-4 py-2 text-sm sm:text-base outline-none focus:border-slate-400 select-text"
              />
              <button
                type="submit"
                disabled={isChatLoading || !chatInput.trim()}
                className="bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 text-white font-semibold px-5 rounded-xl transition cursor-pointer text-sm"
              >
                Fragen
              </button>
            </form>

          </div>
        )}

        {/* TAB 3: FIBELLEN / GRAMMATIK */}
        {activeTab === "fibel" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 sm:space-y-8 select-text animate-fadeIn">
            
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">Grammatik-Spickzettel (Fibel)</h2>
              <p className="text-slate-500 text-sm">
                Nützliche Grammatikkapitel vom A1/A2-Prüfungskurs parat direkt offline zum Nachschlagen.
              </p>
            </div>

            {/* Section 1: Bestimmte Artikel (A1) */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest">1. Bestimmte Artikel</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                      <th className="p-3 font-semibold">Singular</th>
                      <th className="p-3 font-semibold">Plural</th>
                      <th className="p-3 font-semibold">Beispiel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150 text-slate-600 bg-white">
                    <tr>
                      <td className="p-3 font-bold">il</td>
                      <td className="p-3">i</td>
                      <td className="p-3 italic">il gatto, i gatti</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">lo</td>
                      <td className="p-3">gli</td>
                      <td className="p-3 italic">lo zaino, gli zaini</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold">la</td>
                      <td className="p-3">le</td>
                      <td className="p-3 italic">la casa, le case</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Back indicator */}
            <button
              onClick={() => setActiveTab("quiz")}
              className="w-full min-h-[48px] py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Zurück zum Hauptmenü
            </button>
          </div>
        )}

        {/* TAB 4: VOCAB CARDS */}
        {activeTab === "wortschatz" && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-1">
              <h2 className="text-xl font-bold text-slate-900">Karteikarten Lernkartei</h2>
              <p className="text-slate-500 text-xs sm:text-sm">
                Tippe auf eine Karte, um das Wort im Kopf zu übersetzen und die italienische Aussprache zu hören!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vocabDb.map((item, idx) => (
                <button 
                  key={idx}
                  className="bg-white border border-slate-200 hover:bg-slate-50 rounded-xl p-5 transition-all text-left flex flex-col justify-between h-40 cursor-pointer shadow-sm"
                  onClick={() => speakItalianText(item.italian)}
                >
                  <div className="w-full space-y-1">
                    <span className="text-[9px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded border border-slate-150 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <p className="text-xl font-extrabold text-slate-900 font-sans pt-1">
                      {item.italian}
                    </p>
                  </div>

                  <div className="w-full border-t border-slate-100 pt-2 flex justify-between items-center text-xs">
                    <span className="text-slate-400 font-semibold uppercase text-[10px]">Deutscher Sinn:</span>
                    <span className="font-semibold text-slate-800 text-sm">
                      {item.german}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setActiveTab("quiz")}
              className="w-full min-h-[48px] py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Zurück zum Hauptmenü
            </button>
          </div>
        )}

        {/* TAB 5: PROGRESS STATS */}
        {activeTab === "progress" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 sm:space-y-8 select-text animate-fadeIn">
            <div className="space-y-1 border-b border-slate-100 pb-4">
              <h2 className="text-xl font-bold text-slate-900">Dein Lernfortschritt</h2>
              <p className="text-slate-500 text-xs">Aufgezeichnete Leistungsstatistik des Integrationskurses.</p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-3.5">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Übungen gelöst:</span>
                <span className="font-bold text-slate-800">{stats.completedCount}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>Richtig gelöst:</span>
                <span className="font-bold text-emerald-600">{stats.correctAnswersCount}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>Genauigkeit:</span>
                <span className="font-bold text-indigo-600">
                  {stats.completedCount > 0 ? `${Math.round((stats.correctAnswersCount / stats.completedCount) * 100)}%` : "0%"}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>Max Streak:</span>
                <span className="font-bold text-rose-600">{stats.maxStreak}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <button
                onClick={resetAllStats}
                className="w-full min-h-[48px] py-3 px-4 bg-rose-50 hover:bg-rose-100/60 text-rose-700 rounded-xl transition font-medium text-xs flex items-center justify-center gap-1.5 border border-rose-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Statistik zurücksetzen
              </button>

              <button
                onClick={() => setActiveTab("quiz")}
                className="w-full min-h-[48px] py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                Zurück zum Hauptmenü
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Persistent Bottom navigation - flows naturally at the base of the layout without sticky overlaps */}
      <footer className="border-t border-slate-200 bg-white p-6 mt-12 shrink-0">
        <div className="max-w-[600px] mx-auto space-y-4">
          
          {/* Compact header info row - move stats here to avoid header clutter */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold px-1">
            <div className="flex gap-3">
              <span className="flex items-center gap-1 text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                <Flame className="w-3 h-3 fill-rose-600" />
                {stats.streak} Streak
              </span>
              <span className="flex items-center gap-1 text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                <Award className="w-3 h-3" />
                {stats.score} Pkt.
              </span>
            </div>
            <span className="text-[9px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded">
              PWA Offline Ready
            </span>
          </div>

          {/* Full-width 2 columns navigation */}
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={() => { setActiveTab("quiz"); }}
              className={`min-h-[48px] py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all border cursor-pointer ${
                activeTab === "quiz" || activeTab === "fibel" || activeTab === "wortschatz" || activeTab === "progress"
                  ? "bg-slate-900 text-white border-slate-950" 
                  : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Lernen & Quiz
            </button>

            <button 
              onClick={() => { setActiveTab("chat"); }}
              className={`min-h-[48px] py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all border cursor-pointer ${
                activeTab === "chat" 
                  ? "bg-slate-900 text-white border-slate-950" 
                  : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Luca KI-Lehrer
            </button>
          </div>
          <div className="text-center pt-2">
            <span className="text-[10px] text-slate-400 font-medium font-mono">Developed by Olamide</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
