import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu, Search, Bell, MessageSquare, Sun, Moon, ChevronDown, LogOut, Settings, User as UserIcon, Command,
} from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { navItems } from '../../lib/navigation';
import { Avatar } from '../ui/Avatar';
import { cn } from '../../lib/utils';

interface TopbarProps {
  onOpenMobile: () => void;
  onOpenMessages: () => void;
  unreadNotifications: number;
}

export function Topbar({ onOpenMobile, onOpenMessages, unreadNotifications }: TopbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const searchResults = searchQuery
    ? navItems.filter((n) => n.label.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-30 h-16 bg-surface-canvas/80 backdrop-blur-xl border-b border-line flex items-center gap-3 px-4 sm:px-6">
      {/* Mobile menu */}
      <button onClick={onOpenMobile} className="lg:hidden btn-ghost p-2">
        <Menu className="w-5 h-5" />
      </button>

      {/* Search */}
      <div ref={searchRef} className="relative flex-1 max-w-md">
        <button
          onClick={() => setSearchOpen(true)}
          className="w-full flex items-center gap-2.5 bg-surface-sunken border border-line rounded-xl px-3.5 py-2 text-sm text-ink-muted hover:border-line-strong transition"
        >
          <Search className="w-4 h-4" />
          <span className="flex-1 text-left">Search…</span>
          <kbd className="hidden sm:flex items-center gap-0.5 text-[10px] font-medium text-ink-muted bg-surface-raised border border-line rounded px-1.5 py-0.5">
            <Command className="w-3 h-3" />K
          </kbd>
        </button>
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute top-full left-0 right-0 mt-2 card-raised p-2 shadow-pop z-50"
            >
              <div className="flex items-center gap-2 px-3 py-2 border-b border-line mb-2">
                <Search className="w-4 h-4 text-ink-muted" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pages…"
                  className="flex-1 bg-transparent outline-none text-sm text-ink-primary placeholder:text-ink-muted"
                />
              </div>
              <div className="max-h-64 overflow-y-auto">
                {searchResults.length === 0 && searchQuery && (
                  <p className="px-3 py-4 text-sm text-ink-tertiary text-center">No results for “{searchQuery}”</p>
                )}
                {searchResults.map((r) => (
                  <button
                    key={r.to}
                    onClick={() => { navigate(r.to); setSearchOpen(false); setSearchQuery(''); }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-ink-secondary hover:bg-surface-sunken transition"
                  >
                    <span className="text-ink-muted">{r.icon}</span>
                    {r.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-1 ml-auto">
        {/* Theme toggle */}
        <button onClick={toggleTheme} className="btn-ghost p-2.5" aria-label="Toggle theme">
          <AnimatePresence mode="wait">
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="block"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.span>
          </AnimatePresence>
        </button>

        {/* Messages */}
        <button onClick={onOpenMessages} className="btn-ghost p-2.5 relative" aria-label="Messages">
          <MessageSquare className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-500 rounded-full ring-2 ring-surface-canvas" />
        </button>

        {/* Notifications */}
        <button onClick={() => navigate('/notifications')} className="btn-ghost p-2.5 relative" aria-label="Notifications">
          <Bell className="w-5 h-5" />
          {unreadNotifications > 0 && (
            <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 text-[10px] font-bold bg-brand-500 text-white rounded-full flex items-center justify-center ring-2 ring-surface-canvas">
              {unreadNotifications}
            </span>
          )}
        </button>

        {/* User menu */}
        <div ref={menuRef} className="relative ml-1">
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-xl pl-1.5 pr-2 py-1.5 hover:bg-surface-sunken transition"
          >
            <Avatar src={user?.photoURL} name={user?.displayName || 'User'} size="sm" />
            <span className="hidden sm:block text-sm font-medium text-ink-primary max-w-[120px] truncate">
              {user?.displayName || 'User'}
            </span>
            <ChevronDown className={cn('hidden sm:block w-4 h-4 text-ink-muted transition-transform', menuOpen && 'rotate-180')} />
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute right-0 top-full mt-2 w-56 card-raised p-2 shadow-pop z-50"
              >
                <div className="px-3 py-2.5 border-b border-line mb-1">
                  <p className="text-sm font-semibold text-ink-primary truncate">{user?.displayName || 'User'}</p>
                  <p className="text-xs text-ink-tertiary truncate">{user?.email}</p>
                </div>
                {[
                  { icon: <UserIcon className="w-4 h-4" />, label: 'Profile', to: '/profile' },
                  { icon: <Settings className="w-4 h-4" />, label: 'Settings', to: '/settings' },
                ].map((item) => (
                  <button
                    key={item.to}
                    onClick={() => { navigate(item.to); setMenuOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-ink-secondary hover:bg-surface-sunken transition"
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
                <div className="border-t border-line mt-1 pt-1">
                  <button
                    onClick={() => logout()}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-rose-500 hover:bg-rose-500/10 transition"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
