import React, { useState } from 'react';
import { X, MessageSquare, Check } from 'lucide-react';
import { MenuItem } from '../types';

interface ItemOptionModalProps {
  item: MenuItem | null;
  initialNote?: string;
  onClose: () => void;
  onSave: (item: MenuItem, note: string) => void;
}

const PRESET_NOTES = [
  'ICE로 변경',
  'HOT으로 변경',
  '덜 달게 (당도 낮춤)',
  '샷 추가',
  '디카페인으로 변경',
  '포장 부탁드립니다'
];

export const ItemOptionModal: React.FC<ItemOptionModalProps> = ({
  item,
  initialNote = '',
  onClose,
  onSave,
}) => {
  if (!item) return null;

  const [note, setNote] = useState(initialNote);

  const handleSelectPreset = (preset: string) => {
    if (note.includes(preset)) {
      setNote(note.replace(preset, '').trim());
    } else {
      setNote(note ? `${note}, ${preset}` : preset);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-xl space-y-5 border border-amber-100">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-gray-900 text-base">요청사항 / 옵션 메모</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item Header */}
        <div className="flex items-center gap-3 bg-amber-50 p-3 rounded-2xl border border-amber-100">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="w-12 h-12 rounded-xl object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          <div>
            <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
            <p className="text-amber-700 font-extrabold text-xs">
              {item.price.toLocaleString()}원
            </p>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            자주 쓰는 요청 옵션
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_NOTES.map((preset) => {
              const selected = note.includes(preset);
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  className={`text-xs px-3 py-1.5 rounded-xl font-medium transition-colors ${
                    selected
                      ? 'bg-amber-500 text-white font-bold'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Text Area */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            직접 메모 입력
          </label>
          <textarea
            rows={3}
            placeholder="예: 얼음 적게, 시럽 반만 넣어주세요."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-2xl text-xs sm:text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-xs font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
          >
            취소
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(item, note);
              onClose();
            }}
            className="px-5 py-2.5 text-xs font-bold text-white bg-amber-500 hover:bg-amber-600 rounded-xl shadow-md shadow-amber-500/20 flex items-center gap-1.5 transition-all"
          >
            <Check className="w-4 h-4" />
            저장하기
          </button>
        </div>
      </div>
    </div>
  );
};
