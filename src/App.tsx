/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { getQuestion, VOCAB_DB } from "./questionGenerator";
import { Level, QuizQuestion, TopicInfo, UserStats } from "./types";

// Import individual design options
import CleanMinimal from "./design-option-1/CleanMinimal";
import ModernLearning from "./design-option-2/ModernLearning";
import CompactPro from "./design-option-3/CompactPro";

// =========================================================
// TOPIC INFOS
// =========================================================
const TOPICS: TopicInfo[] = [
  {
    id: "verbs",
    titleGerman: "Verben & Zeiten",
    titleItalian: "Verbi & Tempi",
    descriptionGerman: "Präsens (A1), Passato Prossimo, Imperfetto & Futuro (A2) konjugieren.",
    iconName: "BookOpen"
  },
  {
    id: "nouns_articles",
    titleGerman: "Nomen & Genus",
    titleItalian: "Nomi & Genere",
    descriptionGerman: "Männlich/weiblich bestimmen, Pluralbildung meistern und Adjektive angleichen.",
    iconName: "Layers"
  },
  {
    id: "articles",
    titleGerman: "Artikel-Training",
    titleItalian: "Articoli & Preposizioni",
    descriptionGerman: "Bestimmte (il/la) und unbestimmte (un/una) Artikel sowie verschmolzene Präpositionen.",
    iconName: "Layers"
  },
  {
    id: "grammar",
    titleGerman: "Satzgrammatik",
    titleItalian: "Sintassi & Negazione",
    descriptionGerman: "Satzstellung im Frage- und Aussagesatz, doppelte Verneinung (non ... mai).",
    iconName: "HelpCircle"
  },
  {
    id: "vocabulary",
    titleGerman: "Alltags-Wortschatz",
    titleItalian: "Vocabolario Quotidiano",
    descriptionGerman: "Die wichtigsten Vokabeln für Familie, Arbeit, Essen, Reise & Freizeit.",
    iconName: "Globe"
  },
  {
    id: "numbers_time",
    titleGerman: "Zahlen & Uhrzeit",
    titleItalian: "Numeri & Ore",
    descriptionGerman: "Zahlen von 1 bis 1000+, digitale Uhrzeiten und zeitliche Ausdrücke.",
    iconName: "TrendingUp"
  }
];

// Sound Player via HTML5 Web Audio API (Offline compatible)
function playAudioTone(success: boolean) {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (success) {
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else {
      const now = ctx.currentTime;
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.35);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.005, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    }
  } catch (e) {
    console.warn("AudioContext wurde blockiert oder nicht unterstützt.", e);
  }
}

// Speak text using browser synthesis (Offline-ready)
function speakItalianText(text: string) {
  try {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanedText = text.replace(/___+/g, "...").trim();
    const utterance = new SpeechSynthesisUtterance(cleanedText);
    utterance.lang = "it-IT";
    utterance.rate = 0.82; // relaxed learner speed
    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn("Sprachsynthese fehlgeschlagen:", e);
  }
}

export default function App() {
  // Switch layout options: "1" (Clean Minimal) | "2" (Modern Learning) | "3" (Compact Pro)
  const [currentDesign, setCurrentDesign] = useState<string>(() => {
    return localStorage.getItem("italiano_design_style") || "1";
  });

  const changeAndSaveDesign = (design: string) => {
    setCurrentDesign(design);
    localStorage.setItem("italiano_design_style", design);
  };

  // Shared application tabs: "quiz" | "chat" | "fibel" | "wortschatz" | "progress"
  const [activeTab, setActiveTab] = useState<string>("quiz");
  
  // Quiz progress / Level
  const [level, setLevel] = useState<Level>("A1");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  
  // Persistent progress of question indices per topic ID and Level (e.g. verbs_A1 -> 3)
  const [topicProgress, setTopicProgress] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem("italiano_topic_progress");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.warn("Fehler beim Laden des Themenfortschritts:", e);
      }
    }
    return {};
  });

  // Game metrics
  const [stats, setStats] = useState<UserStats>({
    score: 0,
    streak: 0,
    maxStreak: 0,
    completedCount: 0,
    correctAnswersCount: 0
  });

  // Current Quiz Question
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);

  // Expanded explanations
  const [showTranslationHelp, setShowTranslationHelp] = useState<boolean>(false);

  // LocalStorage data recovery mapping
  useEffect(() => {
    const saved = localStorage.getItem("italiano_stats");
    if (saved) {
      try {
        setStats(JSON.parse(saved));
      } catch (e) {
        console.warn("Fehler beim Laden der Statistiken", e);
      }
    }
  }, []);

  const saveStats = (newStats: UserStats) => {
    setStats(newStats);
    localStorage.setItem("italiano_stats", JSON.stringify(newStats));
  };

  // Load progress when topic or level changes
  useEffect(() => {
    if (selectedTopicId) {
      const key = `${selectedTopicId}_${level}`;
      const savedIndex = topicProgress[key] || 0;
      setQuestionIndex(savedIndex);
    }
  }, [selectedTopicId, level]);

  // Save progress when questionIndex changes
  useEffect(() => {
    if (selectedTopicId) {
      const key = `${selectedTopicId}_${level}`;
      if (topicProgress[key] !== questionIndex) {
        const newProgress = { ...topicProgress, [key]: questionIndex };
        setTopicProgress(newProgress);
        localStorage.setItem("italiano_topic_progress", JSON.stringify(newProgress));
      }
    }
  }, [questionIndex, selectedTopicId, level]);

  // Generate a question of specific level and index sequence
  useEffect(() => {
    if (selectedTopicId) {
      const q = getQuestion(selectedTopicId, level, questionIndex);
      setCurrentQuestion(q);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowTranslationHelp(false);
    } else {
      setCurrentQuestion(null);
    }
  }, [selectedTopicId, level, questionIndex]);

  // Option selection handling
  const handleOptionSelect = (option: string) => {
    if (isAnswered || !currentQuestion) return;
    
    setSelectedOption(option);
    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setIsAnswered(true);

    // Play visual sound element
    playAudioTone(correct);

    // Calculate next analytics levels
    const newStreak = correct ? stats.streak + 1 : 0;
    const newMax = Math.max(stats.maxStreak, newStreak);
    const newCorrect = correct ? stats.correctAnswersCount + 1 : stats.correctAnswersCount;
    const newScore = correct ? stats.score + 15 + (newStreak * 2) : stats.score;

    const updated: UserStats = {
      score: newScore,
      streak: newStreak,
      maxStreak: newMax,
      completedCount: stats.completedCount + 1,
      correctAnswersCount: newCorrect
    };
    saveStats(updated);
  };

  const handleNextQuestion = () => {
    setQuestionIndex(prev => prev + 1);
  };

  // Bot setup
  const [chatInput, setChatInput] = useState<string>("");
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "bot"; text: string }>>([
    {
      sender: "bot",
      text: "Ciao! Benvenuto! Ich bin Luca, dein persönlicher Italienisch-Miteinander-Lehrer. 🇮🇹 Welches Grammatikthema bereitet dir heute Kopfschmerzen im Kurs? Frag mich einfach auf Deutsch!"
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatLoading]);

  // Send message API request
  const sendChatMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const updatedMessages = [...chatMessages, { sender: "user" as const, text: textToSend }];
    setChatMessages(updatedMessages);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatMessages
        })
      });

      const data = await response.json();
      if (response.ok) {
        setChatMessages(prev => [...prev, { sender: "bot", text: data.text }]);
      } else {
        setChatMessages(prev => [
          ...prev, 
          { 
            sender: "bot", 
            text: `Scusa! ${data.error || "Es gab ein Problem."} \n(Falls du offline lernst: Der Chat braucht eine Internetverbindung. Die Quiz-Übungen funktionieren komplett offline!)` 
          }
        ]);
      }
    } catch (e) {
      setChatMessages(prev => [
        ...prev,
        { 
          sender: "bot", 
          text: "Scusa! Ich kann dich gerade nicht erreichen. Der KI-Chat braucht Internetverbindung, aber du kannst weiterhin offline im Quizbereich trainieren! Ciao!" 
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const resetAllStats = () => {
    if (confirm("Möchtest du all deine erreichten Punkte, Fortschritte und Sektionsfragestände wirklich zurücksetzen?")) {
      const freshStats: UserStats = {
        score: 0,
        streak: 0,
        maxStreak: 0,
        completedCount: 0,
        correctAnswersCount: 0
      };
      saveStats(freshStats);
      setTopicProgress({});
      localStorage.removeItem("italiano_topic_progress");
      setQuestionIndex(0);
    }
  };

  // Props to feed designs
  const commonProps = {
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
    setCurrentDesign: changeAndSaveDesign,
    topics: TOPICS,
    vocabDb: VOCAB_DB,
    topicProgress
  };

  // Render selection of active style
  if (currentDesign === "2") {
    return <ModernLearning {...commonProps} />;
  } else if (currentDesign === "3") {
    return <CompactPro {...commonProps} />;
  } else {
    return <CleanMinimal {...commonProps} />;
  }
}
