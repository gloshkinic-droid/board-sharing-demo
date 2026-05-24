import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Calendar, Link as LinkIcon, Sparkles, Upload, Users, ShieldAlert,
  Dna, Disc, FileText, Check, AlertCircle, RefreshCcw, Copy, HeartHandshake
} from 'lucide-react';
import { CompatibilityResult } from '../types';

export const AiloveUBot: React.FC = () => {
  // Inputs for compatibility
  const [partner1Name, setPartner1Name] = useState('Роман');
  const [partner1Birth, setPartner1Birth] = useState('1998-05-12');
  const [partner1Photos, setPartner1Photos] = useState<string[]>([
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  ]);
  
  const [partner2Name, setPartner2Name] = useState('Алина');
  const [partner2Birth, setPartner2Birth] = useState('2000-09-24');
  const [partner2Photos, setPartner2Photos] = useState<string[]>([
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  ]);

  const [musicLinks, setMusicLinks] = useState('https://music.yandex.ru/track/11234567, https://youtube.com/watch?v=dQw4w9WgXcQ');
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [analysisStatusText, setAnalysisStatusText] = useState('');
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [showValidationError, setShowValidationError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // File uploading simulator
  const handlePhotoUpload = (partner: 1 | 2, e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const filesArray = Array.from(e.target.files);
    
    // limit to 5 photos
    const currentPhotos = partner === 1 ? partner1Photos : partner2Photos;
    const spaceLeft = 5 - currentPhotos.length;
    if (spaceLeft <= 0) {
      alert("Макс. 5 фотографий для точного анализа!");
      return;
    }

    const newPhotos = filesArray.slice(0, spaceLeft).map(file => URL.createObjectURL(file as File));
    if (partner === 1) {
      setPartner1Photos([...partner1Photos, ...newPhotos]);
    } else {
      setPartner2Photos([...partner2Photos, ...newPhotos]);
    }
  };

  const removePhoto = (partner: 1 | 2, index: number) => {
    if (partner === 1) {
      setPartner1Photos(partner1Photos.filter((_, idx) => idx !== index));
    } else {
      setPartner2Photos(partner2Photos.filter((_, idx) => idx !== index));
    }
  };

  const runAnalysis = () => {
    // Validate inputs
    if (!partner1Name.trim() || !partner2Name.trim()) {
      setShowValidationError("Укажите имена обоих партнеров для анализа совместимости AiloveU.");
      return;
    }
    if (!partner1Birth || !partner2Birth) {
      setShowValidationError("Укажите даты рождения обоих партнеров. Нам нужна нумерологическая Матрица!");
      return;
    }
    if (partner1Photos.length === 0 || partner2Photos.length === 0) {
      setShowValidationError("Загрузите фото, укажите даты рождения и ссылки на любимые треки для анализа AiloveU.");
      return;
    }
    if (!musicLinks.trim()) {
      setShowValidationError("Пожалуйста, добавьте хотя бы одну ссылку на Яндекс.Музыку или YouTube, чтобы сопоставить темп ваших сердец.");
      return;
    }

    setShowValidationError(null);
    setIsAnalyzing(true);
    setAnalysisProgress(10);
    setAnalysisStatusText("🧬 [AI Vision] Распознавание ключевых геометрий лиц...");

    // Simulate analysis steps
    setTimeout(() => {
      setAnalysisProgress(40);
      setAnalysisStatusText("🔢 [Numerology] Матричное вычисление кармического вектора...");
    }, 1000);

    setTimeout(() => {
      setAnalysisProgress(75);
      setAnalysisStatusText("🎵 [Acoustics] Спектральный анализ треков и BPM-синхронизация...");
    }, 2000);

    setTimeout(() => {
      setAnalysisProgress(95);
      setAnalysisStatusText("🏆 [AiloveU] Синтезирование итогового отчета...");
    }, 2900);

    setTimeout(() => {
      // Calculate scores deterministically based on names and birthdates for fun realism
      const seed = (partner1Name.length + partner2Name.length + parseInt(partner1Birth.slice(-2)) + parseInt(partner2Birth.slice(-2))) % 30;
      const visualScore = 75 + (seed % 15);
      const numerologyScore = 70 + ((seed + 12) % 25);
      const musicScore = 80 + ((seed + 5) % 18);
      const totalScore = Math.round((visualScore + numerologyScore + musicScore) / 3);

      let visualText = "";
      if (visualScore >= 85) {
        visualText = "Ваши лица — зеркальное отражение друг друга. Пропорции золотого сечения скул и посадка глаз говорят о невероятном врожденном сходстве!";
      } else {
        visualText = "Вы гармонично дополняете черты друг друга. Углы челюсти и линии носа создают идеальный комплементарный контраст в паре.";
      }

      let numerologyText = "";
      if (numerologyScore >= 85) {
        numerologyText = "Ваши даты рождения сплетаются в редкий союз Аркана Звезды. Это кармическая связь, основанная на полной ментальной стабильности и поддержке.";
      } else if (numerologyScore >= 75) {
        numerologyText = "Энергетический баланс указывает на устойчивый союз земли и воздуха. Совпадение циклов активности гарантирует крепкие отношения вдолгую.";
      } else {
        numerologyText = "Анализ Матрицы Судьбы выявляет высокую духовную свободу. Партнерам предстоит пройти интересные совместные трансформации.";
      }

      let musicText = "";
      if (musicScore >= 88) {
        musicText = "Ваши ритмы идеально синхронизированы на глубинной волне 120-128 BPM! Оба цените плотный бас, чувственный вокал и глубокий космический вайб.";
      } else {
        musicText = "Один любит качающий грув, а второй — меланхоличную утонченность. Но ваши музыкальные предпочтения изящно сходятся на общих плейлистах.";
      }

      let verdict = "";
      if (totalScore >= 88) {
        verdict = "Вы — идеальный дуэт! Ваши векторы резонируют на одной космической частоте.";
      } else {
        verdict = "Вам предстоит интересное приключение! Ваши различия сделают этот союз невероятно ярким!";
      }

      const mockResult: CompatibilityResult = {
        names: [partner1Name, partner2Name],
        dates: [partner1Birth, partner2Birth],
        photos: [partner1Photos, partner2Photos],
        visualScore,
        visualText,
        numerologyScore,
        numerologyText,
        musicScore,
        musicText,
        totalScore,
        verdict
      };

      setResult(mockResult);
      setIsAnalyzing(false);
      setAnalysisProgress(100);
    }, 3800);
  };

  const handleCopyMarkdown = () => {
    if (!result) return;
    const reportText = `# 💖 Результат совместимости AiloveU

[Блок 1: Визуальная геометрия]
🧬 Сходство по лицам: ${result.visualScore}%
"${result.visualText}"

[Блок 2: Нумерология]
🔢 Энергетический союз: ${result.numerologyScore}%
"${result.numerologyText}"

[Блок 3: Музыкальная волна]
🎵 Аудио-резонанс: ${result.musicScore}%
"${result.musicText}"

---
🏆 ИТОГОВЫЙ СУММАРНЫЙ ПРОЦЕНТ: ${result.totalScore}%
"Финальный вердикт: ${result.verdict}"`;

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-zinc-900/60 backdrop-blur-sm text-zinc-100 min-h-[600px] rounded-2xl p-4 md:p-6 border border-zinc-800 relative shadow-2xl flex flex-col overflow-hidden">
      {/* Radiant Cosmic Dark Glow Background */}
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-rose-500/5 blur-[125px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/5 blur-[125px] rounded-full pointer-events-none"></div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-850 pb-4 mb-6 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-950/50 border border-rose-500/30 text-xl shrink-0">
            💝
          </div>
          <div>
            <h2 className="text-base md:text-lg font-extrabold tracking-tight bg-gradient-to-r from-rose-400 via-pink-400 to-purple-400 bg-clip-text text-transparent font-display">
              AiloveU Compatibility Engine
            </h2>
            <p className="text-[9px] text-zinc-500 uppercase font-mono tracking-widest mt-0.5">Анализатор совместимости третьего поколения</p>
          </div>
        </div>
        <div className="bg-rose-950/40 border border-rose-900/50 text-rose-300 text-[10px] py-1 px-3 rounded-full font-bold flex items-center gap-1.5 self-start sm:self-center">
          <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
          <span>AI VISION + MATRIX + PLAYLISTS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* INPUT CONTROLS PANEL */}
        <div className="lg:col-span-5 space-y-4 text-left">
          <div className="p-5 bg-zinc-950 border border-zinc-850 rounded-2xl space-y-5 shadow-xs">
            
            {/* PARTNER 1 CARD */}
            <div className="space-y-3 pb-4 border-b border-zinc-850">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-extrabold text-xs">Партнер №1 (Вы)</span>
                <span className="text-[9px] text-pink-400 bg-pink-950/30 border border-pink-900/40 px-2 py-0.5 rounded-full font-mono font-semibold">Vision Лица</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-zinc-550 uppercase font-black tracking-wider mb-1">Имя</label>
                  <input 
                    type="text" 
                    value={partner1Name} 
                    onChange={e => setPartner1Name(e.target.value)} 
                    className="w-full text-xs p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-all font-light" 
                    placeholder="Введите имя..."
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-550 uppercase font-black tracking-wider mb-1">Дата рождения</label>
                  <input 
                    type="date" 
                    value={partner1Birth} 
                    onChange={e => setPartner1Birth(e.target.value)} 
                    className="w-full text-xs p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 focus:outline-hidden focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-all font-light" 
                  />
                </div>
              </div>

              {/* Photos up to 5 */}
              <div>
                <label className="block text-[9px] text-zinc-550 uppercase font-black tracking-wider mb-1.5">Фото лица (до 5 шт)</label>
                <div className="flex flex-wrap gap-2 items-center">
                  {partner1Photos.map((p, idx) => (
                    <div key={idx} className="relative w-10 h-10 rounded-lg border border-zinc-800 group overflow-hidden shadow-xs">
                      <img src={p} alt="p1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <button 
                        onClick={() => removePhoto(1, idx)} 
                        className="absolute inset-0 bg-black/80 text-white text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                      >
                        Удалить
                      </button>
                    </div>
                  ))}
                  {partner1Photos.length < 5 && (
                    <label className="w-10 h-10 rounded-lg bg-zinc-900 border border-dashed border-zinc-805 flex items-center justify-center hover:border-pink-500 cursor-pointer transition-colors group">
                      <Upload className="w-4 h-4 text-zinc-500 group-hover:text-pink-400" />
                      <input 
                        type="file" 
                        accept="image/*" 
                        multiple 
                        onChange={(e) => handlePhotoUpload(1, e)} 
                        className="hidden" 
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* PARTNER 2 CARD */}
            <div className="space-y-3 pb-3 border-b border-zinc-850">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-extrabold text-xs">Партнер №2 (Пара)</span>
                <span className="text-[9px] text-purple-400 bg-purple-950/30 border border-purple-900/40 px-2 py-0.5 rounded-full font-mono font-semibold">Vision Лица</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-zinc-550 uppercase font-black tracking-wider mb-1">Имя</label>
                  <input 
                    type="text" 
                    value={partner2Name} 
                    onChange={e => setPartner2Name(e.target.value)} 
                    className="w-full text-xs p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200 focus:outline-hidden focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-all font-light" 
                    placeholder="Имя партнера..."
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-zinc-550 uppercase font-black tracking-wider mb-1">Дата рождения</label>
                  <input 
                    type="date" 
                    value={partner2Birth} 
                    onChange={e => setPartner2Birth(e.target.value)} 
                    className="w-full text-xs p-2.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 focus:outline-hidden focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-all font-light" 
                  />
                </div>
              </div>

              {/* Photos up to 5 */}
              <div>
                <label className="block text-[9px] text-zinc-550 uppercase font-black tracking-wider mb-1.5">Фото лица (до 5 шт)</label>
                <div className="flex flex-wrap gap-2 items-center">
                  {partner2Photos.map((p, idx) => (
                    <div key={idx} className="relative w-10 h-10 rounded-lg border border-zinc-800 group overflow-hidden shadow-xs">
                      <img src={p} alt="p2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <button 
                        onClick={() => removePhoto(2, idx)} 
                        className="absolute inset-0 bg-black/80 text-white text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                      >
                        Удалить
                      </button>
                    </div>
                  ))}
                  {partner2Photos.length < 5 && (
                    <label className="w-10 h-10 rounded-lg bg-zinc-900 border border-dashed border-zinc-805 flex items-center justify-center hover:border-purple-500 cursor-pointer transition-colors group">
                      <Upload className="w-4 h-4 text-zinc-500 group-hover:text-purple-400" />
                      <input 
                        type="file" 
                        accept="image/*" 
                        multiple 
                        onChange={(e) => handlePhotoUpload(2, e)} 
                        className="hidden" 
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* MUSIC LINKS FIELD */}
            <div className="space-y-1.5">
              <label className="block text-[9px] text-zinc-450 uppercase tracking-widest font-bold">
                🔗 Музыкальные вкусы (Яндекс.Музыка, YouTube)
              </label>
              <textarea
                value={musicLinks}
                onChange={e => setMusicLinks(e.target.value)}
                rows={2}
                className="w-full text-xs p-2.5 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-350 focus:outline-hidden focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 transition-all resize-none font-mono font-light leading-relaxed"
                placeholder="Вставьте ссылки на ваши треки через запятую..."
              />
            </div>

            {/* Democlicks buttons preset templates */}
            <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-2 border-t border-zinc-850 font-sans">
              <span>Быстрый тест:</span>
              <button 
                onClick={() => {
                  setPartner1Name('Андрей');
                  setPartner1Birth('1995-12-05');
                  setPartner2Name('Мария');
                  setPartner2Birth('1997-03-18');
                  setMusicLinks('https://music.yandex.ru/track/304192, https://youtube.com/watch?v=A8fI_D-A8fg');
                }}
                className="text-pink-400 hover:text-pink-300 font-bold hover:underline transition-all cursor-pointer"
              >
                Андрей + Мария
              </button>
            </div>

          </div>

          {/* Core Submit Button */}
          <button
            onClick={runAnalysis}
            disabled={isAnalyzing}
            className={`w-full py-3.5 bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 text-white font-bold rounded-xl text-xs hover:from-rose-500 hover:to-purple-500 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
              isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isAnalyzing ? (
              <>
                <RefreshCcw className="w-4 h-4 animate-spin" />
                <span>ИДЕТ AI-ВЫЧИСЛЕНИЕ...</span>
              </>
            ) : (
              <>
                <HeartHandshake className="w-4 h-4 text-white" />
                <span>РАССЧИТАТЬ СОВМЕСТИМОСТЬ AILOVEU 💖</span>
              </>
            )}
          </button>

          {/* Validation Alert */}
          {showValidationError && (
            <div className="p-3 bg-stone-900 border-l-2 border-amber-500 rounded text-xs text-amber-300 flex gap-2 items-start">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{showValidationError}</span>
            </div>
          )}

        </div>

        {/* RESULTS REPORT PANEL (Modern & Dark UI) */}
        <div className="lg:col-span-7 bg-zinc-950/40 backdrop-blur-sm border border-zinc-800 rounded-2xl p-5 md:p-6 min-h-[420px] flex flex-col shadow-inner select-text">
          
          <AnimatePresence mode="wait">
            
            {/* 1. LOADING SCREEN EXPRESSIVE */}
            {isAnalyzing && (
              <motion.div 
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-grow flex flex-col justify-center items-center py-16 space-y-5"
              >
                <div className="relative w-24 h-24 flex items-center justify-center">
                  {/* Glowing neon spinner */}
                  <div className="absolute inset-0 border-4 border-rose-950 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-pink-500 rounded-full border-t-transparent border-l-transparent animate-spin"></div>
                  <Heart className="w-10 h-10 text-pink-500 animate-pulse" />
                </div>
                
                <div className="space-y-2 text-center">
                  <div className="text-sm font-bold text-zinc-100 uppercase font-mono tracking-widest bg-zinc-900 py-1.5 px-4 rounded-full border border-zinc-800">
                    Анализ совместимости {analysisProgress}%
                  </div>
                  <p className="text-xs text-zinc-400 font-mono animate-pulse">{analysisStatusText}</p>
                </div>
              </motion.div>
            )}

            {/* 2. NO DATA SCREEN */}
            {!isAnalyzing && !result && (
              <motion.div 
                key="no-data"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-grow flex flex-col justify-center items-center py-20 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-rose-400 text-xl shadow-xs">
                  💝
                </div>
                <div>
                  <h3 className="font-bold text-zinc-350 text-sm uppercase tracking-wider font-display">Ожидание запуска вычислений</h3>
                  <p className="text-xs text-zinc-550 max-w-xs mx-auto leading-relaxed mt-1 font-light">
                    Загрузите фото, укажите даты рождения и ссылки на любимые треки для анализа совместимости AiloveU.
                  </p>
                </div>
              </motion.div>
            )}

            {/* 3. FINAL TARGET RESULT REPORT (EXACT FORMAT MATCH) */}
            {!isAnalyzing && result && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-grow flex flex-col text-left space-y-5"
              >
                
                {/* Result Control Bar */}
                <div className="flex justify-between items-center bg-zinc-900/50 p-2.5 rounded-xl border border-zinc-850">
                  <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                    Готовый отчет: {result.names[0]} + {result.names[1]}
                  </span>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={handleCopyMarkdown}
                      className="py-1 px-2.5 rounded bg-zinc-800 hover:bg-zinc-750 hover:text-white text-[10px] uppercase font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? 'Скопировано!' : 'Копировать Отчет'}</span>
                    </button>
                    <button 
                      onClick={() => setResult(null)}
                      className="py-1 px-2.5 bg-zinc-900 hover:bg-zinc-850 text-rose-500 hover:text-rose-400 border border-rose-950/60 rounded text-[10px] uppercase font-bold transition-all cursor-pointer"
                    >
                      Сброс
                    </button>
                  </div>
                </div>

                {/* 2 совмещённых фото первых загруженных в кружочках с указанием % общего сходства */}
                <div className="flex items-center justify-center p-4 bg-zinc-950/80 rounded-2xl border border-zinc-850 gap-6 shadow-md relative overflow-hidden my-0.5">
                  <div className="absolute inset-0 bg-gradient-to-r from-rose-500/5 to-purple-500/5 pointer-events-none" />
                  
                  <div className="relative flex items-center justify-center gap-6 md:gap-8 z-10 w-full">
                    {/* Partner 1 avatar */}
                    <div className="relative text-center shrink-0">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden p-[2px] bg-gradient-to-tr from-rose-500 via-pink-500 to-purple-500 border-2 border-zinc-900 shadow-xl ring-4 ring-rose-500/10">
                        {partner1Photos[0] ? (
                          <img 
                            src={partner1Photos[0]} 
                            alt={partner1Name} 
                            className="w-full h-full object-cover rounded-full" 
                            referrerPolicy="no-referrer" 
                          />
                        ) : (
                          <div className="w-full h-full rounded-full bg-zinc-800 flex items-center justify-center text-lg text-zinc-400 font-bold">
                            {partner1Name[0]}
                          </div>
                        )}
                      </div>
                      <span className="block text-[11px] font-bold text-zinc-300 mt-2 font-display max-w-[80px] lg:max-w-[100px] truncate mx-auto">{partner1Name}</span>
                    </div>

                    {/* Connecting element containing match % */}
                    <div className="relative flex flex-col items-center justify-center shrink-0">
                      {/* Pulsing ring */}
                      <span className="absolute w-12 h-12 bg-rose-500/15 rounded-full animate-ping pointer-events-none" />
                      <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-zinc-900 border border-rose-500/40 flex flex-col items-center justify-center shadow-lg shadow-rose-950/60 z-10">
                        <Heart className="w-8 h-8 text-pink-500 fill-pink-500/10 absolute opacity-20" />
                        <span className="text-xs md:text-sm font-black text-white leading-none z-10">{result.totalScore}%</span>
                        <span className="text-[7px] md:text-[8px] uppercase tracking-widest text-pink-400 font-mono font-bold leading-none mt-0.5 z-10">мэтч</span>
                      </div>
                      <div className="absolute w-24 md:w-32 h-[1px] bg-gradient-to-r from-rose-500/20 via-pink-500/50 to-purple-500/20 -z-0" />
                    </div>

                    {/* Partner 2 avatar */}
                    <div className="relative text-center shrink-0">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden p-[2px] bg-gradient-to-tr from-purple-500 via-pink-500 to-rose-500 border-2 border-zinc-900 shadow-xl ring-4 ring-purple-500/10">
                        {partner2Photos[0] ? (
                          <img 
                            src={partner2Photos[0]} 
                            alt={partner2Name} 
                            className="w-full h-full object-cover rounded-full" 
                            referrerPolicy="no-referrer" 
                          />
                        ) : (
                          <div className="w-full h-full rounded-full bg-zinc-800 flex items-center justify-center text-lg text-zinc-400 font-bold">
                            {partner2Name[0]}
                          </div>
                        )}
                      </div>
                      <span className="block text-[11px] font-bold text-zinc-300 mt-2 font-display max-w-[80px] lg:max-w-[100px] truncate mx-auto">{partner2Name}</span>
                    </div>
                  </div>
                </div>

                {/* VISUALIZED COPYABLE MARKDOWN OUTPUT SECTION */}
                <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-xl max-h-[380px] overflow-y-auto space-y-4 font-mono font-normal text-xs text-zinc-300 leading-relaxed border-l-2 border-l-rose-500">
                  
                  <div className="text-zinc-100 font-bold border-b border-zinc-900 pb-2 flex justify-between items-center font-display">
                    <span># 💖 Результат совместимости AiloveU</span>
                    <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                  </div>

                  {/* BLOCK 1 */}
                  <div className="space-y-1">
                    <p className="text-zinc-100 font-bold flex items-center gap-1 text-[13px]">
                      [Блок 1: Визуальная геометрия]
                    </p>
                    <p className="text-pink-400 font-bold">
                      🧬 Сходство по лицам: <span className="text-xl font-black">{result.visualScore}%</span>
                    </p>
                    <p className="italic text-zinc-400 bg-zinc-900/30 p-2.5 rounded-lg">
                      "{result.visualText}"
                    </p>
                  </div>

                  {/* BLOCK 2 */}
                  <div className="space-y-1">
                    <p className="text-zinc-100 font-bold flex items-center gap-1 text-[13px]">
                      [Блок 2: Нумерология]
                    </p>
                    <p className="text-purple-400 font-bold">
                      🔢 Энергетический союз: <span className="text-xl font-black">{result.numerologyScore}%</span>
                    </p>
                    <p className="italic text-zinc-400 bg-zinc-900/30 p-2.5 rounded-lg">
                      "{result.numerologyText}"
                    </p>
                  </div>

                  {/* BLOCK 3 */}
                  <div className="space-y-1">
                    <p className="text-zinc-100 font-bold flex items-center gap-1 text-[13px]">
                      [Блок 3: Музыкальная волна]
                    </p>
                    <p className="text-sky-400 font-bold">
                      🎵 Аудио-резонанс: <span className="text-xl font-black">{result.musicScore}%</span>
                    </p>
                    <p className="italic text-zinc-400 bg-zinc-900/30 p-2.5 rounded-lg">
                      "{result.musicText}"
                    </p>
                  </div>

                  {/* SUMMARY PART */}
                  <div className="border-t border-dashed border-zinc-900 pt-3 mt-4 space-y-2">
                    <p className="text-pink-500 font-bold uppercase text-[13px] flex items-center gap-1">
                      🏆 ИТОГОВЫЙ СУММАРНЫЙ ПРОЦЕНТ: <span className="text-2xl font-black text-white">{result.totalScore}%</span>
                    </p>
                    <p className="font-sans font-bold text-zinc-100 bg-gradient-to-r from-rose-950/20 to-purple-950/20 p-3 rounded-lg border border-rose-900/40 text-xs text-center border-l-4 border-l-rose-500">
                      "{result.verdict}"
                    </p>
                  </div>

                </div>

                {/* Graphical widgets representing comparison parameters */}
                <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                  <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-850">
                    <Dna className="w-5 h-5 mx-auto text-pink-500 mb-1.5" />
                    <span className="block text-[8px] uppercase text-zinc-500 font-bold font-mono">Лица</span>
                    <strong className="text-sm font-bold text-zinc-100 font-display">{result.visualScore}%</strong>
                  </div>
                  <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-850">
                    <Users className="w-5 h-5 mx-auto text-purple-400 mb-1.5" />
                    <span className="block text-[8px] uppercase text-zinc-500 font-bold font-mono">Судьба</span>
                    <strong className="text-sm font-bold text-zinc-100 font-display">{result.numerologyScore}%</strong>
                  </div>
                  <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-850">
                    <Disc className="w-5 h-5 mx-auto text-sky-400 mb-1.5" />
                    <span className="block text-[8px] uppercase text-zinc-500 font-bold font-mono">Саунд</span>
                    <strong className="text-sm font-bold text-zinc-100 font-display">{result.musicScore}%</strong>
                  </div>
                </div>

              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>

    </div>
  );
};
