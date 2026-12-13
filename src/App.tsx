import React, { useState, useEffect, useMemo } from 'react';
import { Navbar } from './components/Navbar';
import { UserHeader } from './components/UserHeader';
import { CategoryFilter } from './components/CategoryFilter';
import { MenuCard } from './components/MenuCard';
import { CartDrawer } from './components/CartDrawer';
import { SessionModal } from './components/SessionModal';
import { SummaryDashboardModal } from './components/SummaryDashboardModal';
import { ItemOptionModal } from './components/ItemOptionModal';
import { INITIAL_MENU_ITEMS } from './data/menuData';
import { MenuItem, OrderItem, Order, OrderSession } from './types';
import { ShoppingBag, Sparkles, Check, Coffee, RefreshCw } from 'lucide-react';

export default function App() {
  // Application States
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [sessions, setSessions] = useState<OrderSession[]>([]);
  const [activeSession, setActiveSession] = useState<OrderSession | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // User Local Storage States
  const [userName, setUserName] = useState<string>(() => localStorage.getItem('snack_app_username') || '');
  const [department, setDepartment] = useState<string>(() => localStorage.getItem('snack_app_dept') || '');
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);

  // Filter & Search States
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('default');

  // Modals & Drawers UI States
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isSessionModalOpen, setIsSessionModalOpen] = useState<boolean>(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState<boolean>(false);
  const [selectedItemForOption, setSelectedItemForOption] = useState<MenuItem | null>(null);

  // Toast / Status Message
  const [toastMessage, setToastMessage] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Sync username and department to LocalStorage
  useEffect(() => {
    localStorage.setItem('snack_app_username', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('snack_app_dept', department);
  }, [department]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  // Fetch Menu
  const loadMenu = async () => {
    try {
      const res = await fetch('/api/menu');
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setMenuItems(json.data);
      }
    } catch (e) {
      console.log('Using default client menu items');
    }
  };

  // Fetch Sessions
  const loadSessions = async () => {
    try {
      const res = await fetch('/api/sessions');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setSessions(json.data);
        if (json.data.length > 0 && !activeSession) {
          setActiveSession(json.data[0]);
        }
      }
    } catch (e) {
      console.error('Error loading sessions', e);
    }
  };

  // Fetch Orders for Active Session
  const loadOrders = async (sessionId: string) => {
    if (!sessionId) return;
    try {
      const res = await fetch(`/api/sessions/${sessionId}/orders`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setOrders(json.data);
      }
    } catch (e) {
      console.error('Error loading orders', e);
    }
  };

  // Initial Data Loading
  useEffect(() => {
    loadMenu();
    loadSessions();
  }, []);

  // Poll or refresh orders when active session changes
  useEffect(() => {
    if (activeSession) {
      loadOrders(activeSession.id);
      const interval = setInterval(() => {
        loadOrders(activeSession.id);
      }, 5000); // 5 sec live sync
      return () => clearInterval(interval);
    }
  }, [activeSession?.id]);

  // Handle Cart Quantity Updating
  const handleUpdateCartQuantity = (item: MenuItem, delta: number, note?: string) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.menuId === item.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + delta;
        if (newQty <= 0) {
          updated.splice(existingIndex, 1);
        } else {
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: newQty,
            note: note !== undefined ? note : updated[existingIndex].note,
          };
        }
        return updated;
      } else if (delta > 0) {
        return [
          ...prev,
          {
            menuId: item.id,
            menuName: item.name,
            price: item.price,
            quantity: delta,
            imageUrl: item.imageUrl,
            note: note || '',
          },
        ];
      }
      return prev;
    });
  };

  const handleUpdateCartQuantityById = (menuId: string, delta: number) => {
    const item = menuItems.find((m) => m.id === menuId);
    if (item) {
      handleUpdateCartQuantity(item, delta);
    }
  };

  const handleRemoveCartItem = (menuId: string) => {
    setCartItems((prev) => prev.filter((i) => i.menuId !== menuId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Submit Order API
  const handleSubmitOrder = async (orderNote: string): Promise<boolean> => {
    if (!activeSession) {
      showToast('선택된 다과 수합 모임이 없습니다.');
      return false;
    }

    try {
      const res = await fetch(`/api/sessions/${activeSession.id}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName,
          department,
          items: cartItems,
          note: orderNote,
        }),
      });

      const json = await res.json();
      if (json.success) {
        showToast('🎉 다과 주문이 성공적으로 수합되었습니다!');
        setCartItems([]);
        loadOrders(activeSession.id);
        return true;
      } else {
        showToast(json.message || '주문 제출에 실패했습니다.');
        return false;
      }
    } catch (e) {
      showToast('서버 통신 중 오류가 발생했습니다.');
      return false;
    }
  };

  // Create Session API
  const handleCreateSession = async (sessionData: Partial<OrderSession>) => {
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sessionData),
      });
      const json = await res.json();
      if (json.success && json.data) {
        showToast('새로운 다과 수합 모임이 개설되었습니다.');
        setSessions((prev) => [json.data, ...prev]);
        setActiveSession(json.data);
      }
    } catch (e) {
      showToast('모임 개설에 실패했습니다.');
    }
  };

  // Delete Order
  const handleDeleteOrder = async (orderId: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, { method: 'DELETE' });
      const json = await res.json();
      if (json.success && activeSession) {
        showToast('주문이 삭제되었습니다.');
        loadOrders(activeSession.id);
      }
    } catch (e) {
      showToast('삭제 중 오류가 발생했습니다.');
    }
  };

  // Reset Session Orders
  const handleResetSessionOrders = async () => {
    if (!activeSession) return;
    if (confirm('현재 모임의 모든 제출된 주문 내역을 초기화하시겠습니까?')) {
      try {
        const res = await fetch(`/api/sessions/${activeSession.id}/reset`, { method: 'POST' });
        const json = await res.json();
        if (json.success) {
          showToast('모든 주문 수합 내역이 초기화되었습니다.');
          loadOrders(activeSession.id);
        }
      } catch (e) {
        showToast('초기화 실패');
      }
    }
  };

  // Copy Invitation Link
  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    showToast('초대 링크가 클립보드에 복사되었습니다.');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Filtered & Sorted Menu Items
  const filteredMenuItems = useMemo(() => {
    return menuItems
      .filter((item) => {
        const matchesCategory =
          activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase().trim());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        if (sortBy === 'name') return a.name.localeCompare(b.name, 'ko');
        return 0; // default order
      });
  }, [menuItems, activeCategory, searchQuery, sortBy]);

  // Total quantity in current user cart
  const cartTotalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const myCartTotalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans pb-24">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
          <Sparkles className="w-4 h-4 text-amber-400" />
          {toastMessage}
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        sessions={sessions}
        activeSession={activeSession}
        orders={orders}
        onSelectSession={(s) => setActiveSession(s)}
        onOpenNewSessionModal={() => setIsSessionModalOpen(true)}
        onOpenSummaryModal={() => setIsSummaryModalOpen(true)}
        cartCount={cartTotalCount}
        onOpenCart={() => setIsCartOpen(true)}
        copied={copiedLink}
        onShareLink={handleShareLink}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* User & Session Information Card */}
        <UserHeader
          userName={userName}
          setUserName={setUserName}
          department={department}
          setDepartment={setDepartment}
          activeSession={activeSession}
          myOrderTotalPrice={myCartTotalPrice}
        />

        {/* Category Filters & Search */}
        <CategoryFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalCount={filteredMenuItems.length}
        />

        {/* Menu Items Grid */}
        {filteredMenuItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8 shadow-2xs">
            <Coffee className="w-12 h-12 text-gray-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-gray-700">검색된 다과 메뉴가 없습니다.</p>
            <p className="text-xs text-gray-400 mt-1">다른 검색어나 카테고리를 선택해보세요.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {filteredMenuItems.map((item) => {
              const cartItem = cartItems.find((c) => c.menuId === item.id);
              const qty = cartItem ? cartItem.quantity : 0;
              const note = cartItem ? cartItem.note : '';

              return (
                <MenuCard
                  key={item.id}
                  item={item}
                  currentQuantity={qty}
                  note={note}
                  onUpdateQuantity={handleUpdateCartQuantity}
                  onOpenOptionModal={(m) => setSelectedItemForOption(m)}
                />
              );
            })}
          </div>
        )}
      </main>

      {/* Floating Bottom Cart Bar (Mobile/Tablet Quick Bar) */}
      {cartTotalCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-40 animate-in slide-in-from-bottom-6">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white p-3.5 rounded-2xl shadow-xl shadow-amber-500/30 flex items-center justify-between font-bold text-sm transition-all active:scale-98 border border-amber-400"
          >
            <div className="flex items-center gap-2">
              <span className="bg-white text-amber-600 w-6 h-6 rounded-full flex items-center justify-center font-black text-xs">
                {cartTotalCount}
              </span>
              <span>선택한 다과 장바구니</span>
            </div>
            <div className="flex items-center gap-2">
              <span>{myCartTotalPrice.toLocaleString()}원</span>
              <ShoppingBag className="w-4 h-4" />
            </div>
          </button>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        userName={userName}
        setUserName={setUserName}
        department={department}
        setDepartment={setDepartment}
        activeSession={activeSession}
        onUpdateCartQuantity={handleUpdateCartQuantityById}
        onRemoveCartItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onSubmitOrder={handleSubmitOrder}
      />

      {/* Create New Session Modal */}
      <SessionModal
        isOpen={isSessionModalOpen}
        onClose={() => setIsSessionModalOpen(false)}
        onCreateSession={handleCreateSession}
      />

      {/* Summary Dashboard Modal */}
      <SummaryDashboardModal
        isOpen={isSummaryModalOpen}
        onClose={() => setIsSummaryModalOpen(false)}
        activeSession={activeSession}
        orders={orders}
        onDeleteOrder={handleDeleteOrder}
        onResetSessionOrders={handleResetSessionOrders}
      />

      {/* Item Option Modal */}
      <ItemOptionModal
        item={selectedItemForOption}
        initialNote={cartItems.find((c) => c.menuId === selectedItemForOption?.id)?.note || ''}
        onClose={() => setSelectedItemForOption(null)}
        onSave={(item, note) => {
          handleUpdateCartQuantity(item, cartItems.find((c) => c.menuId === item.id) ? 0 : 1, note);
          showToast('요청사항이 반영되었습니다.');
        }}
      />
    </div>
  );
}
