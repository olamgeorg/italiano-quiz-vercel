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
  ChevronLeft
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
}

export default function CompactPro({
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
  vocabDb
}: DesignProps) {

  const renderTopicIcon = (iconName: string) => {
    const props = { className: "w-4 h-4 text-slate-400" };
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
    <div className="min-h-screen bg-[#111112] text-slate-200 flex flex-col sm:flex-row font-mono text-sm selection:bg-indigo-900 selection:text-white">
      
      {/* SIDEBAR NAVIGATION - Hidden on very small screens, responsive on wider screens */}
      <aside className="w-full sm:w-64 bg-[#18181b] border-b sm:border-b-0 sm:border-r border-[#27272a] p-4 flex flex-col justify-between shrink-0 space-y-4">
        
        <div className="space-y-4">
          {/* Logo & Design switch indicator */}
          <div className="flex items-center justify-between pb-3 border-b border-[#27272a]">
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-widest text-indigo-400">ITALIANO.PRO</span>
            </div>
            <span className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-900 px-1.5 py-0.5 rounded font-bold uppercase">Anki</span>
          </div>

          {/* Quick Style Switch Toggle */}
          <div className="bg-[#111112] p-1 rounded border border-[#27272a] text-[10px]">
            <div className="text-slate-500 font-bold px-1.5 py-0.5 uppercase tracking-wider mb-1">Theme / Layout Style:</div>
            <div className="grid grid-cols-3 gap-1">
              <button onClick={() => setCurrentDesign("1")} className="py-1 px-1 rounded bg-[#18181b] text-slate-400 hover:text-white">Min</button>
              <button onClick={() => setCurrentDesign("2")} className="py-1 px-1 rounded bg-[#18181b] text-slate-400 hover:text-white">Mod</button>
              <button onClick={() => setCurrentDesign("3")} className="py-1 px-1 rounded bg-indigo-600 font-bold text-white">Pro</button>
            </div>
          </div>

          {/* Nav pills list - Space compact */}
          <nav className="flex flex-row sm:flex-col gap-1.5 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
            <button 
              onClick={() => setActiveTab("quiz")}
              className={`w-full text-left py-2 px-3 rounded flex items-center gap-2 transition cursor-pointer shrink-0 text-xs ${
                activeTab === "quiz" || activeTab === "fibel" || activeTab === "wortschatz" || activeTab === "progress"
                  ? "bg-[#27272a] text-indigo-400 border border-[#3f3f46] font-bold" 
                  : "text-slate-400 hover:text-white hover:bg-[#202024]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>1. Quiz-Trainer</span>
            </button>

            <button 
              onClick={() => setActiveTab("chat")}
              className={`w-full text-left py-2 px-3 rounded flex items-center gap-2 transition cursor-pointer shrink-0 text-xs ${
                activeTab === "chat" 
                  ? "bg-[#27272a] text-indigo-400 border border-[#3f3f46] font-bold" 
                  : "text-slate-400 hover:text-white hover:bg-[#202024]"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>2. Luca Tutor (AI)</span>
            </button>

            <button 
              onClick={() => setActiveTab("fibel")}
              className={`w-full text-left py-2 px-3 rounded flex items-center gap-2 transition cursor-pointer shrink-0 text-xs ${
                activeTab === "fibel" 
                  ? "bg-[#27272a] text-indigo-400 border border-[#3f3f46] font-bold" 
                  : "text-slate-400 hover:text-white hover:bg-[#202024]"
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>3. Spickzettel</span>
            </button>

            <button 
              onClick={() => setActiveTab("wortschatz")}
              className={`w-full text-left py-2 px-3 rounded flex items-center gap-2 transition cursor-pointer shrink-0 text-xs ${
                activeTab === "wortschatz" 
                  ? "bg-[#27272a] text-indigo-400 border border-[#3f3f46] font-bold" 
                  : "text-slate-400 hover:text-white hover:bg-[#202024]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>4. Karteikarten</span>
            </button>

            <button 
              onClick={() => setActiveTab("progress")}
              className={`w-full text-left py-2 px-3 rounded flex items-center gap-2 transition cursor-pointer shrink-0 text-xs ${
                activeTab === "progress" 
                  ? "bg-[#27272a] text-indigo-400 border border-[#3f3f46] font-bold" 
                  : "text-slate-400 hover:text-white hover:bg-[#202024]"
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>5. Statistik</span>
            </button>
          </nav>

        </div>

        {/* Sidebar statistics readout panel */}
        <div className="hidden sm:block border-t border-[#27272a] pt-4 text-[11px] text-slate-400 space-y-2">
          <div className="flex justify-between items-center bg-[#111112] p-2 rounded">
            <span>Score:</span>
            <span className="font-bold text-white">{stats.score}</span>
          </div>
          <div className="flex justify-between items-center bg-[#111112] p-2 rounded">
            <span>Streak:</span>
            <span className="font-bold text-rose-400">{stats.streak} 🔥</span>
          </div>
          <div className="text-[10px] text-slate-600 text-center uppercase tracking-wide">
            PWA Core • Active
          </div>
        </div>

      </aside>

      {/* COMPACT WORKSPACE */}
      <main className="flex-1 overflow-y-auto px-4 py-6 min-h-0">
        
        {/* Main Central Card limit layout */}
        <div className="max-w-[600px] mx-auto w-full space-y-6">
          
          {/* TAB 1: QUIZ / DRILL */}
          {activeTab === "quiz" && (
            <div className="space-y-6">
              {!selectedTopicId ? (
                // SELECT TOPIC DRILL VIEW
                <div className="space-y-6 animate-fadeIn">
                  
                  {/* Dense Dashboard Greeting */}
                  <div className="bg-[#18181b] border border-[#27272a] rounded-xl p-5 space-y-3">
                    <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest">
                      <span>Prüfungsfokus Deutsch-Italiensich</span>
                    </div>
                    <h2 className="text-xl font-bold text-white leading-tight">Italienisch Integrations-Trainer</h2>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Lerne grammatikalische Schlüsselstrukturen der Niveaustufen A1 und A2 komplett offline mit automatischen Aussprachekontrollen.
                    </p>
                  </div>

                  {/* Level select toggle */}
                  <div className="bg-[#18181b] p-1 rounded-lg flex border border-[#27272a]">
                    <button 
                      onClick={() => setLevel("A1")}
                      className={`flex-1 py-2 rounded text-xs transition cursor-pointer ${
                        level === "A1" 
                          ? "bg-slate-850 text-indigo-300 font-bold border border-[#3f3f46]" 
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      A1 Level (Basics)
                    </button>
                    <button 
                      onClick={() => setLevel("A2")}
                      className={`flex-1 py-2 rounded text-xs transition cursor-pointer ${
                        level === "A2" 
                          ? "bg-slate-850 text-indigo-300 font-bold border border-[#3f3f46]" 
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      A2 Level (Core)
                    </button>
                  </div>

                  {/* Compact category cards */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-slate-500 uppercase tracking-widest px-1">
                      <span>Kurs-Module ({level})</span>
                      <span>6 Themen</span>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {topics.map((topic) => (
                        <button 
                          key={topic.id}
                          className="w-full bg-[#18181b] hover:bg-[#202024] border border-[#27272a] rounded-lg p-4 transition-all text-left flex items-start gap-3 cursor-pointer"
                          onClick={() => {
                            setSelectedTopicId(topic.id);
                            setQuestionIndex(0);
                          }}
                        >
                          <div className="w-8 h-8 rounded bg-[#111112] border border-[#27272a] flex items-center justify-center shrink-0">
                            {renderTopicIcon(topic.iconName)}
                          </div>
                          <div className="flex-1 space-y-1 min-w-0">
                            <div className="flex items-center justify-between gap-1.5">
                              <h4 className="text-xs font-bold text-white truncate">{topic.titleGerman}</h4>
                              <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono uppercase">
                                {topic.titleItalian}
                              </span>
                            </div>
                            <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-1">{topic.descriptionGerman}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                          // ACTIVE DRILL CONTAINER
                <div className="bg-[#18181b] border border-[#27272a] rounded-xl p-5 sm:p-6 space-y-5 animate-fadeIn">
                  
                  {/* Status index layout */}
                  <div className="flex items-center justify-between text-xs text-slate-500 border-b border-[#27272a] pb-3">
                    <button 
                      onClick={() => setSelectedTopicId(null)}
                      className="text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" /> zurück
                    </button>
                    
                    <span className="font-extrabold text-indigo-400">FRAGE {questionIndex + 1}</span>
                  </div>

                  {currentQuestion ? (
                    <div className="space-y-5">
                      
                      {/* Audio reader info */}
                      <div className="flex justify-between items-center gap-2">
                        <p className="text-[11px] text-slate-500 italic font-bold">
                          Wähle die passende Antwort-Variante:
                        </p>
                        <button 
                          onClick={() => speakItalianText(currentQuestion.italianText)}
                          className="h-8 px-2.5 flex items-center gap-1.5 text-xs text-indigo-300 bg-indigo-950 border border-indigo-900 rounded font-bold cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" /> Speak
                        </button>
                      </div>

                      {/* Large Prompt - Exactly 22 size as requested */}
                      <div className="py-4 bg-[#111112] border border-[#27272a] rounded p-4 text-center">
                        <p className="text-[22px] font-bold text-slate-100 uppercase tracking-tight">
                          {currentQuestion.promptText}
                        </p>
                      </div>

                      {/* Translation clue pill */}
                      <div className="text-center font-bold">
                        <button
                          type="button"
                          onClick={() => setShowTranslationHelp(prev => !prev)}
                          className="text-slate-500 hover:text-slate-300 text-xs inline-flex items-center gap-1 cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          [ {showTranslationHelp ? "Deutsche Hilfe verbergen" : "Deutsche Hilfe anzeigen"} ]
                        </button>
                        
                        {showTranslationHelp && (
                          <div className="mt-2 text-center text-xs text-indigo-300 bg-indigo-950 border border-indigo-900 p-2.5 rounded font-bold">
                            {currentQuestion.translationText}
                          </div>
                        )}
                      </div>

                      {/* Options selection - Compact spacing, exactly 48px height minimum */}
                      <div className="space-y-2 pt-1">
                        {currentQuestion.options.map((option, idx) => {
                          const isThisOptionSelected = selectedOption === option;
                          const isCorrectOption = option === currentQuestion.correctAnswer;
                          
                          let btnStyle = "bg-[#111112] hover:bg-[#1a1a1f] border-[#27272a] text-[#d4d4d8]";
                          let symbol = "[ ]";

                          if (isAnswered) {
                            if (isCorrectOption) {
                              btnStyle = "bg-indigo-950 border-indigo-500 text-indigo-300 font-bold";
                              symbol = "[✓]";
                            } else if (isThisOptionSelected) {
                              btnStyle = "bg-red-950 border-red-900 text-red-300 font-bold";
                              symbol = "[✗]";
                            } else {
                              btnStyle = "bg-[#111112] text-slate-650 opacity-45 border-[#202024]";
                            }
                          }

                          return (
                            <button
                              key={idx}
                              disabled={isAnswered}
                              onClick={() => handleOptionSelect(option)}
                              className={`w-full min-h-[52px] py-3.5 px-4 text-left text-sm rounded border flex items-center justify-between gap-3 transition cursor-pointer ${btnStyle}`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-mono font-bold text-indigo-400 bg-[#27272a] px-2 py-1 rounded">
                                  {["[A]", "[B]", "[C]", "[D]"][idx]}
                                </span>
                                <span className="font-sans font-bold text-slate-200">{option}</span>
                              </div>
                              <span className="font-mono text-xs">{symbol}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Answer responses details */}
                      {isAnswered && (
                        <div className="space-y-4 pt-4 border-t border-[#27272a] animate-fadeIn text-xs">
                          
                          <div className={`p-4 rounded border ${
                            isCorrect 
                              ? "bg-indigo-950/40 text-indigo-300 border-indigo-805" 
                              : "bg-red-950/40 text-red-305 border-red-900"
                          }`}>
                            <p className="font-bold uppercase">
                              {isCorrect ? "[ STATUS: OK ]" : "[ STATUS: ERROR ]"}
                            </p>
                            <p className="mt-1 leading-relaxed text-slate-400">
                              {isCorrect 
                                ? "Korrekt beantwortet. Statistiken wurden aktualisiert!" 
                                : `Erwartet wurde das Lexem "${currentQuestion.correctAnswer}".`
                              }
                            </p>
                          </div>

                          {/* Rule context helper */}
                          <div className="bg-[#111112] p-4 rounded border border-[#27272a]">
                            <p className="text-white font-bold uppercase tracking-wider mb-1">Lucas Regelwerk-Glosse:</p>
                            <p className="text-slate-400 leading-relaxed font-sans text-xs">
                              {currentQuestion.explanationInGerman}
                            </p>
                          </div>

                          {/* Continue drill button */}
                          <button
                            onClick={handleNextQuestion}
                            className="w-full min-h-[48px] py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded transition flex items-center justify-center gap-1 cursor-pointer"
                          >
                            Nächste Frage üben
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-slate-500">Lade Frage aus Datenbank...</p>
                    </div>
                  )}

                </div>
              )}
            </div>
          )}

          {/* TAB 2: CHAT WITH LUCA (AI TEACHER) */}
          {activeTab === "chat" && (
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-4 flex flex-col h-[70vh] sm:h-[500px] animate-fadeIn text-xs">
              <div className="flex justify-between items-center pb-3 border-b border-[#27272a] mb-2 shrink-0">
                <span className="font-bold text-slate-350">PRO-CHAT • SYSTEM ID: LUCA-BOT</span>
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
              </div>

              {/* Msg list */}
              <div className="flex-1 overflow-y-auto mb-3 space-y-3 px-1">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] rounded p-3 text-xs leading-relaxed border ${
                      msg.sender === "user"
                        ? "bg-[#27272a] text-indigo-300 border-[#3f3f46]"
                        : "bg-[#111112] text-slate-300 border-[#27272a]"
                    }`}>
                      <div className="whitespace-pre-line font-medium leading-relaxed font-mono select-text">{msg.text}</div>
                      
                      {msg.sender === "bot" && (
                        <button
                          onClick={() => speakItalianText(msg.text)}
                          className="mt-2 text-[10px] text-slate-500 hover:text-white cursor-pointer font-bold"
                        >
                          [ Aussprache ]
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {isChatLoading && (
                  <div className="text-slate-500 italic">Luca generiert Grammatik-Logs...</div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Input block */}
              <form onSubmit={(e) => { e.preventDefault(); sendChatMessage(chatInput); }} className="flex gap-1.5 h-12 shrink-0">
                <input
                  type="text"
                  placeholder="Grammatikabfrage..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isChatLoading}
                  className="flex-1 bg-[#111112] text-white border border-[#27272a] rounded px-3 py-2 text-xs outline-none focus:border-indigo-500 select-text font-mono"
                />
                <button
                  type="submit"
                  disabled={isChatLoading || !chatInput.trim()}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 rounded transition cursor-pointer text-xs"
                >
                  Senden
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: SPICKZETTEL */}
          {activeTab === "fibel" && (
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-5 space-y-4 animate-fadeIn select-text text-slate-400">
              <h2 className="text-sm font-bold text-white border-b border-[#27272a] pb-2">Grammatik-Spickzettel</h2>
              
              <div className="space-y-3 text-xs">
                <div>
                  <p className="text-indigo-400 font-bold">Bestimmte Artikel:</p>
                  <p>il (Pl. i) • lo (Pl. gli) • la (Pl. le)</p>
                </div>
                <div>
                  <p className="text-indigo-400 font-bold">Unbestimmte Artikel:</p>
                  <p>un (Masc.) • uno (Masc-z/s) • una (Fem.) • un' (Fem_vok)</p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab("quiz")}
                className="w-full min-h-[48px] py-3 bg-[#27272a] hover:bg-[#323238] border border-[#3f3f46] text-white font-bold rounded text-xs transition"
              >
                [ Zurück zum Hauptmenü ]
              </button>
            </div>
          )}

          {/* TAB 4: KARTEIKARTEN */}
          {activeTab === "wortschatz" && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-4">
                <h3 className="font-bold text-white text-xs">Wortschatz-Karten</h3>
                <p className="text-slate-500 text-[11px] mt-1">Lerne Vokabeln mit integrierter Sprachsynthese.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {vocabDb.map((item, idx) => (
                  <button 
                    key={idx}
                    className="bg-[#18181b] hover:bg-[#202024] border border-[#27272a] rounded p-4 text-left h-36 cursor-pointer flex flex-col justify-between"
                    onClick={() => speakItalianText(item.italian)}
                  >
                    <div className="space-y-1">
                      <span className="text-[9px] bg-[#111112] text-indigo-300 border border-[#27272a] px-1.5 py-0.5 rounded font-mono uppercase">
                        {item.category}
                      </span>
                      <p className="text-base font-bold text-white pt-1">{item.italian}</p>
                    </div>
                    <p className="text-xs text-slate-500 font-sans">Sinn: {item.german}</p>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setActiveTab("quiz")}
                className="w-full min-h-[48px] py-3 bg-[#27272a] hover:bg-[#323238] border border-[#3f3f46] text-white font-bold rounded text-xs transition"
              >
                [ Zurück zum Hauptmenü ]
              </button>
            </div>
          )}

          {/* TAB 5: STATISTIK */}
          {activeTab === "progress" && (
            <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-5 space-y-4 animate-fadeIn text-slate-400 text-xs">
              <h2 className="text-sm font-bold text-white border-b border-[#27272a] pb-2">Lernfortschritt</h2>

              <div className="space-y-2.5">
                <div className="flex justify-between border-b border-[#27272a] pb-1.5">
                  <span>Übungen gelöst:</span>
                  <span className="font-bold text-white">{stats.completedCount}</span>
                </div>
                <div className="flex justify-between border-b border-[#27272a] pb-1.5">
                  <span>Richtig gelöst:</span>
                  <span className="font-bold text-emerald-400">{stats.correctAnswersCount}</span>
                </div>
                <div className="flex justify-between border-b border-[#27272a] pb-1.5">
                  <span>Genauigkeit:</span>
                  <span className="font-bold text-indigo-400">
                    {stats.completedCount > 0 ? `${Math.round((stats.correctAnswersCount / stats.completedCount) * 100)}%` : "0%"}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  onClick={resetAllStats}
                  className="w-full min-h-[48px] py-3 bg-red-950/20 hover:bg-red-950/40 text-red-400 border border-red-900 rounded cursor-pointer"
                >
                  Statistik zurücksetzen
                </button>

                <button
                  onClick={() => setActiveTab("quiz")}
                  className="w-full min-h-[48px] py-3 bg-[#27272a] hover:bg-[#323238] border border-[#3f3f46] text-white font-bold rounded text-xs transition"
                >
                  [ Zurück zum Hauptmenü ]
                </button>
              </div>
            </div>
          )}

        </div>

      </main>

      {/* MOBILE NAVIGATION - Only visible when screen is small (fallback for sidebar), flows naturally without sticky overlaps */}
      <footer className="block sm:hidden bg-[#18181b] border-t border-[#27272a] p-5 mt-10 shrink-0">
        <div className="space-y-4">
          
          {/* Header metrics */}
          <div className="flex justify-between text-[11px] text-slate-400 px-1">
            <span className="text-rose-400">{stats.streak} Streak 🔥</span>
            <span className="text-slate-350">{stats.score} Punkte</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => { setActiveTab("quiz"); }}
              className={`min-h-[48px] py-3 px-3 rounded font-bold text-xs border cursor-pointer ${
                activeTab === "quiz" || activeTab === "fibel" || activeTab === "wortschatz" || activeTab === "progress"
                  ? "bg-indigo-600 text-white border-indigo-700" 
                  : "bg-[#111112] text-slate-400 border-[#27272a]"
              }`}
            >
              Quiz-Trainer
            </button>

            <button 
              onClick={() => { setActiveTab("chat"); }}
              className={`min-h-[48px] py-3 px-3 rounded font-bold text-xs border cursor-pointer ${
                activeTab === "chat" 
                  ? "bg-indigo-600 text-white border-indigo-700" 
                  : "bg-[#111112] text-slate-400 border-[#27272a]"
              }`}
            >
              Luca Tutor (AI)
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
