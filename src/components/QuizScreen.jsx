import { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { soundManager } from '../utils/soundManager';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({ questions, onCompleteQuiz }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);

  const currentQuestion = questions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleSelectOption = (optionIdx) => {
    if (hasAnswered) return;
    setSelectedOption(optionIdx);

    if (optionIdx === currentQuestion.correctIndex) {
      setCorrectCount((prev) => prev + 1);
      soundManager.play('quizCorrect');
    } else {
      soundManager.play('quizWrong');
    }
  };

  const handleNext = () => {
    soundManager.play('click');
    if (isLastQuestion) {
      onCompleteQuiz(correctCount);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  return (
    <main className="quiz-screen">
      <section className="quiz-card glass-panel">
        <div className="quiz-top-row">
          <div className="quiz-badge">
            <HelpCircle size={16} />
            <span>FINAL KNOWLEDGE TEST</span>
          </div>
          <div className="quiz-progress-pill">
            Question {currentIndex + 1}/{questions.length}
          </div>
        </div>

        <div className="quiz-progress-bar" aria-hidden="true">
          <div
            className="quiz-progress-fill"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>

        <h2 className="quiz-question-text">{currentQuestion.question}</h2>

        <div className="quiz-options-list">
          {currentQuestion.options.map((optionText, idx) => {
            const isChosen = selectedOption === idx;
            const isRightAnswer = idx === currentQuestion.correctIndex;

            let stateClass = '';
            if (hasAnswered) {
              if (isRightAnswer) stateClass = 'quiz-option--correct';
              else if (isChosen) stateClass = 'quiz-option--wrong';
              else stateClass = 'quiz-option--dimmed';
            }

            return (
              <button
                key={optionText}
                type="button"
                className={`quiz-option ${stateClass}`}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
              >
                <span className="quiz-option-letter">{OPTION_LETTERS[idx]}</span>
                <span className="quiz-option-text">{optionText}</span>
                {hasAnswered && isRightAnswer && (
                  <CheckCircle2 size={20} className="quiz-option-status" />
                )}
                {hasAnswered && isChosen && !isRightAnswer && (
                  <XCircle size={20} className="quiz-option-status" />
                )}
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div className={`quiz-feedback ${isCorrect ? 'quiz-feedback--correct' : 'quiz-feedback--wrong'}`}>
            <div className="quiz-feedback-title">
              {isCorrect ? 'CORRECT! +5 BONUS POINTS' : 'NOT QUITE — HERE IS THE ANSWER:'}
            </div>
            <p className="quiz-feedback-text">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="quiz-footer">
          <button
            type="button"
            className="btn-primary"
            disabled={!hasAnswered}
            onClick={handleNext}
          >
            <span>{isLastQuestion ? 'VIEW MISSION RESULTS' : 'NEXT QUESTION'}</span>
            <ArrowRight size={19} />
          </button>
        </div>
      </section>
    </main>
  );
}
