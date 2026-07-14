import { useState } from 'react';
import { Search, Send, Paperclip, Phone, Video } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Avatar } from '../components/ui/Avatar';
import { EmptyState } from '../components/ui/EmptyState';
import { useToast } from '../contexts/ToastContext';
import { PageTransition } from '../components/PageTransition';
import { messages } from '../lib/data';
import { cn } from '../lib/utils';

export default function MessagesPage() {
  const toast = useToast();
  const [activeId, setActiveId] = useState(messages[0]?.id || null);
  const [draft, setDraft] = useState('');
  const active = messages.find((m) => m.id === activeId);

  const handleSend = () => {
    if (!draft.trim() || !active) return;
    toast({ type: 'success', title: 'Message sent', message: `Sent to ${active.sender}.` });
    setDraft('');
  };

  return (
    <PageTransition>
      <PageHeader title="Messages" description="Chat with your team and customers in real time." breadcrumb={[{ label: 'App' }, { label: 'Messages' }]} />

      <div className="card overflow-hidden h-[calc(100vh-220px)] min-h-[480px] flex">
        {/* Conversation list */}
        <div className="w-full sm:w-80 border-r border-line flex flex-col">
          <div className="p-3 border-b border-line">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input placeholder="Search conversations…" className="input pl-9" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {messages.map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveId(m.id)}
                className={cn(
                  'w-full flex items-start gap-3 p-3 border-b border-line text-left transition',
                  activeId === m.id ? 'bg-brand-500/5' : 'hover:bg-surface-sunken',
                )}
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
        </div>

        {/* Chat panel */}
        <div className="hidden sm:flex flex-1 flex-col">
          {active ? (
            <>
              <div className="h-16 flex items-center justify-between px-5 border-b border-line shrink-0">
                <div className="flex items-center gap-3">
                  <Avatar src={active.avatar} name={active.sender} size="sm" />
                  <div>
                    <p className="font-semibold text-ink-primary">{active.sender}</p>
                    <p className="text-xs text-ink-tertiary">{active.online ? 'Online' : 'Offline'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="btn-ghost p-2" title="Call"><Phone className="w-4 h-4" /></button>
                  <button className="btn-ghost p-2" title="Video"><Video className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-surface-sunken/30">
                <div className="flex items-end gap-2">
                  <Avatar src={active.avatar} name={active.sender} size="sm" />
                  <div className="bg-surface-raised border border-line rounded-2xl rounded-bl-md px-4 py-2.5 max-w-[70%]">
                    <p className="text-sm text-ink-primary">{active.preview}</p>
                  </div>
                </div>
                <div className="flex items-end gap-2 flex-row-reverse">
                  <div className="bg-brand-600 text-white rounded-2xl rounded-br-md px-4 py-2.5 max-w-[70%]">
                    <p className="text-sm">Sure! I'll take a look and get back to you by end of day.</p>
                  </div>
                </div>
                <div className="flex items-end gap-2">
                  <Avatar src={active.avatar} name={active.sender} size="sm" />
                  <div className="bg-surface-raised border border-line rounded-2xl rounded-bl-md px-4 py-2.5 max-w-[70%]">
                    <p className="text-sm text-ink-primary">Perfect, thanks! 🙌</p>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-line">
                <div className="flex items-center gap-2 bg-surface-sunken rounded-xl px-3 py-2">
                  <button className="text-ink-tertiary hover:text-ink-primary transition"><Paperclip className="w-5 h-5" /></button>
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message…"
                    className="flex-1 bg-transparent outline-none text-sm text-ink-primary placeholder:text-ink-muted"
                  />
                  <button onClick={handleSend} className="btn-primary p-2.5"><Send className="w-4 h-4" /></button>
                </div>
              </div>
            </>
          ) : (
            <EmptyState icon={<Search className="w-7 h-7" />} title="Select a conversation" description="Choose a conversation from the list to start chatting." />
          )}
        </div>
      </div>
    </PageTransition>
  );
}
