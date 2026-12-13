import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, Send, AlertCircle, CheckCircle2, User, Building } from 'lucide-react';
import { OrderItem, OrderSession } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: OrderItem[];
  userName: string;
  setUserName: (val: string) => void;
  department: string;
  setDepartment: (val: string) => void;
  activeSession: OrderSession | null;
  onUpdateCartQuantity: (menuId: string, delta: number) => void;
  onRemoveCartItem: (menuId: string) => void;
  onClearCart: () => void;
  onSubmitOrder: (orderNote: string) => Promise<boolean>;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  userName,
  setUserName,
  department,
  setDepartment,
  activeSession,
  onUpdateCartQuantity,
  onRemoveCartItem,
  onClearCart,
  onSubmitOrder,
}) => {
  if (!isOpen) return null;

  const [orderNote, setOrderNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const budget = activeSession?.budgetPerPerson || 0;
  const isOverBudget = budget > 0 && totalPrice > budget;

  const handleSubmit = async () => {
    if (!userName.trim()) {
      setErrorMessage('주문자 이름을 입력해주세요.');
      return;
    }
    if (cartItems.length === 0) {
      setErrorMessage('장바구니에 담긴 메뉴가 없습니다.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);
    const success = await onSubmitOrder(orderNote);
    setIsSubmitting(false);

    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-amber-100">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-amber-50/50">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500 text-white rounded-xl shadow-xs">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 text-base">내 다과 장바구니</h2>
              <p className="text-xs text-gray-500">
                총 {totalCount}개 메뉴 선택중
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body - Scrollable */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* User Details Form */}
          <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/80 space-y-3">
            <h3 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
              주문자 정보 입력
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-gray-600 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-amber-600" />
                  이름 *
                </label>
                <input
                  type="text"
                  placeholder="예: 홍길동"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full p-2 bg-white border border-amber-200 rounded-xl text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-gray-600 flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-amber-600" />
                  부서/팀명
                </label>
                <input
                  type="text"
                  placeholder="예: 기획팀"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full p-2 bg-white border border-amber-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                />
              </div>
            </div>
          </div>

          {/* Budget Limit Tracker */}
          {budget > 0 && (
            <div className={`p-3.5 rounded-2xl border ${
              isOverBudget ? 'bg-red-50 border-red-200 text-red-900' : 'bg-amber-50/40 border-amber-200 text-amber-900'
            }`}>
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span>1인 권장 예산한도</span>
                <span className={isOverBudget ? 'text-red-600 font-black' : 'text-amber-800'}>
                  {totalPrice.toLocaleString()} / {budget.toLocaleString()}원
                </span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    isOverBudget ? 'bg-red-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min(100, (totalPrice / budget) * 100)}%` }}
                ></div>
              </div>
              {isOverBudget && (
                <p className="text-[11px] font-medium text-red-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  예산 한도를 초과했습니다. 메뉴를 조정해보세요.
                </p>
              )}
            </div>
          )}

          {/* Cart Items List */}
          {cartItems.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
              <p className="text-xs text-gray-500 font-medium">
                장바구니가 비어 있습니다.<br />원하시는 다과 메뉴를 선택해주세요.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-gray-500 border-b border-gray-100 pb-2">
                <span>선택한 메뉴 ({cartItems.length}종류)</span>
                <button
                  onClick={onClearCart}
                  className="text-gray-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  비우기
                </button>
              </div>

              {cartItems.map((item) => (
                <div
                  key={item.menuId}
                  className="flex items-center justify-between gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200/80"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.menuName}
                        className="w-11 h-11 rounded-xl object-cover shrink-0"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    )}
                    <div className="min-w-0">
                      <h4 className="font-bold text-gray-900 text-xs sm:text-sm truncate">
                        {item.menuName}
                      </h4>
                      <p className="text-amber-700 font-extrabold text-xs">
                        {(item.price * item.quantity).toLocaleString()}원
                        <span className="text-gray-400 font-normal text-[10px] ml-1">
                          ({item.price.toLocaleString()}원/개)
                        </span>
                      </p>
                      {item.note && (
                        <p className="text-[10px] text-amber-800 bg-amber-100/60 px-1.5 py-0.2 rounded mt-0.5 truncate">
                          💬 {item.note}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-1 shrink-0 bg-white border border-gray-200 rounded-xl p-1 shadow-2xs">
                    <button
                      onClick={() => onUpdateCartQuantity(item.menuId, -1)}
                      className="w-6 h-6 hover:bg-gray-100 text-gray-600 font-bold rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-extrabold text-xs px-1.5 text-gray-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateCartQuantity(item.menuId, 1)}
                      className="w-6 h-6 hover:bg-amber-100 text-amber-800 font-bold rounded-lg flex items-center justify-center transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => onRemoveCartItem(item.menuId)}
                      className="p-1 hover:text-red-500 text-gray-400 transition-colors ml-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* General Order Note */}
          {cartItems.length > 0 && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                전체 전달 메모 / 요구사항
              </label>
              <textarea
                rows={2}
                placeholder="예: 2시 회의 시작 전 세팅 부탁드립니다."
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
            </div>
          )}

          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
              {errorMessage}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 sm:p-5 border-t border-gray-100 bg-white space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500">총 주문 예상 금액</span>
            <span className="text-xl font-black text-amber-600">
              {totalPrice.toLocaleString()}원
            </span>
          </div>

          <button
            onClick={handleSubmit}
            disabled={cartItems.length === 0 || isSubmitting}
            className={`w-full py-3.5 rounded-2xl font-black text-sm text-white flex items-center justify-center gap-2 shadow-lg transition-all ${
              cartItems.length === 0 || isSubmitting
                ? 'bg-gray-300 shadow-none cursor-not-allowed'
                : 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/25 active:scale-98'
            }`}
          >
            {isSubmitting ? (
              <span>주문 수합 제출 중...</span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                다과 주문 제출하기
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
