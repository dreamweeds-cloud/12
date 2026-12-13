import React, { useState } from 'react';
import { X, Plus, Calendar, DollarSign, User, Sparkles } from 'lucide-react';
import { OrderSession } from '../types';

interface SessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateSession: (sessionData: Partial<OrderSession>) => Promise<void>;
}

export const SessionModal: React.FC<SessionModalProps> = ({
  isOpen,
  onClose,
  onCreateSession,
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [organizer, setOrganizer] = useState('');
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split('T')[0]);
  const [budgetPerPerson, setBudgetPerPerson] = useState('15000');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('모임/행사 이름을 입력해주세요.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    await onCreateSession({
      title: title.trim(),
      description: description.trim(),
      organizer: organizer.trim() || '담당자',
      targetDate,
      budgetPerPerson: Number(budgetPerPerson) || 0,
    });
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5 border border-amber-100">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-amber-500 text-white rounded-xl shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">새 다과 수합 모임 개설</h3>
              <p className="text-xs text-gray-500">동료들과 함께 다과 주문을 수합해보세요</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">모임 / 행사 이름 *</label>
            <input
              type="text"
              required
              placeholder="예: 8월 월간 회의 다과 수합"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-amber-600" />
                담당자 / 주최자
              </label>
              <input
                type="text"
                placeholder="예: 총무팀 홍길동"
                value={organizer}
                onChange={(e) => setOrganizer(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-600" />
                행사 예정일
              </label>
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-amber-600" />
              1인 권장 예산 한도 (원)
            </label>
            <input
              type="number"
              placeholder="예: 15000 (0 입력 시 제한 없음)"
              value={budgetPerPerson}
              onChange={(e) => setBudgetPerPerson(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 font-bold focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-700">안내 및 설명</label>
            <textarea
              rows={2}
              placeholder="예: 2시 회의용입니다. 음료와 디저트 자유롭게 골라주세요."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            />
          </div>

          {error && <p className="text-xs font-bold text-red-500">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 text-xs font-bold text-white bg-amber-500 hover:bg-amber-600 rounded-xl shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              개설하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
