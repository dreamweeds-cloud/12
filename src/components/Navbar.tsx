import React from 'react';
import { ShoppingBag, Users, Plus, Share2, FileSpreadsheet, Sparkles, Check, ChevronDown } from 'lucide-react';
import { OrderSession, Order } from '../types';

interface NavbarProps {
  sessions: OrderSession[];
  activeSession: OrderSession | null;
  orders: Order[];
  onSelectSession: (session: OrderSession) => void;
  onOpenNewSessionModal: () => void;
  onOpenSummaryModal: () => void;
  cartCount: number;
  onOpenCart: () => void;
  copied: boolean;
  onShareLink: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  sessions,
  activeSession,
  orders,
  onSelectSession,
  onOpenNewSessionModal,
  onOpenSummaryModal,
  cartCount,
  onOpenCart,
  copied,
  onShareLink,
}) => {
  const totalAmount = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const totalParticipants = orders.length;

  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-amber-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2">
          {/* Logo & Session Switcher */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500 text-white font-bold shadow-md shadow-amber-500/20 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900 truncate">
                  다과 주문 수합기
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-800 rounded-full shrink-0">
                  실시간 수합
                </span>
              </div>

              {/* Active Session Dropdown Selector */}
              <div className="relative group flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
                <span className="font-medium text-amber-700 truncate max-w-[180px] sm:max-w-[260px]">
                  📌 {activeSession?.title || '선택된 모임 없음'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-amber-600 transition-colors shrink-0" />

                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 p-1.5">
                  <div className="text-[11px] font-semibold text-gray-400 px-2 py-1 uppercase tracking-wider">
                    다과 수합 모임 선택
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-0.5">
                    {sessions.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => onSelectSession(s)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between transition-colors ${
                          activeSession?.id === s.id
                            ? 'bg-amber-50 text-amber-900 font-bold'
                            : 'hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <span className="truncate">{s.title}</span>
                        {s.isActive && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      onClick={onOpenNewSessionModal}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold text-amber-600 hover:bg-amber-50 flex items-center gap-1.5 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />새 다과 모임 개설하기
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Share Link Button */}
            <button
              onClick={onShareLink}
              title="초대 링크 복사"
              className="p-2 sm:px-3 sm:py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="hidden sm:inline text-emerald-700">복사됨!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-gray-600" />
                  <span className="hidden sm:inline">초대 공유</span>
                </>
              )}
            </button>

            {/* Total Summary Dashboard Trigger */}
            <button
              onClick={onOpenSummaryModal}
              className="px-3 py-2 text-xs font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-xl flex items-center gap-2 transition-colors border border-amber-200/60"
            >
              <FileSpreadsheet className="w-4 h-4 text-amber-700" />
              <div className="flex items-center gap-1">
                <span className="hidden md:inline">수합 현황</span>
                <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                  {totalParticipants}명 / {totalAmount.toLocaleString()}원
                </span>
              </div>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative px-3.5 py-2 text-xs font-bold text-white bg-amber-500 hover:bg-amber-600 active:scale-95 rounded-xl flex items-center gap-2 shadow-md shadow-amber-500/20 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">내 장바구니</span>
              {cartCount > 0 && (
                <span className="bg-white text-amber-600 text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
