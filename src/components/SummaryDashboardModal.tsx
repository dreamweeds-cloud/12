import React, { useState } from 'react';
import { X, FileSpreadsheet, Copy, Download, Check, Trash2, Users, AlertCircle, ShoppingBag, MessageSquare } from 'lucide-react';
import { Order, OrderSession, AggregatedItem } from '../types';

interface SummaryDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSession: OrderSession | null;
  orders: Order[];
  onDeleteOrder: (orderId: string) => Promise<void>;
  onResetSessionOrders: () => Promise<void>;
}

export const SummaryDashboardModal: React.FC<SummaryDashboardModalProps> = ({
  isOpen,
  onClose,
  activeSession,
  orders,
  onDeleteOrder,
  onResetSessionOrders,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'aggregate' | 'individual' | 'export'>('aggregate');
  const [copied, setCopied] = useState(false);

  // Compute Aggregated Items
  const aggregatedMap: Record<string, AggregatedItem> = {};

  orders.forEach((ord) => {
    ord.items.forEach((item) => {
      if (!aggregatedMap[item.menuId]) {
        aggregatedMap[item.menuId] = {
          menuId: item.menuId,
          menuName: item.menuName,
          price: item.price,
          totalQuantity: 0,
          totalPrice: 0,
          imageUrl: item.imageUrl,
          orderedBy: [],
        };
      }
      aggregatedMap[item.menuId].totalQuantity += item.quantity;
      aggregatedMap[item.menuId].totalPrice += item.price * item.quantity;
      aggregatedMap[item.menuId].orderedBy.push({
        userName: ord.userName,
        department: ord.department,
        quantity: item.quantity,
        note: item.note,
      });
    });
  });

  const aggregatedList = Object.values(aggregatedMap).sort(
    (a, b) => b.totalQuantity - a.totalQuantity
  );

  const totalAmount = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const totalItemCount = aggregatedList.reduce((sum, i) => sum + i.totalQuantity, 0);

  // Generate KakaoTalk / Text Format
  const generateFormattedText = () => {
    let text = `[${activeSession?.title || '다과 주문 수합'}]\n`;
    text += `- 총 주문 인원: ${orders.length}명\n`;
    text += `- 총 주문 금액: ${totalAmount.toLocaleString()}원\n`;
    text += `- 총 다과 수량: ${totalItemCount}개\n\n`;

    text += `■ 메뉴별 총 집계 (주문용):\n`;
    aggregatedList.forEach((item, idx) => {
      text += `${idx + 1}. ${item.menuName} x ${item.totalQuantity}개 (${item.totalPrice.toLocaleString()}원)\n`;
    });

    text += `\n■ 주문자별 세부 내역:\n`;
    orders.forEach((ord) => {
      const itemsStr = ord.items.map((i) => `${i.menuName}(${i.quantity})`).join(', ');
      text += `- ${ord.userName}${ord.department ? ` (${ord.department})` : ''}: ${itemsStr} [${ord.totalPrice.toLocaleString()}원]\n`;
    });

    return text;
  };

  const handleCopyText = () => {
    const text = generateFormattedText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCSV = () => {
    let csvContent = '\uFEFF'; // UTF-8 BOM for Excel in Korean
    csvContent += '순번,메뉴명,단가,총 수량,총 금액,주문자 목록\n';

    aggregatedList.forEach((item, idx) => {
      const orderersStr = item.orderedBy
        .map((o) => `${o.userName}(${o.quantity}개)`)
        .join(' / ');
      csvContent += `${idx + 1},"${item.menuName}",${item.price},${item.totalQuantity},${item.totalPrice},"${orderersStr}"\n`;
    });

    csvContent += `\n,,총합계,${totalItemCount},${totalAmount},\n\n`;
    csvContent += '주문자,부서,주문내역,금액,비고\n';

    orders.forEach((ord) => {
      const itemsStr = ord.items.map((i) => `${i.menuName} x${i.quantity}`).join('; ');
      csvContent += `"${ord.userName}","${ord.department || ''}","${itemsStr}",${ord.totalPrice},"${ord.note || ''}"\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${activeSession?.title || '다과수합'}_집계표.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] shadow-2xl flex flex-col overflow-hidden border border-amber-100">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 bg-amber-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 bg-amber-500 text-white rounded-2xl shadow-xs">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-gray-900 text-base sm:text-lg">
                다과 주문 수합 현황표
              </h2>
              <p className="text-xs text-amber-800 font-medium">
                {activeSession?.title} ({orders.length}명 참여)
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

        {/* Total Summary Cards Banner */}
        <div className="grid grid-cols-3 gap-2 p-3 sm:p-4 bg-gray-50 border-b border-gray-100">
          <div className="bg-white p-3 rounded-2xl border border-gray-200/80 shadow-2xs">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              참여 인원
            </span>
            <span className="text-base sm:text-lg font-black text-gray-900">
              {orders.length}명
            </span>
          </div>

          <div className="bg-white p-3 rounded-2xl border border-gray-200/80 shadow-2xs">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              총 다과 수량
            </span>
            <span className="text-base sm:text-lg font-black text-amber-600">
              {totalItemCount}개
            </span>
          </div>

          <div className="bg-white p-3 rounded-2xl border border-gray-200/80 shadow-2xs">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              총 수합 금액
            </span>
            <span className="text-base sm:text-lg font-black text-gray-900">
              {totalAmount.toLocaleString()}원
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-gray-200 px-4 pt-2 bg-white">
          <button
            onClick={() => setActiveTab('aggregate')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'aggregate'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            메뉴별 총 수량 집계 ({aggregatedList.length}종류)
          </button>
          <button
            onClick={() => setActiveTab('individual')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'individual'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            주문자별 내역 ({orders.length}명)
          </button>
          <button
            onClick={() => setActiveTab('export')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeTab === 'export'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            내보내기 & 공유
          </button>
        </div>

        {/* Tab Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {activeTab === 'aggregate' && (
            <div className="space-y-3">
              {aggregatedList.length === 0 ? (
                <div className="text-center py-12 text-gray-400 text-xs">
                  제출된 주문이 없습니다.
                </div>
              ) : (
                <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden bg-white">
                  {aggregatedList.map((item, idx) => (
                    <div
                      key={item.menuId}
                      className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-amber-50/20 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-6 h-6 rounded-lg bg-gray-100 text-gray-600 font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        {item.imageUrl && (
                          <img
                            src={item.imageUrl}
                            alt={item.menuName}
                            className="w-10 h-10 rounded-xl object-cover shrink-0"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        )}
                        <div className="min-w-0">
                          <h4 className="font-bold text-gray-900 text-sm truncate">
                            {item.menuName}
                          </h4>
                          <p className="text-xs text-gray-500">
                            주문자:{' '}
                            <span className="font-semibold text-gray-700">
                              {item.orderedBy
                                .map((o) => `${o.userName}(${o.quantity})`)
                                .join(', ')}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0">
                        <div className="text-right">
                          <span className="inline-block px-2.5 py-1 bg-amber-100 text-amber-900 font-extrabold text-xs rounded-lg mr-2">
                            총 {item.totalQuantity}개
                          </span>
                          <span className="font-black text-gray-900 text-sm">
                            {item.totalPrice.toLocaleString()}원
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'individual' && (
            <div className="space-y-3">
              {orders.length === 0 ? (
                <div className="text-center py-12 text-gray-400 text-xs">
                  제출된 주문이 없습니다.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-4 bg-white rounded-2xl border border-gray-200 shadow-2xs space-y-2.5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                          <div>
                            <span className="font-black text-gray-900 text-sm">
                              {ord.userName}
                            </span>
                            {ord.department && (
                              <span className="text-xs text-gray-500 ml-1">
                                ({ord.department})
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => onDeleteOrder(ord.id)}
                            className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                            title="주문 취소/삭제"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <ul className="mt-2 space-y-1">
                          {ord.items.map((item, i) => (
                            <li
                              key={i}
                              className="text-xs text-gray-700 flex items-center justify-between"
                            >
                              <span className="truncate">
                                • {item.menuName} x {item.quantity}
                              </span>
                              <span className="font-semibold text-amber-800 shrink-0 ml-2">
                                {(item.price * item.quantity).toLocaleString()}원
                              </span>
                            </li>
                          ))}
                        </ul>

                        {ord.note && (
                          <div className="mt-2 text-[11px] text-amber-800 bg-amber-50 p-1.5 rounded-lg border border-amber-100 flex items-center gap-1">
                            <MessageSquare className="w-3 h-3 text-amber-500 shrink-0" />
                            <span>{ord.note}</span>
                          </div>
                        )}
                      </div>

                      <div className="border-t border-gray-100 pt-2 flex items-center justify-between text-xs">
                        <span className="text-gray-400 text-[10px]">
                          {new Date(ord.createdAt).toLocaleTimeString('ko-KR', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        <span className="font-black text-amber-600">
                          합계: {ord.totalPrice.toLocaleString()}원
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'export' && (
            <div className="space-y-4">
              {/* Text Format Box */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-700">
                    메신저 / 카카오톡 전송용 서식
                  </label>
                  <button
                    onClick={handleCopyText}
                    className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-xs transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        복사 완료!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        텍스트 전체 복사
                      </>
                    )}
                  </button>
                </div>

                <textarea
                  readOnly
                  rows={8}
                  value={generateFormattedText()}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-2xl text-xs font-mono text-gray-800 focus:outline-none"
                />
              </div>

              {/* CSV Download Action */}
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-amber-900 text-xs sm:text-sm">
                    엑셀(CSV) 집계표 다운로드
                  </h4>
                  <p className="text-[11px] text-amber-700">
                    회계 / 구매 부서 제출을 위한 CSV 파일 저장
                  </p>
                </div>
                <button
                  onClick={handleDownloadCSV}
                  className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md transition-colors shrink-0"
                >
                  <Download className="w-4 h-4" />
                  CSV 다운로드
                </button>
              </div>

              {/* Admin Reset Session */}
              {orders.length > 0 && (
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    새 다과 주문을 새로 받으려면 초기화할 수 있습니다.
                  </span>
                  <button
                    onClick={onResetSessionOrders}
                    className="px-3 py-1.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    수합 전체 초기화
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs rounded-xl transition-colors"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
