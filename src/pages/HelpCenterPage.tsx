import { useState } from 'react';
import { Search, BookOpen, MessageSquare, Mail, ChevronRight, LifeBuoy, Zap, CreditCard, Users, Settings } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { PageTransition } from '../components/PageTransition';

const categories = [
  { icon: Zap, title: 'Getting Started', desc: 'Set up your account and dashboard', count: 12, color: 'bg-brand-500/10 text-brand-500' },
  { icon: Users, title: 'Account & Users', desc: 'Manage users, roles, and permissions', count: 8, color: 'bg-accent-500/10 text-accent-500' },
  { icon: CreditCard, title: 'Billing & Plans', desc: 'Subscriptions, invoices, and payments', count: 15, color: 'bg-amber-500/10 text-amber-500' },
  { icon: Settings, title: 'Settings', desc: 'Configure your workspace preferences', count: 20, color: 'bg-sky-500/10 text-sky-500' },
];

const faqs = [
  { q: 'How do I invite team members?', a: 'Go to Users → Add User, enter their email, and assign a role. They\'ll receive an invitation email.' },
  { q: 'Can I export my data?', a: 'Yes — most pages have an Export button. You can also generate full reports under Reports → Generate.' },
  { q: 'How do I change my password?', a: 'Navigate to Settings → Security, enter your current password, then set a new one.' },
  { q: 'Is there a dark mode?', a: 'Yes, dark mode is the default. Toggle it from the top bar (sun/moon icon) or Settings → Appearance.' },
  { q: 'How do I set up two-factor authentication?', a: 'Go to Settings → Security and click "Enable" under the 2FA section.' },
];

export default function HelpCenterPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <PageTransition>
      <PageHeader title="Help Center" description="Find answers, browse guides, and get support." breadcrumb={[{ label: 'App' }, { label: 'Help Center' }]} />

      {/* Hero search */}
      <Card padding="lg" className="mb-4 text-center bg-gradient-to-br from-brand-500/5 to-accent-500/5 border-brand-500/20">
        <div className="w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center mx-auto mb-4"><LifeBuoy className="w-7 h-7" /></div>
        <h2 className="text-xl font-bold font-display text-ink-primary">How can we help you?</h2>
        <p className="text-sm text-ink-tertiary mt-1 mb-5">Search our knowledge base or browse categories below</p>
        <div className="relative max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted" />
          <input placeholder="Search for help articles…" className="input pl-11 py-3 text-base" />
        </div>
      </Card>

      {/* Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {categories.map((c) => (
          <button key={c.title} className="card p-5 hover:shadow-raised transition text-left group">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${c.color}`}><c.icon className="w-5 h-5" /></div>
            <h3 className="font-semibold text-ink-primary text-sm">{c.title}</h3>
            <p className="text-xs text-ink-tertiary mt-1">{c.desc}</p>
            <p className="text-xs text-ink-muted mt-3 flex items-center gap-1">{c.count} articles <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition" /></p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* FAQ */}
        <Card className="lg:col-span-2" padding="md">
          <CardHeader title="Frequently Asked Questions" />
          <div className="space-y-2">
            {faqs.map((f, i) => (
              <div key={i} className="border border-line rounded-xl overflow-hidden">
                <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-surface-sunken transition">
                  <span className="text-sm font-medium text-ink-primary">{f.q}</span>
                  <ChevronRight className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${open === i ? 'rotate-90' : ''}`} />
                </button>
                {open === i && (
                  <div className="px-4 pb-4 text-sm text-ink-tertiary">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Contact */}
        <div className="space-y-4">
          <Card padding="md">
            <CardHeader title="Contact Support" />
            <div className="space-y-3">
              {[
                { icon: MessageSquare, label: 'Live Chat', desc: 'Avg. response: 2 min', action: 'Start chat' },
                { icon: Mail, label: 'Email', desc: 'support@nexus.app', action: 'Send email' },
                { icon: BookOpen, label: 'Documentation', desc: 'Full API & guides', action: 'Browse docs' },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-3 p-3 rounded-xl border border-line">
                  <div className="w-10 h-10 rounded-lg bg-surface-sunken flex items-center justify-center text-ink-tertiary"><c.icon className="w-5 h-5" /></div>
                  <div className="flex-1 min-w-0"><p className="text-sm font-medium text-ink-primary">{c.label}</p><p className="text-xs text-ink-tertiary truncate">{c.desc}</p></div>
                  <Button size="sm" variant="secondary">{c.action}</Button>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="md" className="bg-gradient-to-br from-brand-500/5 to-accent-500/5 border-brand-500/20">
            <h3 className="font-semibold font-display text-ink-primary text-sm">Need faster help?</h3>
            <p className="text-xs text-ink-tertiary mt-1 mb-3">Upgrade to Priority Support for 24/7 dedicated assistance.</p>
            <Button size="sm" className="w-full">Upgrade Plan</Button>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
