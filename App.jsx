import { useState, useEffect } from 'react';

/* ─── Free Trivia API (No Key Needed) ─────────────────────────── */
const TRIVIA_API = 'https://opentdb.com/api.php';

async function fetchQuestions(amount = 10) {
  try {
    const res = await fetch(`${TRIVIA_API}?amount=${amount}&type=multiple`);
    const data = await res.json();
    if (data.response_code !== 0) throw new Error('API Error');
    
    return data.results.map((q, i) => {
      // Decode HTML entities from API
      const decoder = document.createElement('textarea');
      const decode = (str) => { decoder.innerHTML = str; return decoder.value; };
      
      const allAnswers = [...q.incorrect_answers, q.correct_answer]
        .map(decode)
        .sort(() => Math.random() - 0.5);
        
      return {
        id: i,
        category: decode(q.category),
        question: decode(q.question),
        correctAnswer: decode(q.correct_answer),
        allAnswers
      };
    });
  } catch (err) {
    console.error(err);
    return []; // Fallback to "Play Again" state
  }
}

/* ─── Ad Component ────────────────────────────────────────────── */
function AdSlot({ slot, format = 'auto', className = '' }) {
  // When your AdSense is approved, replace data-ad-client and data-ad-slot
  return (
    <div className={`w-full flex justify-center items-center my-4 ${className}`}>
      <ins className="adsbygoogle"
        style={{ display: 'block', minHeight: '90px', background: 'var(--color-bg-2)', borderRadius: '8px' }}
        data-ad-client="ca-pub-XXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
      {/* Placeholder text to show where ads are during dev */}
      <div className="absolute text-text-dim text-xs font-mono opacity-50 pointer-events-none">
        Ad Space ({slot})
      </div>
    </div>
  );
}

/* ─── Main App ────────────────────────────────────────────────── */
export default function App() {
  const [gameState, setGameState] = useState('start'); // start | playing | gameover
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [whispersLeft, setWhispersLeft] = useState(3);
  const [activeAnswers, setActiveAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [loading, setLoading] = useState(false);

  const currentQuestion = questions[currentIndex];

  const startGame = async () => {
    setLoading(true);
    const qs = await fetchQuestions(10);
    if (qs.length > 0) {
      setQuestions(qs);
      setCurrentIndex(0);
      setScore(0);
      setWhispersLeft(3);
      setGameState('playing');
    }
    setLoading(false);
  };

  const useWhisper = () => {
    if (whispersLeft <= 0 || !currentQuestion || selectedAnswer) return;
    
    // Remove 2 incorrect answers
    const incorrectToRemove = currentQuestion.allAnswers
      .filter(a => a !== currentQuestion.correctAnswer)
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
      
    setActiveAnswers(prev => prev.filter(a => !incorrectToRemove.includes(a)));
    setWhispersLeft(prev => prev - 1);
  };

  const handleAnswer = (answer) => {
    if (selectedAnswer) return; // Already answered
    
    const correct = answer === currentQuestion.correctAnswer;
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    
    if (correct) setScore(prev => prev + 10);
  };

  const nextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      setGameState('gameover');
    } else {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setActiveAnswers(questions[currentIndex + 1].allAnswers);
    }
  };

  // Initialize answers when question changes
  useEffect(() => {
    if (currentQuestion) setActiveAnswers(currentQuestion.allAnswers);
  }, [currentQuestion]);

  return (
    <div className="min-h-screen flex flex-col font-body">
      
      {/* ─── Top Ad Banner ─── */}
      <AdSlot slot="top-banner" className="hidden md:flex" />

      <div className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">
        
        {/* ─── Main Content ─── */}
        <main className="flex flex-col items-center">
          
          {gameState === 'start' && (
            <div className="text-center mt-20 space-y-8">
              <h1 className="font-display text-5xl md:text-6xl text-gold leading-tight">
                Trivia Whisperer
              </h1>
              <p className="text-text-muted text-xl max-w-md mx-auto">
                Listen closely. The answer is already within reach. Use your whispers wisely.
              </p>
              <button 
                onClick={startGame}
                disabled={loading}
                className="px-8 py-4 bg-gold text-bg-0 font-bold text-lg rounded-lg hover:bg-gold-dim transition-colors disabled:opacity-50 shadow-lg shadow-gold-glow"
              >
                {loading ? 'Consulting the archives...' : 'Begin the Trial'}
              </button>
            </div>
          )}

          {gameState === 'playing' && currentQuestion && (
            <div className="w-full max-w-2xl space-y-8 animate-fade-in">
              
              {/* Stats Bar */}
              <div className="flex justify-between items-center font-mono text-sm text-text-muted">
                <span>Question {currentIndex + 1}/{questions.length}</span>
                <span className="text-gold font-bold text-lg">{score} pts</span>
              </div>

              {/* Question Card */}
              <div className="bg-bg-1 border border-border-dim rounded-xl p-8 shadow-lg">
                <span className="text-text-dim font-mono text-xs uppercase tracking-widest">
                  {currentQuestion.category}
                </span>
                <h2 className="font-display text-2xl md:text-3xl mt-3 text-text leading-snug">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* Answers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeAnswers.map((answer, idx) => {
                  let btnClass = "bg-bg-2 border-border-dim text-text hover:border-gold hover:text-gold";
                  
                  if (selectedAnswer) {
                    if (answer === currentQuestion.correctAnswer) {
                      btnClass = "bg-success/20 border-success text-success";
                    } else if (answer === selectedAnswer && !isCorrect) {
                      btnClass = "bg-danger/20 border-danger text-danger";
                    } else {
                      btnClass = "bg-bg-2 border-border-dim text-text-dim opacity-50";
                    }
                  }

                  return (
                    <button 
                      key={idx}
                      onClick={() => handleAnswer(answer)}
                      disabled={!!selectedAnswer}
                      className={`p-5 rounded-xl border-2 text-left transition-all font-semibold ${btnClass}`}
                    >
                      {answer}
                    </button>
                  );
                })}
              </div>

              {/* ─── Mobile Inline Ad ─── */}
              <AdSlot slot="mobile-inline" className="md:hidden" />

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                {!selectedAnswer && (
                  <button 
                    onClick={useWhisper}
                    disabled={whispersLeft <= 0}
                    className="px-6 py-3 border-2 border-blue-accent text-blue-accent rounded-lg hover:bg-blue-accent/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed font-mono"
                  >
                    Use Whisper ({whispersLeft} left)
                  </button>
                )}
                
                {selectedAnswer && (
                  <button 
                    onClick={nextQuestion}
                    className="px-8 py-3 bg-gold text-bg-0 rounded-lg font-bold hover:bg-gold-dim transition-colors"
                  >
                    {currentIndex + 1 >= questions.length ? 'See Results' : 'Next Question'}
                  </button>
                )}
              </div>
            </div>
          )}

          {gameState === 'gameover' && (
            <div className="text-center mt-20 space-y-8">
              <h2 className="font-display text-4xl text-gold">The Trial Concludes</h2>
              <div className="text-6xl font-bold text-text">{score} <span className="text-2xl text-text-muted">points</span></div>
              <p className="text-text-muted text-lg">
                {score >= 80 ? 'The scholar bows to your wisdom.' : 
                 score >= 50 ? 'A respectable pursuit of knowledge.' : 
                 'The archives remain sealed... for now.'}
              </p>
              <button 
                onClick={startGame}
                className="px-8 py-4 bg-gold text-bg-0 font-bold text-lg rounded-lg hover:bg-gold-dim transition-colors"
              >
                Play Again
              </button>
            </div>
          )}

        </main>

        {/* ─── Desktop Sidebar Ad ─── */}
        <aside className="hidden lg:block">
          <div className="sticky top-8 space-y-8">
            <div className="bg-bg-1 border border-border-dim rounded-xl p-4">
              <h3 className="font-display text-lg text-gold mb-4">How To Play</h3>
              <ul className="space-y-3 text-text-muted text-sm font-light">
                <li>1. Answer 10 trivia questions</li>
                <li>2. Use <span className="text-blue-accent font-medium">Whispers</span> to remove wrong answers</li>
                <li>3. Correct answers earn 10 points</li>
              </ul>
            </div>
            <AdSlot slot="sidebar" />
          </div>
        </aside>

      </div>

      {/* ─── Bottom Ad Banner ─── */}
      <footer className="mt-auto py-8 border-t border-border-dim">
        <AdSlot slot="bottom-banner" />
        <p className="text-center text-text-dim text-xs font-mono mt-4">
          © Trivia Whisperer · An educational riddle engine.
        </p>
      </footer>

    </div>
  );
}
