import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Check, Search, Share2, Upload, AlertCircle, Phone, Sparkles, 
  Send, List, MessageSquare, Flame, CheckCircle, ArrowRight, UserCheck, RefreshCw
} from 'lucide-react';
import { Message, AdItem } from '../types';
import { SIMULATED_ADS, MOCK_PRESET_BOARDS, MOCK_CAT_FILES } from '../data';
import { ClassifiedAdCard } from './ClassifiedAdCard';

export const BoardSharingBot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-start-1',
      sender: 'bot',
      text: `👋 **Приветствуем в Board Sharing: Ждановичи!** 🇧🇾\n\nЯ инновационный цифровой ассистент, объединяющий локальные бумажные объявления вашего района.`,
      timestamp: '18:46'
    },
    {
      id: 'msg-start-2',
      sender: 'bot',
      text: `🔔 Чтобы опробовать возможности системы прямо сейчас, воспользуйтесь нашими быстрыми кнопками в чате ниже:`,
      timestamp: '18:46',
      choices: [
        { label: '📢 Топ Объявлений (Ждановичи)', action: 'show_top_ads' },
        { label: '🐈 Поиск потеренного (AI Match)', action: 'start_cat_match' }
      ]
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [activeWorkflow, setActiveWorkflow] = useState<'none' | 'ocr' | 'modes' | 'cat_match'>('none');
  const [ocrStep, setOcrStep] = useState<number>(0);
  const [catStep, setCatStep] = useState<number>(0);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [ocrExtractedData, setOcrExtractedData] = useState<AdItem[]>([]);
  const [activeCallSim, setActiveCallSim] = useState<AdItem | null>(null);
  const [customCatImage, setCustomCatImage] = useState<string | null>(null);
  const [customCatName, setCustomCatName] = useState<string>('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, ocrStep, catStep]);

  // Handler for custom actions from buttons
  const triggerAction = (action: string) => {
    // Add user message simulating clicking
    let label = '';
    if (action === 'show_top_ads') label = '📢 ОБЪЯВЛЕНИЯ';
    else if (action === 'start_cat_match') label = '🐈 ПОИСК';
    else if (action === 'choose_mode_1') label = '1. ОБЪЯВЛЕНИЕ (Разместить)';
    else if (action === 'choose_mode_2') label = '2. НАШЕЛ (Подать Сообщение)';
    else if (action === 'choose_mode_3') label = '3. ПОИСК (Умный Поиск)';

    if (label) {
      appendUserMessage(label);
    }

    setTimeout(() => {
      executeActionCore(action);
    }, 600);
  };

  const appendUserMessage = (text: string) => {
    const newMsg: Message = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const appendBotMessage = (text: string, choices?: { label: string; action: string }[], isAdList: boolean = false) => {
    const newMsg: Message = {
      id: `msg-bot-${Date.now()}`,
      sender: 'bot',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      choices,
      isSimulatedAd: isAdList
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const executeActionCore = (action: string) => {
    switch (action) {
      case 'show_top_ads': {
        appendBotMessage(`📢 **ТОП ОБЪЯВЛЕНИЙ: ЖДАНОВИЧИ**\n\nНиже представлены оцифрованные бумажные листы с физической доски у ПВЗ №12. Все они сопряжены с интерактивными контактами авторов.`);
        
        // Simulating immediate delivery of feed items
        setTimeout(() => {
          appendBotMessage(`🔍 *Найдено 9 актуальных объявлений по району Ждановичи (6 точечных ТОП + 3 дополнительных):*`, undefined, true);
          
          appendBotMessage(`💡 Вы можете нажать кнопку **«Связаться»** или **«Позвонить»** на листовках, чтобы проверить интеграцию контактов! Также вы можете лайкать или комментировать их в реальном времени.`, [
            { label: '🐈 Протестировать поиск питомцев', action: 'start_cat_match' }
          ]);
        }, 800);
        break;
      }

      case 'start_cat_match':
      case 'choose_mode_3': {
        setActiveWorkflow('cat_match');
        setCatStep(1);
        appendBotMessage(`🐈 **РЕЖИМ "ПОИСК": AI MATCHING ЖИВОТНЫХ**\n\nПродемонстрируем силу искусственного интеллекта. Допустим, вы нашли потерявшегося кота в Ждановичах и хотите проверить, разыскивает ли его кто-то по бумажным объявлениям в нашей базе.\n\n*Выберите тестовую фотографию кота, которого вы якобы обнаружили на улице:*`, [
          { label: 'Выбрать Сибирского кота (Марсик, 96% Match)', action: 'select_cat_marsik' },
          { label: 'Выбрать Рыжего кота (12% Match)', action: 'select_cat_ginger' },
          { label: 'Выбрать Черно-белого кота (24% Match)', action: 'select_cat_bw' }
        ]);
        break;
      }

      case 'select_cat_marsik': {
        setCustomCatImage("https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=80");
        setCatStep(2);
        appendBotMessage(`🔍 **AI СКАНИРОВАНИЕ...**\n\nМодель глубокого машинного зрения сравнивает контуры лица, форму ушей, разрез глаз и цвет шерсти вашего кота с оцифрованной базой физических объявлений Ждановичей...`);
        
        setTimeout(() => {
          setCatStep(3);
          appendBotMessage(`🎉 **ОБНАРУЖЕНО ПРЯМОЕ СОВПАДЕНИЕ!**\n\n📊 **AI МЭТЧИНГ: 96%**\n\nКот на фотографии идентичен коту из бумажного объявления **Result #6. «ПРОПАЛ КОТ - Ждановичи»**, расклеенного Дарьей около ПВЗ №12 на ул. Линейной!`);
        }, 1800);
        break;
      }

      case 'select_cat_ginger': {
        setCustomCatImage("https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=500&auto=format&fit=crop&q=80");
        setCatStep(21);
        appendBotMessage(`🔍 **AI СКАНИРОВАНИЕ...**`);
        setTimeout(() => {
          appendBotMessage(`⚠️ **Мэтичнг: 12% совпадений**.\n\nВ нашей оцифрованной базе пока нет объявлений о пропаже рыжих котов в Ждановичах. Порекомендуйте нашедшему разместить объявление о находке!`, [
            { label: '📝 Разместить находку', action: 'choose_mode_2' },
            { label: 'Попробовать другого кота', action: 'start_cat_match' }
          ]);
        }, 1200);
        break;
      }

      case 'select_cat_bw': {
        setCustomCatImage("https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=500&auto=format&fit=crop&q=80");
        setCatStep(22);
        appendBotMessage(`🔍 **AI СКАНИРОВАНИЕ...**`);
        setTimeout(() => {
          appendBotMessage(`⚠️ **Мэтчинг: 24% совпадений**.\n\nНедостаточное соответствие с базой Ждановичей. Посадка ушей и окрас разнятся с текущими утерянными питомцами. Попробуйте Сибирского кота!`, [
            { label: '🐈 Выбрать Сибирского кота (Марсик)', action: 'select_cat_marsik' }
          ]);
        }, 1200);
        break;
      }

      case 'choose_mode_1': {
        appendBotMessage(`✍️ **РЕЖИМ "ОБЪЯВЛЕНИЕ": ОФОРМЛЕНИЕ НОВОГО ПОСТА**\n\nВы можете создать цифровое объявление, которое чат-бот мгновенно оцифрует и добавит на интерактивную карту! Выберите шаблон оформления:\n\n1. 📄 **А4 Вертикальное** (Для крупных товаров)\n2. 📄 **А4 Горизонтальное** (Для услуг бизнеса)\n3. 📑 **А6 Малое** (Быстрые объявления)\n4. ✂️ **С отрывными корешками** (Телефоны внизу)\n\n*Укажите заголовок, цену, телефон и описание — система сгенерирует файл для печати и опубликует его онлайн в Ждановичском чат-фиде!*`, [
          { label: '📢 Посмотреть топ объявлений', action: 'show_top_ads' }
        ]);
        break;
      }

      case 'choose_mode_2': {
        appendBotMessage(`🤝 **РЕЖИМ "НАШЕЛ": СОЗДАНИЕ КАРТОЧКИ НАХОДКИ**\n\nЕсли вы нашли чужую вещь (ключи, документы, велосипед) или испуганное животное на улицах Ждановичей:\n- Отправьте координаты ПВЗ или улицы.\n- Напишите краткое описание в чат бота.\n- Бот закрепит «интерактивную метку» над этой точкой, привлекая внимание участников в радиусе 1 км!`, [
          { label: '📢 Перейти к Топ-объявлениям', action: 'show_top_ads' }
        ]);
        break;
      }

      default:
        break;
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setCustomCatImage(url);
    setCustomCatName(file.name);
    
    setActiveWorkflow('cat_match');
    setCatStep(2);
    
    const newMsg: Message = {
      id: `uploaded-cat-${Date.now()}`,
      sender: 'user',
      text: `📎 **Загружен снимок кота:** ${file.name} для умного сопоставления.`,
      mediaUrl: url,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMsg]);

    setTimeout(() => {
      appendBotMessage(`⚙️ **Запущено AI-распознавание загруженного кота...**\n• Считывание геометрии мордочки, ушей и цвета глаз\n• Сравнение с оцифрованными бумажными объявлениями в Ждановичах...`);
      
      setTimeout(() => {
        setCatStep(3);
        appendBotMessage(`🎉 **МЭТЧИНГ УСПЕШНО ЗАВЕРШЕН!**\n\n📊 **AI СУММАРНОЕ СХОДСТВО: 94%**\n\nНаш ИИ обнаружил высочайшую совместимость! Загруженный вами кот по форме мордочки, разрезу глаз и окрасу на 94% совпадает с сибирским/тайским пушистиком из объявления Дарьи **«ПРОПАЛ КОТ - Ждановичи»** на Линейной улице!`);
      }, 1500);
    }, 800);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    appendUserMessage(userText);
    setInputVal('');

    setTimeout(() => {
      // Simple regex parser inside simulator
      const normalized = userText.toLowerCase();
      if (normalized.includes('старт') || normalized === '/start') {
        appendBotMessage(`👋 Бот перезапущен! Пожалуйста, воспользуйтесь кнопками быстрого выбора ниже, чтобы пройти демонстрационный сценарий.`, [
          { label: '📢 Топ Объявлений (Ждановичи)', action: 'show_top_ads' },
          { label: '🐈 Поиск потеренного (AI Match)', action: 'start_cat_match' }
        ]);
      } else if (normalized.includes('топ') || normalized.includes('top') || normalized.includes('объя')) {
        executeActionCore('show_top_ads');
      } else if (normalized.includes('кот') || normalized.includes('поиск') || normalized.includes('найт')) {
        executeActionCore('start_cat_match');
      } else if (normalized === '1') {
        executeActionCore('choose_mode_1');
      } else if (normalized === '2') {
        executeActionCore('choose_mode_2');
      } else if (normalized === '3') {
        executeActionCore('choose_mode_3');
      } else {
        appendBotMessage(`🤖 *Я симулирую виртуальный Telegram-бот для Wildberries и RWB.*\n\nВы ввели: "${userText}".\n\nДля демонстрации работы воспользуйтесь интерактивными кнопками меню.`);
      }
    }, 800);
  };

  const handleSimCall = (ad: AdItem) => {
    setActiveCallSim(ad);
    setTimeout(() => {
      setActiveCallSim(null);
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px] h-full">
      
      {/* LEFT CHAT: TELEGRAM SIMULATOR */}
      <div className="lg:col-span-6 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-2xl flex flex-col shadow-2xl relative overflow-hidden" id="telegram-interface">
        {/* Chat top header bar */}
        <div className="px-4 py-3.5 bg-zinc-950 border-b border-zinc-850 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold relative shrink-0">
              🏠
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-zinc-950 rounded-full"></span>
            </div>
            <div>
              <div className="font-bold text-zinc-100 flex items-center gap-1.5 text-sm md:text-base font-display">
                Board Sharing: Ждановичи 🇧🇾
                <span className="text-[9px] bg-zinc-800 text-emerald-400 px-2 py-0.5 rounded font-bold uppercase tracking-wider font-mono">демо-бот</span>
              </div>
              <p className="text-xs text-zinc-400 font-light">@Zhdanovichi_bulletin_bot • 11.2k подписчиков</p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-[9px] text-zinc-500 font-mono">Minsk UTC+3</span>
            <div className="text-[11px] text-emerald-400 font-semibold">• Активен</div>
          </div>
        </div>

        {/* Message Feed Area */}
        <div className="flex-grow p-4 space-y-4 overflow-y-auto max-h-[460px] min-h-[350px] bg-sky-950/20" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
          
          <div className="text-center my-2">
            <span className="px-2.5 py-1 bg-slate-800/80 rounded-full text-[10px] font-bold text-slate-400 uppercase tracking-widest border border-slate-700/50">
              Сегодня • Ждановичи сельсовет
            </span>
          </div>

          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] rounded-2xl p-3.5 space-y-2 text-sm shadow-md ${
                    msg.sender === 'user' 
                      ? 'bg-sky-600 text-white rounded-tr-xs' 
                      : 'bg-slate-800 text-slate-200 rounded-tl-xs'
                  }`}
                >
                  {/* Sender Metadata */}
                  <div className="flex justify-between items-center gap-6 text-[10px] font-semibold text-slate-400 mb-1">
                    <span>{msg.sender === 'user' ? 'Вы' : '🤖 СТЕНД-БОТ'}</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  {/* Body Content */}
                  <div className="leading-relaxed whitespace-pre-wrap font-sans">
                    {msg.text.split('\n').map((line, lIdx) => {
                      // Simple markdown text styling for demonstration
                      let rendered = line;
                      // bold text
                      const boldMatch = rendered.match(/\*\*(.*?)\*\*/g);
                      if (boldMatch) {
                        boldMatch.forEach(m => {
                          const clean = m.replace(/\*\*/g, '');
                          rendered = rendered.replace(m, `<strong class="text-white font-bold">${clean}</strong>`);
                        });
                      }
                      // italic text
                      const italicMatch = rendered.match(/\*(.*?)\*/g);
                      if (italicMatch) {
                        italicMatch.forEach(m => {
                          const clean = m.replace(/\*/g, '');
                          rendered = rendered.replace(m, `<em class="text-amber-300 font-medium">${clean}</em>`);
                        });
                      }

                      return (
                        <p 
                          key={lIdx} 
                          className="mb-1 text-[13px] sm:text-sm"
                          dangerouslySetInnerHTML={{ __html: rendered }} 
                        />
                      );
                    })}
                  </div>

                  {/* Media Content */}
                  {msg.mediaUrl && (
                    <div className="my-2 rounded-xl overflow-hidden border border-zinc-700/60 max-w-xs bg-slate-900/40">
                      <img 
                        src={msg.mediaUrl} 
                        alt="Uploaded Media" 
                        className="w-full object-cover max-h-48 rounded" 
                        referrerPolicy="no-referrer" 
                      />
                    </div>
                  )}

                  {/* Simulated Embedded Ad list view trigger */}
                  {msg.isSimulatedAd && (
                    <div className="pt-2 border-t border-slate-700/50 space-y-1 bg-slate-900/30 p-2 rounded-lg mt-1 text-xs">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                        <Flame className="w-4 h-4" />
                        <span>ДОСТУПНО СИСТЕМНОЕ ОТОБРАЖЕНИЕ (9 Карточек)</span>
                      </div>
                      <p className="text-slate-400">Все 6 базовых объявлений физической уличной доски, а также 3 объявлений пользователей успешно оцифрованы на интерактивной панели справа!</p>
                      <div className="text-slate-300 text-[11px] font-mono mt-1">
                        📌 Номера телефонов изменены на интерактивные (+375 29...)
                      </div>
                    </div>
                  )}

                  {/* Inline Action Choices buttons inside chat bubble */}
                  {msg.choices && msg.choices.length > 0 && (
                    <div className="pt-3 flex flex-col gap-1.5 border-t border-slate-700/50 mt-2">
                      {msg.choices.map((choice, cIdx) => (
                        <button
                          key={cIdx}
                          onClick={() => triggerAction(choice.action)}
                          className="w-full text-left py-2 px-3 bg-slate-700/50 active:bg-slate-700 text-slate-150 hover:text-white rounded-lg hover:bg-slate-700 flex items-center justify-between text-xs font-semibold border border-slate-600/50 transition-all cursor-pointer"
                        >
                          <span>{choice.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          <div ref={messagesEndRef} />
        </div>

        {/* Live Calling Overlay alert */}
        {activeCallSim && (
          <div className="absolute inset-x-0 bottom-16 bg-gradient-to-r from-teal-800 to-sky-900 text-white p-3.5 border-t border-b border-emerald-500 shadow-xl flex items-center justify-between z-20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center animate-bounce">
                📞
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-emerald-300 font-bold">Набор номера (Симуляция)</p>
                <p className="text-sm font-mono font-bold">{activeCallSim.phone} ({activeCallSim.contact})</p>
                <p className="text-[10px] text-slate-300">Соединение по защищенному RWB-каналу...</p>
              </div>
            </div>
            <button 
              onClick={() => setActiveCallSim(null)}
              className="px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-500 text-xs font-semibold cursor-pointer"
            >
              Отмена
            </button>
          </div>
        )}

        {/* Telegram ReplyKeyboardMarkup - Persistent Menu */}
        <div className="px-3 pt-3 pb-1 bg-zinc-950 border-t border-zinc-850 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => triggerAction('show_top_ads')}
            className="py-2.5 px-1 bg-emerald-950/20 hover:bg-emerald-900/40 border border-emerald-800/40 hover:border-emerald-500 rounded-xl text-xs text-emerald-300 font-bold active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-xs"
          >
            <span className="text-sm">📢</span>
            <span className="truncate">ОБЪЯВЛЕНИЯ</span>
          </button>

          <button
            type="button"
            onClick={() => triggerAction('start_cat_match')}
            className="py-2.5 px-1 bg-amber-950/20 hover:bg-amber-900/40 border border-amber-800/40 hover:border-amber-500 rounded-xl text-xs text-amber-300 font-bold active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1 shadow-xs"
          >
            <span className="text-sm">🐈</span>
            <span className="truncate">ПОИСК</span>
          </button>
        </div>

        {/* Chat keyboard input */}
        <form onSubmit={handleSendText} className="p-3 bg-zinc-950 flex gap-2 items-center">
          {/* File Upload "+" Button */}
          <label className="w-11 h-11 bg-zinc-900 hover:bg-zinc-805 active:bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0" title="Добавить фото котика для AI-поиска">
            <span className="text-2xl font-light leading-none">+</span>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleImageUpload} 
            />
          </label>

          <input
            type="text"
            placeholder="Введите команду (например, топ, или нажмите кнопки меню)..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-grow p-2.5 pl-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-all font-light"
          />
          <button 
            type="submit"
            className="w-11 h-11 bg-emerald-600 text-white rounded-xl flex items-center justify-center hover:bg-emerald-500 active:bg-emerald-700 transition-all shadow-md shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Telegram Bottom Helper Panel */}
        <div className="px-4 py-2 bg-zinc-950 border-t border-zinc-900 flex justify-between items-center text-[10px] text-zinc-500 font-medium">
          <span>Подсказка: нажимайте быстрые кнопки, чтобы пройти сценарий</span>
          <button 
            onClick={() => {
              setMessages([
                {
                  id: 'msg-start-1',
                  sender: 'bot',
                  text: `👋 **Приветствуем в Board Sharing: Ждановичи!** 🇧🇾\n\nЯ инновационный цифровой ассистент, объединяющий локальные бумажные объявления вашего района.`,
                  timestamp: '18:46'
                },
                {
                  id: 'msg-start-2',
                  sender: 'bot',
                  text: `🔔 Чтобы опробовать возможности системы прямо сейчас, воспользуйтесь нашими быстрыми кнопками в чате ниже:`,
                  timestamp: '18:46',
                  choices: [
                    { label: '📢 Топ Объявлений (Ждановичи)', action: 'show_top_ads' },
                    { label: '🐈 Поиск потеренного (AI Match)', action: 'start_cat_match' }
                  ]
                }
              ]);
              setActiveWorkflow('none');
              setOcrStep(0);
              setCatStep(0);
              setUploadedImage(null);
              setCustomCatImage(null);
              setCustomCatName('');
            }} 
            className="text-emerald-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" /> Перезапустить бота
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: DEMO SCREEN / LIVE classified board */}
      <div className="lg:col-span-6 bg-zinc-900/60 backdrop-blur-sm border border-zinc-800 rounded-2xl flex flex-col p-5 shadow-2xl relative overflow-hidden">
        <div className="flex justify-between items-center pb-3.5 border-b border-zinc-850">
          <div>
            <h2 className="text-sm md:text-base font-bold text-zinc-100 tracking-tight flex items-center gap-2 uppercase font-display">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Оцифрованная Стена: ЖДАHОВИЧИ
            </h2>
            <p className="text-[10px] text-zinc-450 font-light mt-0.5">Демонстрационная панель интеграции Wildberries и RWB</p>
          </div>
          <div className="bg-zinc-950 px-3 py-1 rounded-full text-[10px] border border-zinc-850 font-bold text-zinc-300 font-mono tracking-wider">
            Всего постов: {SIMULATED_ADS.length}
          </div>
        </div>

        {/* WORKFLOW VIEWPORTS */}
        <div className="flex-grow py-4 overflow-y-auto max-h-[500px]" id="demo-output-panel">
          
          {/* DEFAULT / TOP ADS SCREEN */}
          {activeWorkflow === 'none' && (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-950/20 border border-emerald-900/30 rounded-lg text-left">
                <h3 className="font-bold text-emerald-400 text-sm uppercase flex items-center gap-1.5 mb-1">
                  <CheckCircle className="w-4 h-4" />
                  Платформа Board Sharing
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Потенциальные бизнес-партнеры (Wildberries, RWB) могут увидеть, как листовки в Ждановичах превращаются в цифровой структурированный контент. Нажмите кнопку <strong>«Топ Объявлений»</strong> в чате слева, чтобы наполнить интерактивную витрину!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6">
                {SIMULATED_ADS.map((ad) => (
                  <ClassifiedAdCard 
                    key={ad.id} 
                    ad={ad} 
                    onCallClick={handleSimCall}
                  />
                ))}
              </div>
            </div>
          )}



          {/* CAT MATCHING WORKFLOW VIEWPORT */}
          {activeWorkflow === 'cat_match' && (
            <div className="space-y-6">
              
              {/* Step 1: Upload / Choose target Cat */}
              {catStep === 1 && (
                <div className="space-y-4 text-center py-6">
                  <h3 className="font-bold text-stone-200 text-sm tracking-wider uppercase flex items-center justify-center gap-1.5">
                    <Search className="w-4 h-4 text-amber-400" />
                    ИМИТАТОР ПОИСКА: СРАВНЕНИЕ ПРОПАВШИХ КОТОВ
                  </h3>
                  <p className="text-xs text-stone-400 max-w-sm mx-auto leading-relaxed">
                    Выберите тестовый снимок кота, который вы обнаружили на улице, чтобы запустить симуляцию AI-сканирования в нашей базе утерянных питомцев.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3">
                    {MOCK_CAT_FILES.map(cat => (
                      <div
                        key={cat.id}
                        onClick={() => executeActionCore(cat.isCorrect ? 'select_cat_marsik' : cat.id === 'cat-incorrect-1' ? 'select_cat_ginger' : 'select_cat_bw')}
                        className={`bg-stone-850 p-2 rounded-lg border text-left cursor-pointer transition-all hover:scale-[1.02] ${
                          cat.isCorrect ? 'hover:border-emerald-500 border-stone-800' : 'hover:border-stone-500 border-stone-800'
                        }`}
                      >
                        <img 
                          src={cat.imageUrl} 
                          alt={cat.name} 
                          className="w-full h-24 object-cover rounded mb-1.5"
                          referrerPolicy="no-referrer"
                        />
                        <h4 className="font-bold text-[10px] text-stone-100 truncate">{cat.name}</h4>
                        <p className="text-[9px] text-stone-500 line-clamp-1">{cat.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Processing match */}
              {catStep === 2 && (
                <div className="space-y-6 text-center py-12">
                  <div className="flex justify-center items-center gap-4">
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-stone-700">
                      <img 
                        src={customCatImage || "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=80"} 
                        alt="Current uploaded"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-sky-500/20 animate-pulse"></div>
                    </div>
                    <div className="text-emerald-400 text-xl font-bold animate-pulse">➔ 🔍 ➔</div>
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-stone-700">
                      <div className="absolute inset-0 bg-stone-900/60 z-10 flex items-center justify-center">
                        <span className="text-[10px] text-stone-300 uppercase tracking-widest font-mono">База...</span>
                      </div>
                      <img 
                        src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=80" 
                        alt="Database match"
                        className="w-full h-full object-cover blur-xs"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-mono text-emerald-400 text-xs text-center">АНАЛИЗ ПЛОТНОСТИ И ЦВЕТА ШЕРСТИ... 43%... 89%</div>
                    <p className="text-xs text-stone-400">Система сравнивает метрики утерянных животных в пос. Ждановичи</p>
                  </div>
                </div>
              )}

              {/* Step 3: Success Match found */}
              {catStep === 3 && (
                <div className="space-y-4">
                  {/* Visual Side-by-Side Comparison matching screen */}
                  <div className="p-4 bg-emerald-950/30 border border-emerald-500/40 rounded-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-stone-950 uppercase tracking-wider">
                        AI МЭТЧИНГ: {customCatName ? '94%' : '96%'}
                      </span>
                      <span className="text-xs text-emerald-400 font-semibold font-mono">СОВПАДЕНИЕ НАЙДЕНО!</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {/* Left Side: Uploaded pic */}
                      <div className="bg-stone-900/60 p-2 rounded-lg border border-stone-700 text-center">
                        <div className="relative h-32 rounded overflow-hidden mb-1.5 border border-stone-700">
                          <img 
                            src={customCatImage || "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=80"} 
                            alt="Found" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-1 left-1 bg-amber-500/90 text-[8px] text-stone-950 px-1 py-0.5 rounded font-black uppercase">
                            Ваш Снимок
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-stone-300 truncate block">
                          {customCatName ? `Загружен: ${customCatName}` : "Найден у ПВЗ №12"}
                        </span>
                      </div>

                      {/* Right Side: Database ad match */}
                      <div className="bg-stone-900/60 p-2 rounded-lg border border-stone-700 text-center">
                        <div className="relative h-32 rounded overflow-hidden mb-1.5 border border-stone-700">
                          <img 
                            src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&auto=format&fit=crop&q=80" 
                            alt="Database ad" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-1 right-1 bg-emerald-500/90 text-[8px] text-stone-950 px-1 py-0.5 rounded font-black uppercase">
                            С Уличной Доски
                          </div>
                        </div>
                        <span className="text-[10px] font-bold text-stone-300">Ищет: Дарья (+375 29)</span>
                      </div>
                    </div>

                    {/* Compare Report info */}
                    <div className="mt-3.5 space-y-2 text-left bg-stone-900/40 p-3 rounded-lg border border-stone-800 text-xs">
                      <div className="flex justify-between items-center text-stone-300">
                        <span>Глаза кота:</span>
                        <strong className="text-emerald-400">Зеленый меланин (99% совпадение)</strong>
                      </div>
                      <div className="flex justify-between items-center text-stone-300">
                        <span>Окрас / подшерсток:</span>
                        <strong className="text-emerald-400">Серо-белые полоски (95% совпадение)</strong>
                      </div>
                      <div className="flex justify-between items-center text-stone-300">
                        <span>Порода:</span>
                        <strong className="text-emerald-400">Сибирский пушистый (100%)</strong>
                      </div>
                    </div>

                    {/* Active Contact Seller Button */}
                    <div className="mt-4">
                      <button
                        onClick={() => handleSimCall({
                          id: 'ad-6',
                          title: 'ПРОПАЛ КОТ! ЖДАНОВИЧИ',
                          category: 'Животные',
                          description: '',
                          contact: 'Дарья',
                          phone: '+375 29 999-55-11',
                          paperStyle: 'A6_horizontal',
                          likes: 0,
                          comments: 0,
                          date: ''
                        })}
                        className="w-full py-2.5 bg-sky-600 active:bg-sky-700 text-white font-bold rounded-lg text-xs hover:bg-sky-500 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-sky-950/50"
                      >
                        <UserCheck className="w-4 h-4" />
                        СВЯЗАТЬСЯ С ХОЗЯИНОМ ДАРЬЕЙ (ДЕТАЛИ СОВПАДЕНИЯ)
                      </button>
                    </div>
                  </div>

                  {/* Render the actual physical ad so they see it */}
                  <div className="max-w-md mx-auto">
                    <p className="text-xs text-stone-400 text-left mb-1.5 uppercase font-mono tracking-wider">Исходное объявление с доски у ПВЗ №12:</p>
                    <ClassifiedAdCard 
                      ad={SIMULATED_ADS[5]} 
                      onCallClick={handleSimCall}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setCatStep(1)}
                      className="px-3 py-1.5 rounded bg-stone-800 hover:bg-stone-700 text-[11px] text-stone-200 font-semibold cursor-pointer"
                    >
                      🧪 Выбрать другого питомца для теста
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>
        
        {/* Wildberries & RWB branding bottom bar */}
        <div className="mt-auto pt-3 border-t border-stone-800 flex justify-between items-center text-[10px] text-stone-500 font-mono">
          <span>СДЕЛАНО ДЛЯ: WILDBERRIES // RWB ПАРТНЕРЫ</span>
          <span>ЖДАНОВИЧИ МИНСК • © 2026</span>
        </div>
      </div>

    </div>
  );
};
