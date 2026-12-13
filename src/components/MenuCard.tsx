import React, { useState } from 'react';
import { Plus, Minus, Check, Coffee, MessageSquare } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  currentQuantity: number;
  onUpdateQuantity: (item: MenuItem, delta: number, note?: string) => void;
  onOpenOptionModal?: (item: MenuItem) => void;
  note?: string;
}

export const MenuCard: React.FC<MenuCardProps> = ({
  item,
  currentQuantity,
  onUpdateQuantity,
  onOpenOptionModal,
  note,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`group bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between hover:shadow-md ${
      currentQuantity > 0 ? 'border-amber-500 ring-2 ring-amber-500/20 bg-amber-50/10' : 'border-gray-200/80 hover:border-amber-300'
    }`}>
      <div>
        {/* Thumbnail Image Container */}
        <div className="relative aspect-4/3 bg-gray-100 overflow-hidden">
          {!imgError ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-amber-50 text-amber-600">
              <Coffee className="w-10 h-10 mb-1 opacity-60" />
              <span className="text-[11px] font-medium text-amber-800">다과 이미지</span>
            </div>
          )}

          {/* Quantity Badge on Top Right */}
          {currentQuantity > 0 && (
            <div className="absolute top-2.5 right-2.5 bg-amber-500 text-white font-black text-xs px-2.5 py-1 rounded-full shadow-md flex items-center gap-1 animate-in zoom-in-50">
              <Check className="w-3.5 h-3.5" />
              {currentQuantity}개 선택됨
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-3.5 sm:p-4 space-y-1.5">
          <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-snug line-clamp-2">
            {item.name}
          </h3>

          <p className="text-amber-700 font-black text-sm sm:text-base">
            {item.price.toLocaleString()}원
          </p>

          {/* Selected Option Note Badge if any */}
          {note && (
            <div className="text-[11px] font-semibold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-md inline-flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              <span className="truncate max-w-[150px]">{note}</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Controls */}
      <div className="p-3.5 pt-0 space-y-2">
        <div className="flex items-center gap-1.5">
          {/* Quantity Controls */}
          {currentQuantity > 0 ? (
            <div className="flex items-center justify-between w-full bg-amber-100/70 rounded-xl p-1 border border-amber-200">
              <button
                onClick={() => onUpdateQuantity(item, -1, note)}
                className="w-8 h-8 bg-white hover:bg-amber-50 text-amber-800 font-bold rounded-lg flex items-center justify-center shadow-2xs active:scale-95 transition-transform"
                title="1개 감소"
              >
                <Minus className="w-4 h-4" />
              </button>

              <span className="font-black text-amber-900 text-sm px-2">
                {currentQuantity}
              </span>

              <button
                onClick={() => onUpdateQuantity(item, 1, note)}
                className="w-8 h-8 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg flex items-center justify-center shadow-2xs active:scale-95 transition-transform"
                title="1개 추가"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onUpdateQuantity(item, 1, note)}
              className="w-full py-2.5 px-3 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs sm:text-sm rounded-xl border border-amber-200/80 flex items-center justify-center gap-1.5 transition-all duration-150 active:scale-98 shadow-2xs"
            >
              <Plus className="w-4 h-4 text-amber-600" />
              담기
            </button>
          )}

          {/* Option/Note button */}
          {onOpenOptionModal && (
            <button
              onClick={() => onOpenOptionModal(item)}
              title="요청사항/옵션 메모"
              className="p-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl transition-colors shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
