import React, { useState } from 'react';
import { BoardSharingBot } from './components/BoardSharingBot';
import { AiloveUBot } from './components/AiloveUBot';
import { MessageSquare, Heart, Settings, Shield, Bell, HelpCircle, User, Globe, Home } from 'lucide-react';

type ChannelId = 'board_sharing' | 'ailove_u';

export default function App() {
  const [activeChannel, setActiveChannel] = useState<ChannelId>('board_sharing');

  // Sidebar mock chats for total realism
  const mockChats = [
    { id: 'saved_msgs', name: 'Избранное', avatar: '🔖', lastMsg: 'Заметки по оцифровке...' },
    { id: 'tg_news', name: 'Новости Ждановичи', avatar: '🏙️', lastMsg: 'ПВЗ №12 работает до 21:00' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-pink-500 selection:text-white">
      
      {/* Top Application Bar - Floating Bento Header Style */}
      <header className="bg-slate-950/80 backdrop-blur-md border-b border-zinc-900 px-4 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <span className="text-2.5xl animate-bounce">🏙️</span>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white uppercase sm:text-lg font-display">
                Поселковый Хаб • Ждановичи
              </h1>
              <p className="text-[9px] text-zinc-500 font-mono tracking-widest">ДИГИТАЛИЗАЦИЯ И ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ МИНСК</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-zinc-900/90 px-3 py-1.5 rounded-lg border border-zinc-800/80 font-mono text-[11px] text-zinc-350">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>LIVE DEMO</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Core Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col gap-6">
        
        {/* UPPER DESCRIPTION BOARD & BANNER - Bento Block */}
        <section className="bg-gradient-to-br from-zinc-900 via-slate-950 to-zinc-900 border border-zinc-800 rounded-2xl md:rounded-3xl p-5 md:p-6 text-left relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/5 blur-[100px] rounded-full pointer-events-none"></div>
          <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <span className="inline-block px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] text-zinc-450 uppercase font-mono tracking-wider">
                💡 О Продукте «AiloveU» и «Board Sharing»
              </span>
              <h2 className="text-lg md:text-xl font-extrabold text-white flex items-center gap-2 font-display">
                🏠 Добро пожаловать в единую экосистему Ждановичей!
              </h2>
              <p className="text-xs text-zinc-350 leading-relaxed max-w-2xl font-light">
                Режим «Board Sharing» показывает решение по считыванию бумажных объявлений в р -не Ждановичи.
              </p>
            </div>
            
            {/* Target Select Tabs for Quick Mobile Access */}
            <div className="flex gap-2.5 p-1.5 bg-zinc-950 border border-zinc-800 rounded-xl md:self-center">
              <button
                onClick={() => setActiveChannel('board_sharing')}
                className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  activeChannel === 'board_sharing'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'bg-transparent text-zinc-400 hover:text-white'
                }`}
              >
                🏠 Board Sharing
              </button>
              <button
                onClick={() => setActiveChannel('ailove_u')}
                className={`px-4 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  activeChannel === 'ailove_u'
                    ? 'bg-rose-600 text-white shadow-lg'
                    : 'bg-transparent text-zinc-400 hover:text-white'
                }`}
              >
                💖 AiloveU Matcher
              </button>
            </div>
          </div>
        </section>

        {/* WORKSPACE SIDEBAR & APP GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          
          {/* LEFT TELEGRAM CHAT DIRECTORY SIDEBAR */}
          <div className="xl:col-span-3 bg-zinc-900/60 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-850">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Чаты и Боты</span>
              <span className="text-[9px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider font-mono">активно</span>
            </div>

            {/* Live Chat Buttons */}
            <div className="space-y-2">
              
              {/* Bot Channel 1 */}
              <button
                onClick={() => setActiveChannel('board_sharing')}
                className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-all cursor-pointer border ${
                  activeChannel === 'board_sharing'
                    ? 'bg-emerald-950/30 border-emerald-800/40 text-white shadow-xs'
                    : 'bg-transparent border-transparent hover:bg-zinc-800/50 text-zinc-400'
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-emerald-600/80 flex items-center justify-center text-base shadow-sm shrink-0">
                  🤖
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-center">
                    <strong className="text-xs font-bold truncate">Board Sharing [Бот]</strong>
                    <span className="text-[8px] text-emerald-400 font-mono">online</span>
                  </div>
                  <p className="text-[10px] text-zinc-550 truncate mt-0.5">Оцифровано 9 объявлений...</p>
                </div>
              </button>

              {/* Bot Channel 2 */}
              <button
                onClick={() => setActiveChannel('ailove_u')}
                className={`w-full text-left p-2.5 rounded-xl flex items-center gap-3 transition-all cursor-pointer border ${
                  activeChannel === 'ailove_u'
                    ? 'bg-rose-950/30 border-rose-800/40 text-white shadow-xs'
                    : 'bg-transparent border-transparent hover:bg-zinc-800/50 text-zinc-400'
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-rose-600/80 flex items-center justify-center text-base shadow-sm shrink-0">
                  💝
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-center">
                    <strong className="text-xs font-bold truncate">AiloveU Expert [Бот]</strong>
                    <span className="text-[8px] text-rose-400 font-mono">online</span>
                  </div>
                  <p className="text-[10px] text-zinc-550 truncate mt-0.5">Сходство по лицам, звёздам...</p>
                </div>
              </button>

              <div className="h-[1px] bg-zinc-800/80 my-2"></div>

              {/* Mock System Chats for realism */}
              {mockChats.map(chat => (
                <div
                  key={chat.id}
                  className="p-2.5 opacity-50 rounded-xl flex items-center gap-3 bg-transparent text-zinc-400 border border-transparent"
                >
                  <div className="w-9 h-9 rounded-full bg-zinc-850 flex items-center justify-center text-base shrink-0">
                    {chat.avatar}
                  </div>
                  <div className="flex-grow min-w-0 text-left">
                    <strong className="text-xs font-medium block truncate">{chat.name}</strong>
                    <p className="text-[10px] text-zinc-500 truncate mt-0.5">{chat.lastMsg}</p>
                  </div>
                </div>
              ))}

            </div>

            {/* Features Info bottom box */}
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-850 text-left text-[11px] text-zinc-450 leading-relaxed space-y-1.5">
              <span className="font-bold text-zinc-350 block text-[9px] uppercase tracking-wider font-mono">🎯 Пояснение:</span>
              <p className="font-light">Вы работаете в интерактивном симуляторе. Все вычисленные проценты, оцифрованные тексты и AI-поиски соответствуют исходным требованиям.</p>
            </div>
          </div>

          {/* ACTIVE BOT DISPATCH PANEL */}
          <div className="xl:col-span-9">
            {activeChannel === 'board_sharing' ? (
              <BoardSharingBot />
            ) : (
              <AiloveUBot />
            )}
          </div>

        </div>

      </main>

      {/* App global footer */}
      <footer className="bg-slate-950 border-t border-zinc-900 py-6 px-4 text-center text-xs text-zinc-650 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-light">
            Разработка демонстрационного приложения «Board Sharing & AiloveU» по стандартам ПО «Ждановичи-Сервис».
          </p>
          <div className="flex gap-4 text-zinc-500">
            <span className="hover:text-zinc-300 transition-colors cursor-pointer">Политика RWB</span>
            <span className="hover:text-zinc-300 transition-colors cursor-pointer">API Спецификация</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
