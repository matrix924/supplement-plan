import React from 'react';
import Header from './components/Header';
import SupplementsTable from './components/SupplementsTable';
import Footer from './components/Footer';
import { useTranslation } from './hooks/useTranslation';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const { language, toggleLanguage, translations } = useTranslation();
  const [contentVisible, setContentVisible] = React.useState(true);

  React.useEffect(() => {
    document.documentElement.lang = language;
    // We no longer set the dir on the html element to keep the scrollbar on the right.
    // document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleLanguageToggle = () => {
    setContentVisible(false); // Start fade-out
    setTimeout(() => {
      toggleLanguage(); // Swap content while invisible
      setContentVisible(true); // Start fade-in
    }, 300); // This duration should match the fade-out transition
  };

  return (
    <div 
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#1a1a1a] text-white font-sans overflow-x-hidden relative"
    >
      <div 
        className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/hexabump.png')] opacity-5"
        style={{ backgroundSize: 'auto' }}
      ></div>
      <div className="relative z-10">
        <div 
            className={`transition-opacity duration-300 ease-in-out ${contentVisible ? 'opacity-100' : 'opacity-0'}`}
        >
            <Header content={translations.header} />
            
            <main className="container mx-auto px-4 py-8 sm:py-16">
              <div className="flex justify-center mb-8">
                <button
                  onClick={handleLanguageToggle}
                  aria-live="polite"
                  className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold py-2 px-6 rounded-lg transition-colors duration-300 shadow-lg relative overflow-hidden w-52 h-10"
                >
                  <span
                    aria-hidden={language !== 'en'}
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${
                        language === 'en' ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
                    }`}
                  >
                    ترجمة الى العربية
                  </span>
                  <span
                    aria-hidden={language !== 'ar'}
                    className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${
                        language === 'ar' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                    }`}
                  >
                    Translate to English
                  </span>
                </button>
              </div>
              <SupplementsTable content={translations.table} />
            </main>

            <Footer content={translations.footer} />
        </div>
      </div>
    </div>
  );
};

export default App;