import React, { useState } from 'react';
import { diagnosticQuestions } from '../data/diagnosticQuestions';
import SkillRadarReport from './SkillRadarReport';
import { Sparkles, HelpCircle, CheckCircle, ArrowRight, HelpCircle as QuestionIcon } from 'lucide-react';

export default function ProgressionDiagnostic() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [accumulatedScores, setAccumulatedScores] = useState({
    gameLoop: 0,
    physics: 0,
    graphics: 0,
    input: 0,
    audio: 0
  });
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQ = diagnosticQuestions[currentStep];

  const handleSelectOption = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null) return;
    const choice = currentQ.options[selectedOption];
    
    // Accumulate scores
    const newScores = { ...accumulatedScores };
    if (choice.score) {
      Object.keys(choice.score).forEach(key => {
        if (newScores[key] !== undefined) {
          newScores[key] = Math.min(100, newScores[key] + choice.score[key]);
        }
      });
    }

    setAccumulatedScores(newScores);
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    if (currentStep < diagnosticQuestions.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setAccumulatedScores({
      gameLoop: 0,
      physics: 0,
      graphics: 0,
      input: 0,
      audio: 0
    });
    setIsCompleted(false);
  };

  return (
    <section id="diagnostic" className="py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-xs font-mono font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PROGRESSION ANALYZER & SKILL DIAGNOSTIC</span>
          </div>
          <h2 className="text-3xl font-mono font-extrabold text-white">
            Identify Areas Needing Improvement
          </h2>
          <p className="text-slate-400 text-sm font-sans mt-2 max-w-xl mx-auto">
            Answer 5 scenario-based game development questions to evaluate your understanding of the 5 core pillars and pinpoint your abstraction traps.
          </p>
        </div>

        {isCompleted ? (
          <SkillRadarReport scores={accumulatedScores} onReset={handleReset} />
        ) : (
          <div className="rounded-2xl bg-[#0c1322] border border-[#1a273e] p-6 sm:p-8 space-y-6 shadow-2xl">
            {/* Step Counter */}
            <div className="flex justify-between items-center text-xs font-mono border-b border-[#182338] pb-4">
              <span className="text-cyan-400 font-bold uppercase">
                QUESTION {currentStep + 1} OF {diagnosticQuestions.length}
              </span>
              <span className="text-slate-400">
                Pillar Target: <strong className="text-yellow-400">{currentQ.pillar}</strong>
              </span>
            </div>

            {/* Question Text */}
            <h3 className="text-lg sm:text-xl font-bold text-white font-sans leading-snug">
              {currentQ.question}
            </h3>

            {/* Options list */}
            <div className="space-y-3 pt-2">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                let optionStyle = "bg-[#070b14] border-[#162238] text-slate-300 hover:border-cyan-500/50";
                
                if (isSelected) {
                  optionStyle = "bg-cyan-500/10 border-cyan-400 text-cyan-200 shadow-md shadow-cyan-500/10";
                }

                if (isAnswered) {
                  if (opt.isCorrect) {
                    optionStyle = "bg-emerald-500/15 border-emerald-500 text-emerald-200";
                  } else if (isSelected && !opt.isCorrect) {
                    optionStyle = "bg-rose-500/15 border-rose-500 text-rose-200";
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    disabled={isAnswered}
                    className={`w-full p-4 rounded-xl border text-left text-sm font-sans transition-all flex items-start gap-3 ${optionStyle}`}
                  >
                    <span className="font-mono text-xs font-bold text-slate-400 mt-0.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="flex-1">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Feedback message if answered */}
            {isAnswered && (
              <div className={`p-4 rounded-xl text-xs font-sans border ${
                currentQ.options[selectedOption]?.isCorrect
                  ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
              }`}>
                <p className="font-bold mb-1">
                  {currentQ.options[selectedOption]?.isCorrect ? '✅ Excellent Analysis!' : '❌ Abstraction Trap Detected!'}
                </p>
                <p>{currentQ.options[selectedOption]?.feedback}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end pt-4 border-t border-[#182338]">
              {!isAnswered ? (
                <button
                  onClick={handleConfirmAnswer}
                  disabled={selectedOption === null}
                  className={`px-6 py-2.5 rounded-xl font-mono text-xs font-bold uppercase transition-all ${
                    selectedOption !== null
                      ? 'bg-yellow-400 hover:bg-yellow-300 text-black shadow-md shadow-yellow-400/20'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono font-extrabold text-xs uppercase transition-all shadow-md shadow-cyan-500/20"
                >
                  <span>{currentStep < diagnosticQuestions.length - 1 ? 'Next Question' : 'View Full Improvement Report'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
