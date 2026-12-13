import React from 'react';
import { User, Building, AlertCircle, Calendar, Info } from 'lucide-react';
import { OrderSession } from '../types';

interface UserHeaderProps {
  userName: string;
  setUserName: (val: string) => void;
  department: string;
  setDepartment: (val: string) => void;
  activeSession: OrderSession | null;
  myOrderTotalPrice: number;
}

export const UserHeader: React.FC<UserHeaderProps> = ({
  userName,
  setUserName,
  department,
  setDepartment,
  activeSession,
  myOrderTotalPrice,
}) => {
  const budget = activeSession?.budgetPerPerson || 0;
  const isOverBudget = budget > 0 && myOrderTotalPrice > budget;

  return (
    <div className="bg-gradient-to-r from-amber-500/10 via-amber-100/40 to-orange-500/10 border border-amber-200/80 rounded-2xl p-4 sm:p-5 shadow-xs mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Session Info */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500 text-white shadow-xs">
              다과 수합 중
            </span>
            {activeSession?.targetDate && (
              <span className="text-xs font-medium text-amber-800 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {activeSession.targetDate}
              </span>
            )}
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
            {activeSession?.title || '다과 주문 수합'}
          </h2>
          {activeSession?.description && (
            <p className="text-xs sm:text-sm text-gray-600">
              {activeSession.description}
            </p>
          )}
        </div>

        {/* User Input Section */}
        <div className="bg-white/80 backdrop-blur-xs border border-amber-200 rounded-xl p-3 sm:p-4 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-amber-200 pb-2 sm:pb-0 sm:pr-3">
            <User className="w-4 h-4 text-amber-600 shrink-0" />
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                주문자 이름 *
              </label>
              <input
                type="text"
                placeholder="홍길동"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="text-xs font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-transparent w-28 sm:w-32"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 border-b sm:border-b-0 sm:border-r border-amber-200 pb-2 sm:pb-0 sm:pr-3">
            <Building className="w-4 h-4 text-amber-600 shrink-0" />
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                부서 / 소속
              </label>
              <input
                type="text"
                placeholder="기획팀"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="text-xs font-bold text-gray-900 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-transparent w-28 sm:w-32"
              />
            </div>
          </div>

          {/* Budget Limit Status */}
          {budget > 0 && (
            <div className="flex flex-col justify-center min-w-[120px]">
              <div className="flex items-center justify-between text-[10px] font-bold text-gray-500 mb-0.5">
                <span>1인 예산한도</span>
                <span className={isOverBudget ? 'text-red-600 font-extrabold' : 'text-amber-800'}>
                  {myOrderTotalPrice.toLocaleString()} / {budget.toLocaleString()}원
                </span>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    isOverBudget ? 'bg-red-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.min(100, (myOrderTotalPrice / budget) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {isOverBudget && (
        <div className="mt-3 p-2.5 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
          <span>
            현재 담으신 메뉴 총액({myOrderTotalPrice.toLocaleString()}원)이 1인 예산 한도({budget.toLocaleString()}원)를 초과했습니다.
          </span>
        </div>
      )}
    </div>
  );
};
