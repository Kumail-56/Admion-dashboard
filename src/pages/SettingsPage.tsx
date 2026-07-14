import { useState } from 'react';
import { User, Shield, Bell, Globe, Palette, Lock, Save, Moon, Sun } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { useToast } from '../contexts/ToastContext';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { PageTransition } from '../components/PageTransition';
import { cn } from '../lib/utils';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'language', label: 'Language', icon: Globe },
  { id: 'appearance', label: 'Appearance', icon: Palette },
];

export default function SettingsPage() {
  const toast = useToast();
  const { theme, setTheme } = useTheme();
  const { user } = useAuth();
  const [active, setActive] = useState('profile');
  const [notifPrefs, setNotifPrefs] = useState({ email: true, push: true, orders: true, messages: false, reports: true });

  const save = () => toast({ type: 'success', title: 'Settings saved', message: 'Your changes have been saved.' });

  return (
    <PageTransition>
      <PageHeader title="Settings" description="Manage your account preferences and configuration." breadcrumb={[{ label: 'App' }, { label: 'Settings' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Tab nav */}
        <Card padding="sm" className="lg:sticky lg:top-20 h-fit">
          <nav className="space-y-0.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition', active === t.id ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400' : 'text-ink-tertiary hover:bg-surface-sunken hover:text-ink-primary')}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </nav>
        </Card>

        <div className="lg:col-span-3">
          {active === 'profile' && (
            <Card padding="lg">
              <CardHeader title="Profile Settings" subtitle="Update your personal information" />
              <div className="flex items-center gap-4 mb-6">
                <Avatar src={user?.photoURL} name={user?.displayName || 'User'} size="lg" />
                <div>
                  <Button variant="secondary" size="sm">Change Photo</Button>
                  <p className="text-xs text-ink-muted mt-2">JPG, PNG, or GIF. Max 2MB.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="label">Full Name</label><input className="input" defaultValue={user?.displayName || ''} /></div>
                <div><label className="label">Email</label><input className="input" defaultValue={user?.email || ''} disabled /></div>
                <div><label className="label">Role</label><select className="input cursor-pointer"><option>Admin</option><option>Manager</option><option>Editor</option><option>Viewer</option></select></div>
                <div><label className="label">Phone</label><input className="input" placeholder="+1 (555) 000-0000" /></div>
                <div className="sm:col-span-2"><label className="label">Bio</label><textarea className="input min-h-[80px] resize-none" placeholder="Tell us about yourself…" /></div>
              </div>
              <div className="flex justify-end mt-6"><Button icon={<Save className="w-4 h-4" />} onClick={save}>Save Changes</Button></div>
            </Card>
          )}

          {active === 'security' && (
            <Card padding="lg">
              <CardHeader title="Security" subtitle="Manage your password and security settings" />
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div><label className="label">Current Password</label><input type="password" className="input" placeholder="••••••••" /></div>
                  <div />
                  <div><label className="label">New Password</label><input type="password" className="input" placeholder="••••••••" /></div>
                  <div><label className="label">Confirm Password</label><input type="password" className="input" placeholder="••••••••" /></div>
                </div>
                <div className="p-4 rounded-xl bg-surface-sunken flex items-start gap-3">
                  <Lock className="w-5 h-5 text-ink-tertiary mt-0.5 shrink-0" />
                  <div><p className="text-sm font-medium text-ink-primary">Two-Factor Authentication</p><p className="text-xs text-ink-tertiary mt-0.5">Add an extra layer of security to your account.</p></div>
                  <button onClick={() => toast({ type: 'info', title: '2FA', message: '2FA setup would start here.' })} className="btn-secondary px-3 py-1.5 text-xs ml-auto">Enable</button>
                </div>
                <div className="flex justify-end"><Button icon={<Save className="w-4 h-4" />} onClick={save}>Update Password</Button></div>
              </div>
            </Card>
          )}

          {active === 'notifications' && (
            <Card padding="lg">
              <CardHeader title="Notification Preferences" subtitle="Choose what you want to be notified about" />
              <div className="space-y-3">
                {(Object.keys(notifPrefs) as (keyof typeof notifPrefs)[]).map((key) => (
                  <div key={key} className="flex items-center justify-between p-3 rounded-xl border border-line">
                    <div><p className="text-sm font-medium text-ink-primary capitalize">{key} notifications</p><p className="text-xs text-ink-tertiary">Get notified about {key} updates</p></div>
                    <button
                      onClick={() => setNotifPrefs((p) => ({ ...p, [key]: !p[key] }))}
                      className={cn('relative w-11 h-6 rounded-full transition', notifPrefs[key] ? 'bg-brand-500' : 'bg-line-strong')}
                    >
                      <span className={cn('absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform', notifPrefs[key] ? 'translate-x-[22px]' : 'translate-x-0.5')} />
                    </button>
                  </div>
                ))}
                <div className="flex justify-end mt-4"><Button onClick={save}>Save Preferences</Button></div>
              </div>
            </Card>
          )}

          {active === 'language' && (
            <Card padding="lg">
              <CardHeader title="Language & Region" subtitle="Set your preferred language and regional format" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className="label">Language</label><select className="input cursor-pointer"><option>English (US)</option><option>English (UK)</option><option>Deutsch</option><option>Français</option><option>日本語</option><option>中文</option></select></div>
                <div><label className="label">Timezone</label><select className="input cursor-pointer"><option>UTC-08:00 Pacific</option><option>UTC-05:00 Eastern</option><option>UTC+00:00 GMT</option><option>UTC+01:00 CET</option><option>UTC+09:00 JST</option></select></div>
                <div><label className="label">Date Format</label><select className="input cursor-pointer"><option>MM/DD/YYYY</option><option>DD/MM/YYYY</option><option>YYYY-MM-DD</option></select></div>
                <div><label className="label">Currency</label><select className="input cursor-pointer"><option>USD ($)</option><option>EUR (€)</option><option>GBP (£)</option><option>JPY (¥)</option></select></div>
              </div>
              <div className="flex justify-end mt-6"><Button onClick={save}>Save</Button></div>
            </Card>
          )}

          {active === 'appearance' && (
            <Card padding="lg">
              <CardHeader title="Appearance" subtitle="Customize how the dashboard looks" />
              <p className="label">Theme</p>
              <div className="grid grid-cols-2 gap-3 max-w-md">
                <button onClick={() => setTheme('light')} className={cn('p-4 rounded-xl border-2 transition text-left', theme === 'light' ? 'border-brand-500 bg-brand-500/5' : 'border-line hover:border-line-strong')}>
                  <div className="flex items-center gap-2 mb-3"><Sun className="w-4 h-4 text-amber-500" /><span className="text-sm font-medium text-ink-primary">Light</span></div>
                  <div className="h-16 rounded-lg bg-gray-100 border border-gray-200 p-2"><div className="h-2 w-12 bg-gray-300 rounded mb-1.5" /><div className="h-2 w-20 bg-gray-200 rounded" /></div>
                </button>
                <button onClick={() => setTheme('dark')} className={cn('p-4 rounded-xl border-2 transition text-left', theme === 'dark' ? 'border-brand-500 bg-brand-500/5' : 'border-line hover:border-line-strong')}>
                  <div className="flex items-center gap-2 mb-3"><Moon className="w-4 h-4 text-brand-400" /><span className="text-sm font-medium text-ink-primary">Dark</span></div>
                  <div className="h-16 rounded-lg bg-slate-900 border border-slate-700 p-2"><div className="h-2 w-12 bg-slate-600 rounded mb-1.5" /><div className="h-2 w-20 bg-slate-700 rounded" /></div>
                </button>
              </div>
              <div className="mt-6"><p className="label">Sidebar</p><select className="input cursor-pointer max-w-xs"><option>Expanded (default)</option><option>Collapsed</option><option>Auto-collapse on mobile</option></select></div>
            </Card>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
