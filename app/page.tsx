"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Compass, Home as HomeIcon, BookOpen, Users,
  Star, Music, Landmark, Hotel,
  VolumeX, Zap, Headphones, Coffee,
  MessageCircle, Heart, Eye, Search,
  Rocket, Smartphone, Target, type LucideIcon,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type Personality = "aventurier" | "sucre" | "zen" | "social";

interface Answer {
  text: string;
  personality: Personality;
  icon: LucideIcon;
}

interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

interface Result {
  personality: Personality;
  title: string;
  coffee: string;
  tagline: string;
  description: string;
  image: string;
  emoji: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const questions: Question[] = [
  {
    id: 1,
    text: "C'est le weekend — qu'est-ce que tu fais ?",
    answers: [
      { text: "Je retrouve des amis, plus on est mieux c'est", personality: "social", icon: Users },
      { text: "Je pars explorer quelque chose de nouveau", personality: "aventurier", icon: Compass },
      { text: "Je lis ou je médite en silence", personality: "zen", icon: BookOpen },
      { text: "Je reste chez moi, au chaud, dans mon cocon", personality: "sucre", icon: HomeIcon },
    ],
  },
  {
    id: 2,
    text: "Tu pars en voyage — tu choisis quoi ?",
    answers: [
      { text: "Un hôtel cosy avec spa et room service", personality: "sucre", icon: Hotel },
      { text: "Une ville animée avec des amis", personality: "social", icon: Music },
      { text: "Une destination insolite et un peu risquée", personality: "aventurier", icon: Star },
      { text: "Un voyage culturel, musées et architecture", personality: "zen", icon: Landmark },
    ],
  },
  {
    id: 3,
    text: "Ta playlist idéale pour travailler ?",
    answers: [
      { text: "Silence total ou sons naturels", personality: "zen", icon: VolumeX },
      { text: "Rock ou électro qui donne de l'énergie", personality: "aventurier", icon: Zap },
      { text: "Musique pop ou ce que les collègues ont mis", personality: "social", icon: Headphones },
      { text: "Lo-fi ou jazz doux en fond", personality: "sucre", icon: Coffee },
    ],
  },
  {
    id: 4,
    text: "Tu arrives dans un nouveau café — tu fais quoi ?",
    answers: [
      { text: "Tu engages la conversation avec le barista", personality: "social", icon: MessageCircle },
      { text: "Tu commandes ton préféré habituel + un gâteau", personality: "sucre", icon: Heart },
      { text: "Tu observes, tu lis la carte en détail avant de choisir", personality: "zen", icon: Eye },
      { text: "Tu demandes leur spécialité la plus originale", personality: "aventurier", icon: Search },
    ],
  },
  {
    id: 5,
    text: "C'est lundi matin — comment tu te sens ?",
    answers: [
      { text: "Motivé(e) — nouvelle semaine, nouvelles opportunités", personality: "aventurier", icon: Rocket },
      { text: "Tu checkes les messages pour voir ce que font les autres", personality: "social", icon: Smartphone },
      { text: "Tu as besoin de ton rituel comfort avant tout", personality: "sucre", icon: Coffee },
      { text: "Focalisé(e) — tu as ta liste, tu suis le plan", personality: "zen", icon: Target },
    ],
  },
];

const results: Record<Personality, Result> = {
  aventurier: {
    personality: "aventurier",
    title: "L'Aventurier Audacieux",
    coffee: "Double Espresso",
    tagline: "Tu vis pour l'intensité",
    description: "Tu n'attends pas que les choses arrivent — tu vas les chercher. Intense, direct, toujours prêt(e) pour le prochain défi. Ton café te ressemble : puissant, sans fioritures, inoubliable.",
    image: "/espresso.jpg",
    emoji: "🔥",
  },
  sucre: {
    personality: "sucre",
    title: "L'Enthousiaste Sucré",
    coffee: "Latte Caramel",
    tagline: "La vie est trop courte pour l'amertume",
    description: "Tu sais apprécier les petits plaisirs. Chaleureux(se), généreux(se), tu transformes les moments ordinaires en souvenirs. Ton café est une récompense bien méritée.",
    image: "/caramel-latte.jpg",
    emoji: "🍬",
  },
  zen: {
    personality: "zen",
    title: "Le Minimaliste Zen",
    coffee: "Café Noir Single Origin",
    tagline: "Simple. Pur. Parfait.",
    description: "Tu vas à l'essentiel. Pas de bruit, pas de superflu — juste ce qui compte vraiment. Ton café reflète cette quête de pureté : un grain d'exception, rien de plus.",
    image: "/black-coffee.jpg",
    emoji: "🧘",
  },
  social: {
    personality: "social",
    title: "Le Papillon Social",
    coffee: "Cappuccino",
    tagline: "Le café est meilleur en bonne compagnie",
    description: "Tu es dans ton élément quand tu es entouré(e). Communicatif(ve), chaleureux(se), tu crées des liens naturellement. Ton café est l'excuse parfaite pour une bonne conversation.",
    image: "/cappuccino.jpg",
    emoji: "☕",
  },
};

// ─── Helper ──────────────────────────────────────────────────────────────────

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [phase, setPhase] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<Personality, number>>({
    aventurier: 0, sucre: 0, zen: 0, social: 0,
  });
  const [shuffledAnswers, setShuffledAnswers] = useState<Answer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const startQuiz = () => {
    setPhase("quiz");
    setShuffledAnswers(shuffleArray(questions[0].answers));
  };

  const handleAnswer = (answer: Answer, index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setTimeout(() => {
      const newScores = { ...scores, [answer.personality]: scores[answer.personality] + 1 };
      setScores(newScores);
      if (currentQuestion + 1 < questions.length) {
        const nextQ = currentQuestion + 1;
        setCurrentQuestion(nextQ);
        setShuffledAnswers(shuffleArray(questions[nextQ].answers));
        setSelectedAnswer(null);
      } else {
        const winner = Object.entries(newScores).reduce((a, b) =>
          b[1] > a[1] ? b : a
        )[0] as Personality;
        setResult(results[winner]);
        setPhase("result");
      }
    }, 600);
  };

  const resetQuiz = () => {
    setPhase("intro");
    setCurrentQuestion(0);
    setScores({ aventurier: 0, sucre: 0, zen: 0, social: 0 });
    setShuffledAnswers([]);
    setSelectedAnswer(null);
    setResult(null);
  };

  // ── Intro ──────────────────────────────────────────────────────────────────
  if (phase === "intro") {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ background: "linear-gradient(160deg, #0F0D0A 0%, #1A1410 100%)" }}>
        <div className="max-w-lg w-full text-center">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-8" style={{ color: "#C9A96E" }}>
            ☕ Basecamp Coffee
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ fontFamily: "'Playfair Display', serif", color: "#F5F0E8" }}>
            Quelle est ta personnalité café ?
          </h1>
          <p className="text-base mb-10 leading-relaxed" style={{ color: "#6A5A4A" }}>
            5 questions pour découvrir ta boisson signature et ton profil café. Simple, fun, et étonnamment juste.
          </p>
          <button
            onClick={startQuiz}
            className="px-8 py-4 font-semibold text-sm tracking-wider uppercase transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #C9A96E, #E8B97A)", color: "#0F0D0A", borderRadius: "2px" }}
          >
            Découvrir ma personnalité →
          </button>
          <p className="text-xs mt-5" style={{ color: "#3A2A1A" }}>
            5 questions · 2 minutes · Résultat immédiat
          </p>
        </div>
      </main>
    );
  }

  // ── Quiz ───────────────────────────────────────────────────────────────────
  if (phase === "quiz") {
    const question = questions[currentQuestion];
    const progress = (currentQuestion / questions.length) * 100;

    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ background: "linear-gradient(160deg, #0F0D0A 0%, #1A1410 100%)" }}>
        <div className="max-w-xl w-full">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: "#C9A96E" }}>
                ☕ Basecamp Coffee
              </p>
              <p className="text-xs" style={{ color: "#3A2A1A" }}>
                {currentQuestion + 1} / {questions.length}
              </p>
            </div>
            <div className="h-px w-full" style={{ background: "#2A2420" }}>
              <div
                className="h-px transition-all duration-500"
                style={{ width: `${progress}%`, background: "linear-gradient(90deg, #C9A96E, #E8B97A)" }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="p-8 border" style={{ background: "#1A1612", borderColor: "#2A2420", borderRadius: "2px" }}>
            <h2 className="text-2xl font-bold mb-8 leading-snug" style={{ fontFamily: "'Playfair Display', serif", color: "#F5F0E8" }}>
              {question.text}
            </h2>
            <div className="flex flex-col gap-3">
              {shuffledAnswers.map((answer, index) => {
                const Icon = answer.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(answer, index)}
                    disabled={selectedAnswer !== null}
                    className="w-full text-left px-5 py-4 border text-sm font-medium transition-all duration-200 flex items-center gap-3"
                    style={{
                      background: selectedAnswer === index ? "#251E12" : "transparent",
                      borderColor: selectedAnswer === index ? "#C9A96E" : "#2A2420",
                      color: selectedAnswer === index ? "#E8B97A" : "#6A5A4A",
                      cursor: selectedAnswer !== null ? "default" : "pointer",
                      borderRadius: "2px",
                    }}
                    onMouseEnter={e => {
                      if (selectedAnswer === null) {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "#C9A96E66";
                        (e.currentTarget as HTMLButtonElement).style.color = "#C9A96E";
                      }
                    }}
                    onMouseLeave={e => {
                      if (selectedAnswer !== index) {
                        (e.currentTarget as HTMLButtonElement).style.borderColor = "#2A2420";
                        (e.currentTarget as HTMLButtonElement).style.color = "#6A5A4A";
                      }
                    }}
                  >
                    <Icon size={16} style={{ flexShrink: 0, opacity: 0.7 }} />
                    {answer.text}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ── Result ─────────────────────────────────────────────────────────────────
  if (phase === "result" && result) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ background: "linear-gradient(160deg, #0F0D0A 0%, #1A1410 100%)" }}>
        <div className="max-w-xl w-full">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase mb-6 text-center" style={{ color: "#C9A96E" }}>
            ☕ Ta personnalité café
          </p>

          {/* Result Card */}
          <div className="border overflow-hidden mb-4" style={{ borderColor: "#C9A96E33", background: "#1A1612", borderRadius: "2px" }}>
            {/* Image */}
            <div className="relative w-full h-56 overflow-hidden">
              <Image
                src={result.image}
                alt={result.coffee}
                fill
                className="object-cover"
                style={{ filter: "brightness(0.7) sepia(0.15)" }}
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #1A1612 10%, transparent 70%)" }} />
              <div className="absolute bottom-4 left-6">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-1" style={{ color: "#C9A96E" }}>
                  Ta boisson signature
                </p>
                <p className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#F5F0E8" }}>
                  {result.coffee}
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="flex items-start gap-4 mb-4">
                <span className="text-3xl">{result.emoji}</span>
                <div>
                  <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#F5F0E8" }}>
                    {result.title}
                  </h1>
                  <p className="text-sm italic" style={{ color: "#C9A96E" }}>
                    &ldquo;{result.tagline}&rdquo;
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "#6A5A4A" }}>
                {result.description}
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="p-6 mb-5 border" style={{ background: "#1F1A0F", borderColor: "#C9A96E55", borderRadius: "2px" }}>
            <div className="flex items-start gap-4">
              <div className="text-xl mt-0.5">🎁</div>
              <div className="flex-1">
                <p className="text-sm font-bold mb-1" style={{ color: "#E8B97A" }}>
                  -20% sur ton {result.coffee} cette semaine
                </p>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "#4A3A2A" }}>
                  Viens tester ta personnalité café dans ton Basecamp Coffee local. Offre valable 7 jours.
                </p>
                <button
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 hover:opacity-90 active:scale-95"
                  style={{ background: "linear-gradient(135deg, #C9A96E, #E8B97A)", color: "#0F0D0A", borderRadius: "2px" }}
                >
                  Trouver mon Basecamp →
                </button>
              </div>
            </div>
          </div>

          {/* Restart */}
          <div className="text-center">
            <button
              onClick={resetQuiz}
              className="text-xs uppercase tracking-wider transition-all duration-200 hover:opacity-60"
              style={{ color: "#3A2A1A" }}
            >
              ↺ Recommencer le quiz
            </button>
          </div>
        </div>
      </main>
    );
  }

  return null;
}
