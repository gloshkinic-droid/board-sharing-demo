import React, { useState } from 'react';
import { AdItem } from '../types';
import { ThumbsUp, MessageCircle, Phone, MapPin, User, Calendar, ExternalLink, Star } from 'lucide-react';

const DEFAULT_REVIEWS: Record<string, { author: string; text: string; rating: number }[]> = {
  'ad-2': [
    { author: 'Артем Д.', text: 'Качественно и быстро сделали ремонт в ванной! Никаких скрытых платежей, очень доволен результатом.', rating: 5 },
    { author: 'Людмила по адресу Парковая', text: 'Закончили отделку кухни раньше срока. Мусор полностью вывезли за собой, чистота идеальная.', rating: 5 },
    { author: 'Игорь К.', text: 'Отличные мастера, знают свое дело, помогли сэкономить на закупке плитки и материалов.', rating: 5 },
    { author: 'Марина Ж.', text: 'Всегда были на связи, подсказали по дизайну. Рекомендую Ждановичам на все 100%!', rating: 4 },
    { author: 'Сергей Николаевич', text: 'Идеально выровняли стены в гостиной, обои наклеены стык в стык, без пузырей.', rating: 5 }
  ],
  'ad-3': [
    { author: 'Маргарита', text: 'Виктор — настоящий профессионал! Музыкальное пианино теперь звучит благородно и глубоко, как новое.', rating: 5 },
    { author: 'Алексей', text: 'Отлично настроил старый инструмент, который стоял у нас без дела больше 8 лет. Звук чистейший.', rating: 5 },
    { author: 'Семья Орловых', text: 'Быстро приехал по нашему адресу в пос. Ждановичи, был вежлив, дал полезные рекомендации по уходу.', rating: 5 },
    { author: 'Владислав', text: 'Заботливый и очень понимающий специалист. За свою работу берет очень честные деньги.', rating: 5 }
  ],
  'ad-4': [
    { author: 'Василий', text: 'Быстро устранил сложнейший засор в трубе ванной, за который два предыдущих ЖЭС-мастера даже не брались.', rating: 5 },
    { author: 'Светлана', text: 'Заменил все старые ржавые трубы на современный полипропилен. Всё сухо, аккуратно, ни единого потека.', rating: 5 },
    { author: 'Павел', text: 'Аккуратно работал, обувь переобул на входе. Сделал все чисто, ценник абсолютно адекватный.', rating: 5 },
    { author: 'Ольга П.', text: 'Установил новую угловую душевую кабину за полдня. Большое спасибо за оперативность и аккуратность!', rating: 5 },
    { author: 'Татьяна', text: 'Смесители поменял очень быстро, объяснил как отрегулировать фильтры очистки.', rating: 4 }
  ],
  'ad-5': [
    { author: 'Евгения', text: 'Дочка в полнейшем восторге от уроков! Оценки по английскому в школе выросли с 6 до 9 баллов.', rating: 5 },
    { author: 'Михаил Резник', text: 'Подготовила сына к сдаче экзамена за рекордно короткие 2 месяца. Прекрасный педагог с подходом!', rating: 5 },
    { author: 'Дарья Ф.', text: 'Очень увлекательная игровая подача языка, ребенок ждет каждого занятия с нетерпением.', rating: 5 },
    { author: 'Юлия К.', text: 'Занимаемся вдвоём с мужем по вечерам. Улучшили разговорную речь, ушел страх говорить.', rating: 5 }
  ],
  'ad-8': [
    { author: 'Никита', text: 'Буквально вдохнул вторую жизнь в мой старый офисный ноутбук, теперь он работает на супер-скорости!', rating: 5 },
    { author: 'Ирина Г.', text: 'Поменял иссохшую термопасту, удалил тонну рекламных вирусов и настроил скоростной роутер. Спасибо!', rating: 5 },
    { author: 'Влад', text: 'Приехал ровно через 40 минут после звонка в Ждановичи. Скоростью обслуживания приятно впечатлен.', rating: 5 },
    { author: 'Елена', text: 'Цены на ремонт прозрачные, никаких выдуманных накруток. Очень доброжелательный парень.', rating: 5 },
    { author: 'Максим', text: 'Сумел восстановить абсолютно все свадебные и семейные фотографии с поврежденного внешнего диска!', rating: 5 }
  ]
};

interface ClassifiedAdCardProps {
  ad: AdItem;
  onCallClick?: (ad: AdItem) => void;
}

export const ClassifiedAdCard: React.FC<ClassifiedAdCardProps> = ({ ad, onCallClick }) => {
  const [likes, setLikes] = useState(ad.likes);
  const [hasLiked, setHasLiked] = useState(false);
  const [commentsCount, setCommentsCount] = useState(ad.comments);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [simulatedComments, setSimulatedComments] = useState<string[]>([
    'Интересное объявление, еще актуально?',
    'Живу прямо рядом с ПВЗ №12, поспрашиваю соседей.',
    'Хороший мастер, рекомендую!'
  ].slice(0, Math.min(3, ad.comments)));

  // Reviews System states for Services Only
  const isService = ['ad-2', 'ad-3', 'ad-4', 'ad-5', 'ad-8'].includes(ad.id);
  const [reviewsList, setReviewsList] = useState(DEFAULT_REVIEWS[ad.id] || []);
  const [showReviews, setShowReviews] = useState(false);
  const [userRating, setUserRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewAuthor, setNewReviewAuthor] = useState('');

  const averageRating = reviewsList.length > 0 
    ? (reviewsList.reduce((acc, r) => acc + r.rating, 0) / reviewsList.length).toFixed(1)
    : '5.0';

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasLiked) {
      setLikes(likes - 1);
      setHasLiked(false);
    } else {
      setLikes(likes + 1);
      setHasLiked(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setSimulatedComments([...simulatedComments, newComment.trim()]);
    setCommentsCount(commentsCount + 1);
    setNewComment('');
  };

  // Determine styling based on type
  const isRippedBottom = ad.paperStyle === 'ripped_bottom';
  const isA6 = ad.paperStyle === 'A6_horizontal';

  return (
    <div 
      className={`relative bg-[#faf7f0] border border-stone-300 text-stone-800 shadow-lg rounded-sm transition-all duration-300 text-left hover:shadow-xl ${
        isA6 ? 'max-w-md w-full col-span-1' : 'col-span-1'
      } flex flex-col`}
      style={{
        backgroundImage: 'radial-gradient(#ebe5d8 1px, transparent 1px)',
        backgroundSize: '16px 16px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.06), inset 0 0 40px rgba(0,0,0,0.02)'
      }}
    >
      {/* Visual Simulation of Pushpin Pin/Tack */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <div className="w-4 h-4 bg-red-500 rounded-full shadow-md border border-red-600 relative">
          <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full opacity-60"></div>
        </div>
        <div className="w-1 h-3 bg-stone-400 -mt-1 shadow-sm"></div>
      </div>

      {/* Card Header with digitized label */}
      <div className="p-4 pt-5 pb-2 border-b border-dashed border-stone-300 flex justify-between items-start gap-2">
        <div>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-stone-200 text-stone-700 uppercase tracking-wider mb-1.5">
            📰 Пост {ad.id} • {ad.category}
          </span>
          <h3 className="font-sans font-bold text-lg text-stone-900 leading-tight uppercase tracking-tight">
            {ad.title}
          </h3>
        </div>
        
        {/* Board Sharing QR & Status Tag */}
        <div className="flex flex-col items-end">
          <div className="px-1.5 py-0.5 rounded bg-emerald-100 border border-emerald-300 text-[10px] text-emerald-800 font-bold flex items-center gap-0.5 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Оцифровано
          </div>
          <span className="text-[10px] font-mono text-stone-500 mt-1">{ad.date}</span>
        </div>
      </div>

      {/* Ad Content */}
      <div className="p-4 flex-grow flex flex-col gap-3">
        {ad.imageUrl && (
          <div className="relative w-full h-40 overflow-hidden rounded border border-stone-200 shadow-inner bg-stone-100">
            <img 
              src={ad.imageUrl} 
              alt={ad.title} 
              className="w-full h-full object-cover select-none transition-transform duration-500 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-1 right-1 bg-black/60 backdrop-blur-xs text-[10px] text-stone-200 px-1.5 py-0.5 rounded font-mono">
              Фото оригинала
            </div>
          </div>
        )}

        <p className="font-sans text-sm text-stone-700 leading-relaxed font-normal whitespace-pre-line bg-stone-50/50 p-2.5 rounded border border-stone-200/50">
          {ad.description}
        </p>

        {/* Location & Metadata */}
        <div className="space-y-1.5 text-xs text-stone-500 mt-auto pt-2 border-t border-dashed border-stone-200">
          {ad.address && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 mt-0.5 text-emerald-600 flex-shrink-0" />
              <span className="truncate">Место: <strong>{ad.address}</strong></span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-stone-500" />
            <span>Автор: <strong>{ad.contact}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-blue-500" />
            <span>Телефон: <strong className="font-mono text-stone-800">{ad.phone}</strong></span>
          </div>
        </div>

        {/* REVIEWS & RATING ENGINE FOR SERVICES ONLY */}
        {isService && (
          <div className="mt-3 pt-3 border-t border-dashed border-stone-300 flex flex-col gap-2 bg-stone-100/30 p-2 rounded">
            <div className="flex items-center justify-between gap-1 text-xs">
              {/* Interactive Rating Component */}
              <div className="flex items-center gap-1">
                <span className="text-stone-500 font-bold uppercase tracking-wider text-[10px]">Рейтинг:</span>
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const starValue = i + 1;
                    const isFilled = starValue <= userRating;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUserRating(starValue);
                        }}
                        onMouseEnter={() => setHoverRating(starValue)}
                        onMouseLeave={() => setHoverRating(null)}
                        className="p-0.5 hover:scale-125 focus:outline-hidden transition-transform cursor-pointer"
                        title={`Оценить на ${starValue} звёзд`}
                      >
                        <Star 
                          className={`w-4 h-4 transition-colors ${
                            (hoverRating !== null ? starValue <= hoverRating : isFilled)
                              ? 'text-amber-500 fill-amber-400' 
                              : 'text-stone-300'
                          }`} 
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono font-black text-amber-600 bg-amber-50 px-1 rounded text-[11px] ml-1">
                  {averageRating}
                </span>
              </div>

              {/* ОТЗЫВЫ Button */}
              <button
                type="button"
                onClick={() => setShowReviews(!showReviews)}
                className={`py-1 px-2.5 rounded border text-[11px] font-bold duration-150 flex items-center gap-1 transition-all cursor-pointer ${
                  showReviews
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-white hover:bg-stone-55 hover:text-stone-900 text-stone-700 border-stone-300'
                }`}
              >
                💬 ОТЗЫВЫ ({reviewsList.length}) {showReviews ? '▲' : '▼'}
              </button>
            </div>

            {/* List of Reviews & Feedback form */}
            {showReviews && (
              <div className="mt-2 space-y-2.5 pt-2 border-t border-dashed border-stone-200">
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-0.5 scrollbar-thin">
                  {reviewsList.map((rev, index) => (
                    <div key={index} className="bg-white/80 p-2 rounded border border-stone-200 shadow-xs text-[11px]">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-stone-800">{rev.author}</span>
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star 
                              key={starIdx} 
                              className={`w-2.5 h-2.5 ${starIdx < rev.rating ? 'text-amber-500 fill-amber-55' : 'text-stone-200'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-stone-600 leading-normal italic">«{rev.text}»</p>
                    </div>
                  ))}
                </div>

                {/* Simulated review creator form */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newReviewText.trim()) return;
                    const author = newReviewAuthor.trim() || 'Житель Ждановичей';
                    const newRev = {
                      author,
                      text: newReviewText.trim(),
                      rating: userRating
                    };
                    setReviewsList([...reviewsList, newRev]);
                    setNewReviewText('');
                    setNewReviewAuthor('');
                  }} 
                  className="bg-stone-50 border border-stone-200/80 p-1.5 rounded space-y-1.5"
                >
                  <div className="text-[9px] font-bold text-stone-500 uppercase tracking-wide">Добавить отзыв в чат:</div>
                  <div className="flex flex-col gap-1 sm:flex-row">
                    <input
                      type="text"
                      placeholder="Ваше имя..."
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      className="p-1 text-[11px] rounded border border-stone-300 bg-white placeholder:text-stone-400 max-w-[120px] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="например: качественно и быстро..."
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      className="p-1 text-[11px] rounded border border-stone-300 bg-white placeholder:text-stone-400 flex-grow focus:outline-none"
                    />
                    <button 
                      type="submit"
                      className="px-2 py-1 bg-amber-600 hover:bg-amber-700 font-bold text-white rounded text-[10px] transition-colors shrink-0 cursor-pointer"
                    >
                      Ок
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom section based on style */}
      {isRippedBottom ? (
        <div className="flex flex-col border-t border-dashed border-stone-300 bg-stone-100/50">
          {/* Action Trigger in App */}
          <div className="p-3 pb-0 flex justify-between items-center text-xs">
            <button 
              onClick={() => onCallClick?.(ad)}
              className="w-full px-3 py-1.5 bg-sky-600 active:bg-sky-700 text-white rounded font-medium flex items-center justify-center gap-1.5 hover:bg-sky-500 shadow-sm text-xs cursor-pointer transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Позвонить Анне / Олегу
            </button>
          </div>

          {/* Ripped Bottom Phone Tabs visual */}
          <div className="mt-3 flex divide-x divide-dashed divide-stone-400 overflow-x-hidden border-t border-dashed border-stone-300">
            {Array.from({ length: 6 }).map((_, i) => (
              <div 
                key={i} 
                onClick={() => onCallClick?.(ad)}
                className="flex-1 py-4 text-[9px] hover:bg-yellow-50 cursor-pointer font-mono font-bold text-stone-600 flex flex-col justify-between items-center text-center transition-all border-b border-stone-300 relative group"
                style={{ height: '75px' }}
              >
                {/* Torn line background simulation */}
                <span className="writing-vertical text-center rotate-90 transform origin-center text-stone-800 group-hover:text-amber-800 mt-[5px]">
                  {ad.phone.slice(-9)}
                </span>
                <span className="text-[7px] text-stone-400 uppercase tracking-widest mt-auto">{ad.contact}</span>
                {/* Realistic bottom ragged edge decoration */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-50" style={{
                  clipPath: 'polygon(0% 100%, 10% 20%, 20% 90%, 30% 10%, 40% 80%, 50% 30%, 60% 85%, 70% 15%, 80% 90%, 90% 20%, 100% 100%)'
                }}></div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-3 border-t border-dashed border-stone-300 bg-stone-100/50 flex flex-col gap-2">
          <div className="flex justify-between items-center gap-1 text-xs">
            <div className="flex gap-2">
              <button 
                onClick={handleLike}
                className={`py-1 px-2.5 rounded-full flex items-center gap-1 font-medium transition-all ${
                  hasLiked 
                    ? 'bg-rose-100 text-rose-600 border border-rose-300' 
                    : 'bg-stone-200/80 text-stone-600 hover:bg-stone-300'
                }`}
              >
                <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? 'fill-rose-500' : ''}`} />
                <span>{likes}</span>
              </button>
              <button 
                onClick={() => setShowComments(!showComments)}
                className={`py-1 px-2.5 rounded-full flex items-center gap-1 font-medium bg-stone-200/80 text-stone-600 hover:bg-stone-300 ${
                  showComments ? 'bg-indigo-50 text-indigo-600 border border-indigo-200' : ''
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{commentsCount}</span>
              </button>
            </div>

            <button 
              onClick={() => onCallClick?.(ad)}
              className="py-1 px-3 bg-sky-600 hover:bg-sky-500 text-white rounded font-medium flex items-center gap-1 shadow-xs cursor-pointer text-xs"
            >
              <Phone className="w-3 h-3" />
              Связаться
            </button>
          </div>

          {/* Interactive Comments Drawer simulation */}
          {showComments && (
            <div className="mt-2 text-xs bg-stone-50 border border-stone-200 rounded p-2 space-y-2">
              <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                {simulatedComments.map((comm, idx) => (
                  <div key={idx} className="bg-stone-100 p-1.5 rounded text-[11px] leading-tight">
                    <div className="flex justify-between text-stone-500 mb-0.5 text-[9px]">
                      <span>Пользователь #{1024 + idx}</span>
                      <span>Минуту назад</span>
                    </div>
                    {comm}
                  </div>
                ))}
              </div>
              <form onSubmit={handleAddComment} className="flex gap-1 pt-1.5 border-t border-stone-200">
                <input
                  type="text"
                  placeholder="Добавить комментарий..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-grow p-1 text-[11px] rounded border border-stone-300 focus:outline-hidden focus:ring-1 focus:ring-sky-500 bg-white"
                />
                <button 
                  type="submit"
                  className="px-2 py-1 bg-stone-700 text-white rounded font-semibold text-[10px] hover:bg-stone-600"
                >
                  Ок
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
