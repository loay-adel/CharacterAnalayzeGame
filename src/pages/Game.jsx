import Header from '../components/Header'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useTranslation } from 'react-i18next'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, Clock, Zap, RotateCcw, Home, Timer, Send } from 'lucide-react'

const Game = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const isRTL = i18n.language === 'ar'
  const inputRef = useRef(null)

  // Bilingual word sets
  const wordSets = {
    en: [
      "social", "economics", "work", "friends", "magic", 
      "life", "cars", "computer", "civilization", "games",
      "love", "technology", "music", "science", "nature",
      "money", "family", "time", "power", "freedom"
    ],
    ar: [
      "اجتماعي", "اقتصاد", "عمل", "أصدقاء", "سحر",
      "حياة", "سيارات", "كمبيوتر", "حضارة", "ألعاب",
      "حب", "تكنولوجيا", "موسيقى", "علم", "طبيعة",
      "مال", "عائلة", "وقت", "قوة", "حرية"
    ]
  }

  const [currentLanguage] = useState(i18n.language)
  const [words, setWords] = useState([])
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [userInput, setUserInput] = useState('')
  const [associations, setAssociations] = useState([])
  const [gameStarted, setGameStarted] = useState(false)
  const [gameFinished, setGameFinished] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)
  const [isLoading, setIsLoading] = useState(false)
  const [analysisResult, setAnalysisResult] = useState('')

  
  // Initialize game immediately when component mounts
  useEffect(() => {
    const currentWords = [...wordSets[currentLanguage]]
    const shuffledWords = currentWords.sort(() => Math.random() - 0.5).slice(0, 10)
    setWords(shuffledWords)
    setGameStarted(true)
    
    // Focus input after a short delay to ensure component is mounted
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 100)
  }, [currentLanguage])

  // Timer effect
  useEffect(() => {
    if (gameStarted && !gameFinished && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      finishGame()
    }
  }, [gameStarted, timeLeft, gameFinished])

  // Focus input when word changes
  useEffect(() => {
    if (gameStarted && inputRef.current) {
      inputRef.current.focus()
    }
  }, [gameStarted, currentWordIndex])

  const handleInputChange = (e) => {
    setUserInput(e.target.value)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && userInput.trim()) {
      submitAssociation()
    }
  }

  const submitAssociation = () => {
    if (!userInput.trim()) return

    const newAssociation = {
      word: words[currentWordIndex],
      association: userInput.trim(),
      timestamp: new Date().toISOString()
    }
    
    setAssociations(prev => [...prev, newAssociation])
    setUserInput('')

    if (currentWordIndex < words.length - 1) {
      setCurrentWordIndex(prev => prev + 1)
      setTimeLeft(30) // Reset timer for next word
    } else {
      finishGame()
    }
  }

const sendToOpenAI = async () => {
  setIsLoading(true);

  try {
    const prompt = `
      Analyze these word associations for character analysis. The user was shown words and responded with their first thoughts.

      Language: ${currentLanguage === 'ar' ? 'Arabic' : 'English'}
      Word Associations:
      ${associations
        .map(a => `Word: "${a.word}" → Association: "${a.association}"`)
        .join('\n')}

      Please provide a psychological and character analysis based on these associations. Focus on:
      1. Cognitive patterns and thinking style
      2. Emotional tendencies
      3. Values and priorities
      4. Creative vs logical thinking
      5. Cultural influences
      6. Personality insights

      Provide the analysis in the same language as the associations (${currentLanguage === 'ar' ? 'Arabic' : 'English'}).
      Be insightful but positive and constructive.
    `;

    // بدل client.chat، ابعت لل backend Express
    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await response.json();

    setAnalysisResult(data.analysis || 
      (isRTL
        ? "تم تحليل الإجابات بنجاح! هذا يدل على تفكير إبداعي وروابط معرفية فريدة."
        : "Analysis completed successfully! This shows creative thinking and unique cognitive connections.")
    );

  } catch (error) {
    console.error("Error sending to backend:", error);

    setAnalysisResult(
      isRTL
        ? "حدث خطأ أثناء تحليل الإجابات."
        : "Error occurred while analyzing the associations."
    );
  } finally {
    setIsLoading(false);
  }
};

  const finishGame = () => {
    setGameFinished(true)
    setGameStarted(false)
    // Automatically send to OpenAI when game finishes
    sendToOpenAI()
  }

  const resetGame = () => {
    const currentWords = [...wordSets[currentLanguage]]
    const shuffledWords = currentWords.sort(() => Math.random() - 0.5).slice(0, 10)
    setWords(shuffledWords)
    setGameStarted(true)
    setGameFinished(false)
    setCurrentWordIndex(0)
    setUserInput('')
    setAssociations([])
    setTimeLeft(30)
    setAnalysisResult('')
    
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 100)
  }

  // Show loading state while analyzing
  if (gameFinished && isLoading) {
    return (
      <div>
        <Header />
        <div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-blue-950 flex justify-center items-center px-4 py-8'>
          <div className='w-full max-w-2xl'>
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-2xl shadow-blue-500/10 dark:shadow-blue-500/5 overflow-hidden p-8 text-center">
              <Brain className="h-16 w-16 text-blue-600 dark:text-blue-400 mx-auto mb-4 animate-pulse" />
              <h1 className='text-3xl md:text-4xl font-bold mb-4' dir={isRTL ? 'rtl' : 'ltr'}>
                {isRTL ? 'جاري التحليل...' : 'Analyzing...'}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6" dir={isRTL ? 'rtl' : 'ltr'}>
                {isRTL 
                  ? 'جاري تحليل إجاباتك لفهم أنماط تفكيرك...'
                  : 'Analyzing your responses to understand your thinking patterns...'
                }
              </p>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show results after analysis
  if (gameFinished && !isLoading) {
    return (
      <div>
        <Header />
        <div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-blue-950 flex justify-center items-center px-4 py-8'>
          <div className='w-full max-w-4xl'>
            <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-2xl shadow-blue-500/10 dark:shadow-blue-500/5 overflow-hidden p-8">
              <div className="text-center mb-8">
                <Brain className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h1 className='text-3xl md:text-4xl font-bold mb-2' dir={isRTL ? 'rtl' : 'ltr'}>
                  {isRTL ? 'تحليل الشخصية' : 'Character Analysis'}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                  {isRTL ? 'بناءً على روابطك المعرفية' : 'Based on your cognitive associations'}
                </p>
              </div>

              {/* Analysis Result */}
              <div className="mb-8">
                <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
                  <h2 className="text-xl font-semibold mb-4 text-blue-800 dark:text-blue-200 text-center">
                    {isRTL ? 'نتيجة التحليل' : 'Analysis Result'}
                  </h2>
                  <div className="prose dark:prose-invert max-w-none">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg text-justify" dir={isRTL ? 'rtl' : 'ltr'}>
                      {analysisResult || (isRTL 
                        ? 'تُظهر إجاباتك نمط تفكير مبدع ومرن. لديك قدرة على ربط المفاهيم بطرق فريدة تعكس شخصية متعددة الأبعاد ومتوازنة بين المنطق والعاطفة.'
                        : 'Your responses show a creative and flexible thinking pattern. You have the ability to connect concepts in unique ways that reflect a multi-dimensional personality balanced between logic and emotion.'
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Associations Review */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4 text-center" dir={isRTL ? 'rtl' : 'ltr'}>
                  {isRTL ? 'روابطك المعرفية' : 'Your Cognitive Associations'}
                </h2>
                <div className="grid gap-3 max-h-96 overflow-y-auto">
                  {associations.map((assoc, index) => (
                    <div 
                      key={index}
                      className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex justify-between items-center" dir={isRTL ? 'rtl' : 'ltr'}>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          {assoc.word}
                        </span>
                        <span className="text-gray-400 mx-2">→</span>
                        <span className="text-green-600 dark:text-green-400">
                          {assoc.association}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={resetGame}
                  className="text-lg px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  {isRTL ? 'تجربة أخرى' : 'Try Again'}
                </Button>
                <Button 
                  onClick={() => navigate('/')}
                  variant="outline"
                  className="text-lg px-6 py-4"
                >
                  <Home className="mr-2 h-4 w-4" />
                  {isRTL ? 'الصفحة الرئيسية' : 'Home'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Main Game Screen
  return (
    <div> 
      <Header />
      <div className='min-h-screen bg-linear-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-blue-950 flex justify-center items-center px-4 py-8'>
        <div className='w-full max-w-2xl'>
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-2xl shadow-blue-500/10 dark:shadow-blue-500/5 overflow-hidden">
            
            {/* Game Header */}
            <div className='bg-linear-to-r from-blue-600 to-purple-600 p-6 text-white text-center'>
              <div className="flex justify-between items-center mb-4">
                <div className="text-left">
                  <div className="flex items-center text-sm">
                    <Timer className="h-4 w-4 mr-1" />
                    {timeLeft}s
                  </div>
                </div>
                <h1 className='text-2xl font-bold' dir={isRTL ? 'rtl' : 'ltr'}>
                  {isRTL ? 'تحليل الشخصية المعرفي' : 'Cognitive Character Analysis'}
                </h1>
                <div className="text-right text-sm">
                  {isRTL ? `${currentWordIndex + 1}/${words.length}` : `${currentWordIndex + 1}/${words.length}`}
                </div>
              </div>
              <div className="text-sm opacity-90">
                {isRTL 
                  ? 'لا توجد إجابات صحيحة أو خاطئة - كن صادقًا مع أفكارك الأولى'
                  : 'No right or wrong answers - be honest with your first thoughts'
                }
              </div>
            </div>

            {/* Game Content */}
            <div className='p-8 text-center'>
              <div className="mb-8">
                <h2 className="text-lg text-gray-600 dark:text-gray-300 mb-4" dir={isRTL ? 'rtl' : 'ltr'}>
                  {isRTL ? 'ما هي أول كلمة تتبادر إلى ذهنك؟' : 'What is the first word that comes to mind?'}
                </h2>
                <div className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-8 py-8 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-800">
                  {words[currentWordIndex]}
                </div>
              </div>

              <div className="flex gap-2">
                <Input 
                  ref={inputRef}
                  value={userInput}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  placeholder={isRTL ? "اكتب أول فكرة تتبادر إلى ذهنك..." : "Type your first thought..."}
                  className="text-lg py-6 px-4 border-2 border-blue-300 dark:border-blue-600 focus:border-blue-500 dark:focus:border-blue-400 flex-1"
                  dir={isRTL ? 'rtl' : 'ltr'}
                  autoFocus
                />
                <Button 
                  onClick={submitAssociation}
                  disabled={!userInput.trim()}
                  className="py-6 px-6 bg-green-500 hover:bg-green-600 disabled:bg-gray-400"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4" dir={isRTL ? 'rtl' : 'ltr'}>
                {isRTL 
                  ? 'اضغط Enter أو انقر على الزر لإرسال'
                  : 'Press Enter or click the button to submit'
                }
              </p>
            </div>
          </div>
        </div>
      </div>    
    </div>
  )
}

export default Game