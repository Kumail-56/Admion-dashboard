import type { ReactNode } from 'react';
import {
  LayoutDashboard, BarChart3, Users, Package, ShoppingCart, FileText,
  MessageSquare, Bell, Calendar, CheckSquare, FileBarChart, Settings, User, HelpCircle,
} from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  icon: ReactNode;
  group: 'main' | 'manage' | 'system';
  badge?: number;
}

const icon = (C: typeof LayoutDashboard) => <C className="w-[18px] h-[18px]" />;

export const navItems: NavItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: icon(LayoutDashboard), group: 'main' },
  { label: 'Analytics', to: '/analytics', icon: icon(BarChart3), group: 'main' },
  { label: 'Users', to: '/users', icon: icon(Users), group: 'manage' },
  { label: 'Products', to: '/products', icon: icon(Package), group: 'manage' },
  { label: 'Orders', to: '/orders', icon: icon(ShoppingCart), group: 'manage' },
  { label: 'Invoices', to: '/invoices', icon: icon(FileText), group: 'manage' },
  { label: 'Messages', to: '/messages', icon: icon(MessageSquare), group: 'manage', badge: 2 },
  { label: 'Notifications', to: '/notifications', icon: icon(Bell), group: 'manage', badge: 3 },
  { label: 'Calendar', to: '/calendar', icon: icon(Calendar), group: 'manage' },
  { label: 'Tasks', to: '/tasks', icon: icon(CheckSquare), group: 'manage' },
  { label: 'Reports', to: '/reports', icon: icon(FileBarChart), group: 'system' },
  { label: 'Settings', to: '/settings', icon: icon(Settings), group: 'system' },
  { label: 'Profile', to: '/profile', icon: icon(User), group: 'system' },
  { label: 'Help Center', to: '/help', icon: icon(HelpCircle), group: 'system' },
];

export const navGroups: { id: NavItem['group']; label: string }[] = [
  { id: 'main', label: 'Overview' },
  { id: 'manage', label: 'Management' },
  { id: 'system', label: 'System' },
];

export const routeTitles: Record<string, string> = Object.fromEntries(
  navItems.map((n) => [n.to, n.label]),
);
