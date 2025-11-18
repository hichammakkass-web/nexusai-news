
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter } from 'react-router-dom';
import { Header } from './components/Header';
import { NewsCard } from './components/NewsCard';
import { AnalysisModal } from './components/AnalysisModal';
import { BreakingTicker } from './components/BreakingTicker';
import { GuidePage } from './pages/GuidePage';
import { MarketSidebar } from './components/MarketSidebar';
import { ReaderModal } from './components/ReaderModal';
import { fetchNewsByCategory, analyzeArticle, generateBriefing, fetchMarketData } from './services/geminiService';
import { Category, Article, AIAnalysisResult, Language, MarketData } from './types';
import { translations } from './translations';
import { RotateCw, Mail, Bell, Play, Loader2, StopCircle } from 'lucide-react';

const AUTO_UPDATE_INTERVAL = 2 * 60 * 60 * 1000; // 2 Hours

const App: React.FC = () => {
  // Persistence Logic
  const [currentCategory, setCurrentCategory] = useState<Category>(() => {
    const saved = localStorage.getItem('nexus_category');
    return (saved as Category) || Category.GENERAL;
  });
  
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem('nexus_lang');
    return (saved as Language) || Language.FR;
  });

  const [articles, setArticles] = useState<Article[]>([]);
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  
  // Modal States
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Subscription & Notifications
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  // Advanced Audio Briefing State
  const [isGeneratingBriefing, setIsGeneratingBriefing] = useState(false);
  const [isPlayingBriefing, setIsPlayingBriefing] = useState(false);

  const t = translations[currentLang];

  // Direction and Font handling for Arabic
  useEffect(() => {
    localStorage.setItem('nexus_lang', currentLang);
    
    // Handle RTL and Font
    if (currentLang === Language.AR) {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = currentLang.toLowerCase().substring(0, 2);
    }
  }, [currentLang]);

  useEffect(() => {
    localStorage.setItem('nexus_category', currentCategory);
  }, [currentCategory]);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'r' && !e.ctrlKey && !e.metaKey) loadNews();
      if (e.key === 'Escape') {
        setSelectedArticle(null);
        setReadingArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const loadNews = useCallback(async () => {
    setIsLoading(true);
    try {
      const [fetchedArticles, fetchedMarket] = await Promise.all([
        fetchNewsByCategory(currentCategory, currentLang),
        fetchMarketData()
      ]);
      setArticles(fetchedArticles);
      setMarketData(fetchedMarket);
      setLastUpdated(new Date());
    } catch (e) {
      console.error("Failed to load data", e);
    } finally {
      setIsLoading(false);
    }
  }, [currentCategory, currentLang]);

  useEffect(() => {
    loadNews();
    const interval = setInterval(loadNews, AUTO_UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, [loadNews]);

  const handleAnalyze = async (article: Article) => {
    setSelectedArticle(article);
    setAnalysisResult(null);
    setIsAnalyzing(true);
    try {
      const result = await analyzeArticle(article, currentLang);
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSmartBriefing = async () => {
    if (isPlayingBriefing) {
      window.speechSynthesis.cancel();
      setIsPlayingBriefing(false);
      return;
    }

    setIsGeneratingBriefing(true);
    try {
      const script = await generateBriefing(articles, currentLang);
      const utterance = new SpeechSynthesisUtterance(script);
      
      // Attempt to set an appropriate voice
      const voices = window.speechSynthesis.getVoices();
      // Try to find a voice for the current language
      const langCode = currentLang === Language.AR ? 'ar' : currentLang.toLowerCase().substring(0, 2);
      const voice = voices.find(v => v.lang.includes(langCode));
      if (voice) utterance.voice = voice;

      utterance.onend = () => setIsPlayingBriefing(false);
      window.speechSynthesis.speak(utterance);
      setIsPlayingBriefing(true);
    } catch (e) {
      console.error("Briefing failed", e);
    } finally {
      setIsGeneratingBriefing(false);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubscribed(true), 1000);
  };

  const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
      alert("Browser does not support notifications");
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      setNotificationsEnabled(true);
      new Notification("NexusAI News", {
        body: t.subscribe.success,
        icon: "/favicon.ico"
      });
    }
  };

  // Filter articles based on search
  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <HashRouter>
      <div className={`min-h-screen bg-nexus-900 text-slate-200 selection:bg-nexus-accent selection:text-nexus-900 ${currentLang === Language.AR ? 'font-arabic' : 'font-sans'}`}>
        
        {isGuideOpen ? (
          <GuidePage onClose={() => setIsGuideOpen(false)} />
        ) : (
          <>
            <Header 
              currentLang={currentLang} 
              setLang={setCurrentLang} 
              onOpenGuide={() => setIsGuideOpen(true)}
              onSearch={setSearchQuery}
              t={t}
            />

            {/* Breaking News Ticker */}
            <BreakingTicker articles={articles} label={t.news.breaking} />

            {/* Categories Sticky Bar */}
            <div className="bg-nexus-800/50 border-b border-nexus-700 overflow-x-auto custom-scrollbar sticky top-0 z-30 backdrop-blur-md shadow-lg">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6 h-12">
                {Object.values(Category).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCurrentCategory(cat)}
                    className={`whitespace-nowrap text-sm font-medium transition-colors ${
                      currentCategory === cat 
                        ? 'text-nexus-accent border-b-2 border-nexus-accent h-full pt-0.5' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {t.categories[cat]}
                  </button>
                ))}
              </div>
            </div>

            {/* Main Dashboard Layout */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              
              {/* Top Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center mb-8 gap-4">
                <div>
                  <h1 className="text-3xl font-serif font-bold text-white mb-1 rtl:font-arabic">
                    {t.categories[currentCategory]}
                  </h1>
                  <div className="flex items-center gap-4">
                    <p className="text-gray-400 text-sm flex items-center gap-2">
                      {t.news.latestUpdate}: {lastUpdated.toLocaleTimeString()}
                      {isLoading && <RotateCw size={14} className="animate-spin" />}
                    </p>
                    {!notificationsEnabled && (
                      <button 
                        onClick={requestNotificationPermission}
                        className="text-xs text-nexus-accent hover:text-white flex items-center gap-1 border border-nexus-accent/30 px-2 py-0.5 rounded bg-nexus-accent/10"
                      >
                        <Bell size={10} /> Push
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleSmartBriefing}
                    disabled={isGeneratingBriefing || articles.length === 0}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all text-sm font-medium ${
                      isPlayingBriefing 
                        ? 'bg-nexus-accent text-nexus-900 border-nexus-accent animate-pulse'
                        : 'bg-nexus-800 hover:bg-nexus-700 border-nexus-600 text-gray-200'
                    }`}
                  >
                    {isGeneratingBriefing ? (
                       <><Loader2 size={16} className="animate-spin" /> {t.nav.generating}</>
                    ) : isPlayingBriefing ? (
                       <><StopCircle size={16} /> {t.nav.playing}</>
                    ) : (
                       <><Play size={16} /> {t.nav.briefing}</>
                    )}
                  </button>

                  <button 
                    onClick={loadNews}
                    disabled={isLoading}
                    className="flex items-center gap-2 px-4 py-2 bg-nexus-800 hover:bg-nexus-700 rounded-lg border border-nexus-600 transition-colors text-sm"
                    title="Shortcut: 'R'"
                  >
                    <RotateCw size={16} className={isLoading ? "animate-spin" : ""} />
                    {t.nav.refresh}
                  </button>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-8">
                
                {/* Content Column */}
                <div className="flex-grow min-w-0">
                    {isLoading && articles.length === 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[1,2,3,4].map(i => (
                            <div key={i} className="h-96 bg-nexus-800/30 rounded-xl animate-pulse border border-nexus-800"></div>
                        ))}
                        </div>
                    ) : filteredArticles.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredArticles.map((article) => (
                            <NewsCard 
                                key={article.id} 
                                article={article} 
                                onAnalyze={handleAnalyze}
                                onRead={setReadingArticle}
                                t={t}
                            />
                        ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-nexus-800/30 rounded-xl border border-nexus-800 border-dashed">
                            <p className="text-gray-500">No articles found for "{searchQuery}"</p>
                        </div>
                    )}
                </div>

                {/* Sidebar Column - Shows on right in LTR, Left in RTL automatically via flex-row */}
                <MarketSidebar data={marketData} t={t} />

              </div>

              {/* Subscription Section */}
              <section className="mt-20 mb-12 bg-gradient-to-r from-nexus-800 to-nexus-900 border border-nexus-700 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-nexus-accent to-transparent opacity-50"></div>
                 
                 <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-2xl font-serif font-bold text-white mb-4 rtl:font-arabic">{t.subscribe.title}</h2>
                    <p className="text-gray-400 mb-8">
                      {t.subscribe.subtitle}
                    </p>

                    {subscribed ? (
                      <div className="bg-emerald-500/10 text-emerald-400 py-3 px-6 rounded-lg border border-emerald-500/30 inline-flex items-center gap-2 animate-pulse-slow">
                        <span className="text-xl">✓</span> {t.subscribe.success}
                      </div>
                    ) : (
                      <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                        <input 
                          type="email" 
                          required
                          placeholder={t.subscribe.placeholder}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="flex-grow bg-nexus-900/50 border border-nexus-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-nexus-accent transition-colors"
                        />
                        <button 
                          type="submit"
                          className="bg-nexus-accent hover:bg-emerald-400 text-nexus-900 font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2 rtl:flex-row-reverse"
                        >
                          <Mail size={18} />
                          {t.subscribe.button}
                        </button>
                      </form>
                    )}
                 </div>
              </section>
            </main>

            {/* Footer */}
            <footer className="bg-nexus-900 border-t border-nexus-800 py-12">
               <div className="max-w-7xl mx-auto px-4 text-center">
                 <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="w-6 h-6 bg-nexus-accent rounded-md flex items-center justify-center">
                      <span className="text-nexus-900 font-bold text-xs">N</span>
                    </div>
                    <span className="text-xl font-serif font-bold text-gray-300">NexusAI</span>
                 </div>
                 <p className="text-gray-600 text-sm">
                   &copy; {new Date().getFullYear()} NexusAI News. {t.footer}
                 </p>
               </div>
            </footer>

            {/* Modals */}
            <AnalysisModal 
              isOpen={!!selectedArticle} 
              onClose={() => setSelectedArticle(null)} 
              article={selectedArticle} 
              analysis={analysisResult}
              isLoading={isAnalyzing}
              t={t}
            />
            
            <ReaderModal 
              article={readingArticle}
              onClose={() => setReadingArticle(null)}
              t={t}
            />
          </>
        )}
      </div>
    </HashRouter>
  );
};

export default App;