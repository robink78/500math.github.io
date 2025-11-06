import React from 'react';
import { AppProvider } from './contexts/AppContext';
import { useApp } from './contexts/AppContext';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import CalculatorGrid from './components/CalculatorGrid';
import AITutorChat from './components/AITutorChat';
import { Calculator as CalculatorIcon, BookOpen, MessageCircle, Zap } from 'lucide-react';

function MainContent() {
  const { setSelectedCategory } = useApp();

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    document.getElementById('calculators')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header */}
      <Header />
      
      {/* Main Layout */}
      <div className="flex relative">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <main className="flex-1 min-h-screen">
          {/* Hero Section */}
          <div className="bg-gradient-to-br from-green-500 via-orange-400 to-blue-500 text-white relative overflow-hidden">
            {/* Math Background Elements - Enhanced Pattern */}
            <div className="absolute inset-0 opacity-10">
              {/* Math symbols scattered pattern */}
              <div className="absolute top-10 left-10 text-6xl text-white/15">∫</div>
              <div className="absolute top-20 right-20 text-4xl text-white/10">π</div>
              <div className="absolute top-40 left-1/4 text-5xl text-white/15">√</div>
              <div className="absolute bottom-20 right-1/4 text-7xl text-white/10">∑</div>
              <div className="absolute bottom-40 left-20 text-4xl text-white/15">α</div>
              <div className="absolute top-60 right-10 text-3xl text-white/10">β</div>
              <div className="absolute bottom-60 left-1/3 text-5xl text-white/15">γ</div>
              <div className="absolute top-80 left-2/3 text-4xl text-white/10">δ</div>
              <div className="absolute bottom-10 right-1/3 text-6xl text-white/15">∞</div>
              <div className="absolute top-32 left-2/3 text-3xl text-white/10">θ</div>
              <div className="absolute bottom-32 left-10 text-5xl text-white/15">Σ</div>
              <div className="absolute top-16 right-1/3 text-4xl text-white/10">∆</div>
              {/* Additional mathematical symbols */}
              <div className="absolute top-96 left-16 text-4xl text-white/10">∂</div>
              <div className="absolute top-72 right-32 text-3xl text-white/15">λ</div>
              <div className="absolute bottom-80 left-2/3 text-5xl text-white/10">φ</div>
              <div className="absolute top-48 left-12 text-4xl text-white/15">f(x)</div>
              <div className="absolute bottom-48 right-16 text-3xl text-white/10">x²</div>
              <div className="absolute top-24 left-1/2 text-4xl text-white/10">±</div>
              <div className="absolute bottom-24 left-1/2 text-5xl text-white/15">≤</div>
              <div className="absolute top-88 right-1/4 text-3xl text-white/10">≥</div>
            </div>
            <div className="relative z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center">
                  <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                    AI Öğretmen & 100+ Hesap Makinesi
                    <span className="block text-3xl md:text-5xl font-bold text-white/90 mt-4">
                      Öğrenciler İçin
                    </span>
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed font-medium" style={{ lineHeight: '1.5' }}>
                    13 kategori boyunca <strong>100+ hesap makinesi</strong> ve AI sohbet ile problemlerinizi anında çözün
                  </p>
                  
                  {/* Key Features */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 text-center transition-all duration-300 transform hover:-translate-y-3 hover:scale-105" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
                      <div className="bg-gradient-to-r from-green-500 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CalculatorIcon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-4xl font-black text-green-600 mb-3">100+</div>
                      <div className="text-gray-700 font-semibold text-lg">Profesyonel Hesap Makinesi</div>
                    </div>
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 text-center transition-all duration-300 transform hover:-translate-y-3 hover:scale-105" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
                      <div className="bg-gradient-to-r from-orange-500 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-4xl font-black text-orange-600 mb-3">13</div>
                      <div className="text-gray-700 font-semibold text-lg">Akademik Kategori</div>
                    </div>
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl p-8 text-center transition-all duration-300 transform hover:-translate-y-3 hover:scale-105" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)' }}>
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageCircle className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-4xl font-black text-blue-600 mb-3">AI</div>
                      <div className="text-gray-700 font-semibold text-lg">Destekli Sohbet</div>
                    </div>
                  </div>
                  
                  {/* Trust Building Stats */}
                  <div className="text-center mb-12">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg px-8 py-4 inline-block border border-white/30">
                      <span className="text-white text-lg font-bold">
                        1.000+ öğrenci tarafından kullanılıyor
                      </span>
                    </div>
                  </div>
                  
                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                    <button 
                      onClick={() => document.getElementById('calculators')?.scrollIntoView({ behavior: 'smooth' })}
                      className="bg-white text-green-600 hover:bg-green-50 px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-3 hover:scale-105"
                    >
                      Tüm Hesap Makinelerini Keşfet
                    </button>
                    <button 
                      onClick={() => {
                        const event = new CustomEvent('openAITutor');
                        window.dispatchEvent(event);
                      }}
                      className="bg-white/10 backdrop-blur-sm border-3 border-white text-white hover:bg-white hover:text-blue-600 px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-3 hover:scale-105"
                    >
                      AI Öğretmeni Dene
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Features Section */}
          <div className="bg-white dark:bg-gray-800 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                  Akademik Başarı İçin İhtiyacınız Olan Her Şey
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto font-medium">
                  Temel aritmetikten ileri kalkülüse kadar Pİ'nin kapsamlı araç paketi,
                  her seviyedeki öğrencileri, eğitimcileri ve profesyonelleri destekler.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Feature 1 */}
                <div className="text-center">
                  <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CalculatorIcon className="w-8 h-8 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Gelişmiş Hesaplamalar</h3>
                  <p className="text-gray-600 dark:text-gray-300">Karmaşık matematiksel işlemler için adım adım açıklamalarla anında sonuçlar.</p>
                </div>
                
                {/* Feature 2 */}
                <div className="text-center">
                  <div className="bg-orange-100 dark:bg-orange-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">AI Destekli Öğrenme</h3>
                  <p className="text-gray-600 dark:text-gray-300">Akıllı öğretim sistemimizden kişiselleştirilmiş açıklamalar ve rehberlik alın.</p>
                </div>
                
                {/* Feature 3 */}
                <div className="text-center">
                  <div className="bg-blue-100 dark:bg-blue-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Kişiselleştirilmiş Deneyim</h3>
                  <p className="text-gray-600 dark:text-gray-300">Favorileri kaydedin, geçmişi takip edin ve öğrenme deneyiminizi özelleştirin.</p>
                </div>
                
                {/* Feature 4 */}
                <div className="text-center">
                  <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Yıldırım Hızı</h3>
                  <p className="text-gray-600 dark:text-gray-300">Optimize edilmiş algoritmalar hassasiyet ve güvenilirlikle anında sonuçlar sunar.</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Categories Preview */}
          <div className="bg-gray-50 dark:bg-gray-800 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
                  13 Kapsamlı Kategori
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto font-medium">
                  Temel matematikten ileri mühendisliğe kadar, Pİ tüm hesaplama ihtiyaçlarınızı 100+ profesyonel araçla karşılar.
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {[
                  { name: 'Matematik', count: 37, color: 'bg-blue-600' },
                  { name: 'Fizik', count: 53, color: 'bg-purple-600' },
                  { name: 'Kimya', count: 71, color: 'bg-green-600' },
                  { name: 'Cebir', count: 15, color: 'bg-red-600' },
                  { name: 'Geometri', count: 74, color: 'bg-yellow-600' },
                  { name: 'Trigonometri', count: 57, color: 'bg-pink-600' },
                  { name: 'Kalkülüs', count: 68, color: 'bg-indigo-600' },
                  { name: 'İstatistik', count: 52, color: 'bg-teal-600' },
                  { name: 'Finans', count: 80, color: 'bg-emerald-600' },
                  { name: 'Dönüşüm', count: 8, color: 'bg-orange-600' },
                  { name: 'Mühendislik', count: 5, color: 'bg-gray-600' },
                  { name: 'Bilgisayar Bilimi', count: 4, color: 'bg-cyan-600' },
                  { name: 'Sağlık/Fitness', count: 4, color: 'bg-rose-600' }
                ].map((category) => (
                  <div 
                    key={category.name} 
                    className="bg-white dark:bg-gray-700 rounded-xl p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer group transform hover:-translate-y-2"
                    onClick={() => handleCategoryClick(category.name)}
                  >
                    <div className={`${category.color} w-12 h-12 rounded-lg mx-auto mb-3 flex items-center justify-center`}>
                      <CalculatorIcon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-base group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors mb-1">
                      {category.name}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                      {category.count} araç
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
            
            {/* Calculator Grid Section */}
            <div id="calculators" className="bg-white dark:bg-gray-900">
              <CalculatorGrid />
            </div>
            
            {/* Footer */}
            <footer className="bg-gray-900 dark:bg-black text-white py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-3 mb-4">
                    <div className="bg-gradient-to-r from-green-500 to-orange-500 p-2 rounded-lg">
                      <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold">Pİ</h3>
                  </div>
                  
                  {/* Mobile: Single column layout below 768px */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                    <div>
                      <h4 className="font-bold mb-4 text-white">Platform Özellikleri</h4>
                      <ul className="space-y-3">
                        <li>
                          <a href="#calculators" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="100+ Profesyonel Hesap Makinesini Görüntüle">
                            <CalculatorIcon className="w-4 h-4 mr-3 text-white" />
                            100+ Profesyonel Hesap Makinesi
                          </a>
                        </li>
                        <li>
                          <a href="#ai-tutor" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="AI Destekli Matematik Öğretmeni Hakkında Bilgi Edinin">
                            <MessageCircle className="w-4 h-4 mr-3 text-white" />
                            AI Destekli Matematik Öğretmeni
                          </a>
                        </li>
                        <li>
                          <a href="#solutions" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Adım Adım Çözümleri Görüntüle">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            Adım Adım Çözümler
                          </a>
                        </li>
                        <li>
                          <a href="#dark-mode" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Karanlık Mod Desteği Hakkında Bilgi Edinin">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                            Karanlık Mod Desteği
                          </a>
                        </li>
                        <li>
                          <a href="#favorites" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Favoriler ve Arama Hakkında Bilgi Edinin">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            Favoriler ve Arama
                          </a>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-bold mb-4 text-white">Akademik Kategoriler</h4>
                      <ul className="space-y-3">
                        <li>
                          <a href="#mathematics" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Matematik ve Fizik hesap makinelerini görüntüle">
                            <BookOpen className="w-4 h-4 mr-3 text-white" />
                            Matematik ve Fizik
                          </a>
                        </li>
                        <li>
                          <a href="#chemistry" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Kimya ve Biyoloji hesap makinelerini görüntüle">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                            Kimya ve Biyoloji
                          </a>
                        </li>
                        <li>
                          <a href="#engineering" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Mühendislik ve Bilgisayar Bilimi hesap makinelerini görüntüle">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Mühendislik ve BB
                          </a>
                        </li>
                        <li>
                          <a href="#finance" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Finans ve İstatistik hesap makinelerini görüntüle">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                            </svg>
                            Finans ve İstatistik
                          </a>
                        </li>
                        <li>
                          <a href="#health" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Sağlık ve Fitness hesap makinelerini görüntüle">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            Sağlık ve Fitness
                          </a>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-bold mb-4 text-white">Öğrenciler ve Eğitimciler İçin</h4>
                      <ul className="space-y-3">
                        <li>
                          <a href="#homework" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Ödev yardımı alın">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Ödev Yardımı
                          </a>
                        </li>
                        <li>
                          <a href="#concepts" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Araçlarımızla kavramları öğrenin">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                            Kavram Öğrenimi
                          </a>
                        </li>
                        <li>
                          <a href="#exams" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Sınavlara hazırlanın">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Sınav Hazırlığı
                          </a>
                        </li>
                        <li>
                          <a href="#research" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Araştırma desteği alın">
                            <svg className="w-4 h-4 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            Araştırma Desteği
                          </a>
                        </li>
                        <li>
                          <a href="#development" className="flex items-center text-gray-400 hover:text-green-300 transition-colors duration-300 ease-in-out" aria-label="Profesyonel gelişim kaynakları">
                            <Zap className="w-4 h-4 mr-3 text-white" />
                            Profesyonel Gelişim
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                      <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
                        <p className="text-gray-400 text-sm text-center md:text-left">
                          © 2025 Pİ Eğitim Platformu. Akademik mükemmellik için tasarlandı.
                        </p>
                        <span className="text-gray-500 text-xs">
                          Robink78 tasarlayan
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
                          <span className="text-gray-400">Powered by </span>
                          <span className="bg-gradient-to-r from-green-400 via-orange-400 to-blue-400 bg-clip-text text-transparent font-semibold">
                            MiniMax Agent
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </footer>
          </main>
        </div>
        
        {/* AI Tutor Chat */}
        <AITutorChat />
      </div>
    );
}

function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
