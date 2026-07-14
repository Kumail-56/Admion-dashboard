import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Search } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { Breadcrumbs } from './Breadcrumbs';
import { Footer } from './Footer';
import { messages, notifications } from '../../lib/data';
import { Avatar } from '../ui/Avatar';

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);

  const unreadNotifications = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen flex bg-surface-canvas">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          onOpenMobile={() => setMobileOpen(true)}
          onOpenMessages={() => setMessagesOpen(true)}
          unreadNotifications={unreadNotifications}
        />
        <main className="flex-1 px-4 sm:px-6 py-6">
          <Breadcrumbs />
          <Outlet />
        </main>
        <Footer />
      </div>

      {/* Messages drawer */}
      <AnimatePresence>
        {messagesOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMessagesOpen(false)}
              className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-surface-raised border-l border-line flex flex-col"
            >
              <div className="h-16 flex items-center justify-between px-5 border-b border-line shrink-0">
                <div>
                  <h2 className="font-semibold font-display text-ink-primary">Messages</h2>
                  <p className="text-xs text-ink-tertiary">{messages.filter((m) => m.unread).length} unread</p>
                </div>
                <button onClick={() => setMessagesOpen(false)} className="btn-ghost p-2">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-3 border-b border-line">
                <div className="flex items-center gap-2 bg-surface-sunken rounded-xl px-3 py-2">
                  <Search className="w-4 h-4 text-ink-muted" />
                  <input placeholder="Search conversations…" className="flex-1 bg-transparent outline-none text-sm text-ink-primary placeholder:text-ink-muted" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-2">
                {messages.map((m) => (
                  <button
                    key={m.id}
                    className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-surface-sunken transition text-left"
                  >
                    <div className="relative">
                      <Avatar src={m.avatar} name={m.sender} size="md" />
                      {m.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-brand-500 rounded-full ring-2 ring-surface-raised" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-ink-primary truncate">{m.sender}</p>
                        <span className="text-xs text-ink-muted shrink-0">{m.time}</span>
                      </div>
                      <p className="text-sm text-ink-tertiary truncate mt-0.5">{m.preview}</p>
                    </div>
                    {m.unread && <span className="w-2 h-2 bg-brand-500 rounded-full mt-2 shrink-0" />}
                  </button>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
