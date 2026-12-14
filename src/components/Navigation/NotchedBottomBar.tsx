import React from 'react';
import {
  ChefHat,
  PhoneCall,
  CheckCircle2,
  ArrowLeft,
  Building2,
  CreditCard,
  Plus,
  MessageCircle,
  Package,
  Utensils,
  QrCode,
  Settings,
  Receipt
} from 'lucide-react';

export interface KitchenNotchedBarProps {
  variant: 'kitchen';
  activeOrdersCount: number;
  waiterCallsCount: number;
  completedOrdersCount: number;
  isTestingChime?: boolean;
  onTestChime: () => void;
  onFilterActive?: () => void;
  onFilterServed?: () => void;
  onOpenCalls?: () => void;
  onBackToMenu: () => void;
  currentFilter?: 'all' | 'active' | 'served' | 'calls';
}

export interface KitchenDashboardNotchedBarProps {
  variant: 'kitchen_dashboard';
  activeTab: 'kds' | 'menu' | 'inventory' | 'expenses' | 'archive' | 'tables' | 'settings' | 'plan' | 'crm';
  onTabChange: (tab: 'kds' | 'menu' | 'inventory' | 'expenses' | 'archive' | 'tables' | 'settings' | 'plan' | 'crm') => void;
  activeOrdersCount: number;
  waiterCallsCount: number;
  totalDishesCount: number;
  totalTablesCount: number;
  isTestingChime?: boolean;
  onTestChime: () => void;
  isVendor?: boolean;
}

export interface SuperAdminNotchedBarProps {
  variant: 'super_admin';
  activeTab: 'restaurants' | 'plans' | 'settings' | 'hardware';
  onTabChange: (tab: 'restaurants' | 'plans' | 'settings' | 'hardware') => void;
  onOpenOnboardModal: () => void;
  totalRestaurants: number;
  hasPlanChanges?: boolean;
  onLockSession?: () => void;
  onExitHQ?: () => void;
}

export type NotchedBottomBarProps =
  | KitchenNotchedBarProps
  | KitchenDashboardNotchedBarProps
  | SuperAdminNotchedBarProps;

interface NavTabItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick?: () => void;
  badge?: number | string;
  badgeClass?: string;
  dot?: boolean;
  title?: string;
}

export const NotchedBottomBar: React.FC<NotchedBottomBarProps> = (props) => {
  let items: NavTabItem[] = [];

  if (props.variant === 'kitchen_dashboard') {
    items = [
      {
        key: 'kds',
        label: 'Kitchen',
        icon: <ChefHat className="w-5 h-5" />,
        active: props.activeTab === 'kds',
        onClick: () => props.onTabChange('kds'),
        badge: props.activeOrdersCount > 0 ? props.activeOrdersCount : undefined,
        badgeClass: 'bg-amber-500 text-stone-950',
      },
      {
        key: 'menu',
        label: 'Dishes',
        icon: <Utensils className="w-5 h-5" />,
        active: props.activeTab === 'menu',
        onClick: () => props.onTabChange('menu'),
        badge: props.totalDishesCount > 0 ? props.totalDishesCount : undefined,
        badgeClass: 'bg-neutral-700 text-amber-300',
      },
      {
        key: 'archive',
        label: 'Sales',
        icon: <Receipt className="w-5 h-5" />,
        active: props.activeTab === 'archive',
        onClick: () => props.onTabChange('archive'),
        title: 'Sales & Daily Ledger',
      },
      {
        key: 'tables',
        label: props.isVendor ? 'QR Code' : 'Tables',
        icon: <QrCode className="w-5 h-5" />,
        active: props.activeTab === 'tables',
        onClick: () => props.onTabChange('tables'),
        badge: props.totalTablesCount > 0 ? props.totalTablesCount : undefined,
        badgeClass: 'bg-neutral-700 text-amber-300',
      },
      {
        key: 'settings',
        label: 'Settings',
        icon: <Settings className="w-5 h-5" />,
        active: props.activeTab === 'settings',
        onClick: () => props.onTabChange('settings'),
        title: 'Settings & Shift Closeout',
      },
    ];
  } else if (props.variant === 'kitchen') {
    items = [
      {
        key: 'active',
        label: 'Tickets',
        icon: <ChefHat className="w-5 h-5" />,
        active: props.currentFilter === 'active' || !props.currentFilter || props.currentFilter === 'all',
        onClick: props.onFilterActive,
        badge: props.activeOrdersCount > 0 ? props.activeOrdersCount : undefined,
        badgeClass: 'bg-amber-500 text-stone-950',
      },
      {
        key: 'calls',
        label: 'Calls',
        icon: <PhoneCall className={`w-5 h-5 ${props.waiterCallsCount > 0 ? 'text-amber-400' : ''}`} />,
        active: props.currentFilter === 'calls',
        onClick: props.onOpenCalls,
        badge: props.waiterCallsCount > 0 ? props.waiterCallsCount : undefined,
        badgeClass: 'bg-red-500 text-white',
      },
      {
        key: 'served',
        label: 'Served',
        icon: <CheckCircle2 className="w-5 h-5" />,
        active: props.currentFilter === 'served',
        onClick: props.onFilterServed,
        badge: props.completedOrdersCount > 0 ? props.completedOrdersCount : undefined,
        badgeClass: 'bg-emerald-500 text-stone-950',
      },
      {
        key: 'menu',
        label: 'Menu',
        icon: <ArrowLeft className="w-5 h-5" />,
        active: false,
        onClick: props.onBackToMenu,
        title: 'Return to Flipbook Menu',
      },
    ];
  } else {
    items = [
      {
        key: 'restaurants',
        label: 'Tenants',
        icon: <Building2 className="w-5 h-5" />,
        active: props.activeTab === 'restaurants',
        onClick: () => props.onTabChange('restaurants'),
        badge: props.totalRestaurants > 0 ? props.totalRestaurants : undefined,
        badgeClass: 'bg-amber-500 text-stone-950',
      },
      {
        key: 'plans',
        label: 'Plans',
        icon: <CreditCard className="w-5 h-5" />,
        active: props.activeTab === 'plans',
        onClick: () => props.onTabChange('plans'),
        dot: props.hasPlanChanges,
      },
      {
        key: 'onboard',
        label: 'Onboard',
        icon: <Plus className="w-5 h-5" />,
        active: false,
        onClick: props.onOpenOnboardModal,
        title: 'Onboard New Restaurant Tenant',
      },
      {
        key: 'settings',
        label: 'WhatsApp',
        icon: <MessageCircle className="w-5 h-5" />,
        active: props.activeTab === 'settings',
        onClick: () => props.onTabChange('settings'),
      },
      {
        key: 'hardware',
        label: 'Hardware',
        icon: <Package className="w-5 h-5" />,
        active: props.activeTab === 'hardware',
        onClick: () => props.onTabChange('hardware'),
      },
    ];
  }

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-neutral-950/95 backdrop-blur-xl border-t border-neutral-800/90 pb-[env(safe-area-inset-bottom,0px)] select-none no-print"
    >
      <div
        className={`grid ${items.length === 4 ? 'grid-cols-4' : 'grid-cols-5'} h-14 max-w-lg mx-auto px-1`}
      >
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={item.onClick}
            title={item.title}
            className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer active:scale-95 ${
              item.active ? 'text-amber-400 font-bold' : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            {/* Subtle top active bar */}
            {item.active && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-0.5 rounded-full bg-amber-400" />
            )}

            <div className="relative">
              {item.icon}
              {item.badge !== undefined && (
                <span
                  className={`absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 flex items-center justify-center text-[9px] font-mono font-black rounded-full border border-neutral-950 leading-none ${
                    item.badgeClass || 'bg-amber-500 text-stone-950'
                  }`}
                >
                  {item.badge}
                </span>
              )}
              {item.dot && (
                <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              )}
            </div>

            <span className="text-[10px] tracking-tight leading-none">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
