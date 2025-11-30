import { Button } from "@/components/ui/button"
import Header from "../components/Header"
import { useTranslation } from 'react-i18next';
import { Brain, Clock, Zap, Languages } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
    const nav=useNavigate()
  return (
    <>
      <Header />
      <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-blue-950 flex justify-center items-center px-4 py-8">
        <div className="w-full max-w-4xl">
          {/* Main Card */}
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border border-gray-200/50 dark:border-gray-700/50 rounded-2xl shadow-2xl shadow-blue-500/10 dark:shadow-blue-500/5 overflow-hidden">
            {/* Header Section */}
            <div className="bg-linear-to-r from-blue-600 to-purple-600 p-8 text-white text-center">
              <div className="flex justify-center items-center mb-4">
                <Brain className="h-12 w-12 mr-3" />
                <Zap className="h-8 w-8 mr-3 opacity-80" />
                <Languages className="h-10 w-10 opacity-80" />
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4" dir={isRTL ? 'rtl' : 'ltr'}>
                {t('home.title')}
              </h1>
              <h2 className="text-xl md:text-2xl opacity-90 font-semibold" dir={isRTL ? 'rtl' : 'ltr'}>
                {t('home.subtitle')}
              </h2>
            </div>

            {/* Content Section */}
            <div className="p-8 md:p-12">
              {/* Instructions Card */}
              <div className="bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/50 dark:border-blue-800/50 rounded-xl p-6 mb-8">
                <div className="flex items-start space-x-4 rtl:space-x-reverse" dir={isRTL ? 'rtl' : 'ltr'}>
                  <div className="shrink-0">
                    <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400 mt-1" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
                      {isRTL ? "كيفية اللعب" : "How It Works"}
                    </h3>
                    <p 
                      className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg"
                      dir={isRTL ? 'rtl' : 'ltr'}
                      dangerouslySetInnerHTML={{ 
                        __html: t('home.instructions') 
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4 text-center">
                  <Zap className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-1">
                    {isRTL ? "ردود فعل سريعة" : "Quick Responses"}
                  </h4>
                  <p className="text-sm text-green-700 dark:text-green-300">
                    {isRTL ? "فكر بسرعة وانقر" : "Think fast and type"}
                  </p>
                </div>
                
                <div className="bg-linear-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4 text-center">
                  <Languages className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
                  <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-1">
                    {isRTL ? "ثنائي اللغة" : "Bilingual"}
                  </h4>
                  <p className="text-sm text-purple-700 dark:text-purple-300">
                    {isRTL ? "عربي أو إنجليزي" : "Arabic or English"}
                  </p>
                </div>
                
                <div className="bg-linear-to-br from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-4 text-center">
                  <Brain className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
                  <h4 className="font-semibold text-orange-900 dark:text-orange-100 mb-1">
                    {isRTL ? "تحليل معرفي" : "Cognitive Analysis"}
                  </h4>
                  <p className="text-sm text-orange-700 dark:text-orange-300">
                    {isRTL ? "افهم طريقة تفكيرك" : "Understand your thinking"}
                  </p>
                </div>
              </div>

              {/* Start Button */}
              <div className="text-center">
                <Button 
                  className="text-xl md:text-2xl px-16 py-8 bg-linear-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold rounded-2xl shadow-2xl shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 transform hover:scale-105 cursor-pointer"
                  size="lg"
                  onClick={()=> nav("/game")}
                >
                  <Zap className="mr-3 h-6 w-6" />
                  {t('home.startButton')}
                  <Zap className="ml-3 h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-8">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {isRTL 
                ? "تم تصميم هذه الأداة لدراسة الروابط المعرفية بين اللغات" 
                : "This tool is designed to study cognitive links between languages"
              }
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home