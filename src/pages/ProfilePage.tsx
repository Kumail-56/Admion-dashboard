import { Mail, Calendar, MapPin, Briefcase, Edit, LogOut, Shield, Bell, Activity } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Card, CardHeader } from '../components/ui/Card';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/Badge';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { PageTransition } from '../components/PageTransition';
import { activity } from '../lib/data';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const name = user?.displayName || 'Demo User';
  const email = user?.email || 'demo@nexus.app';

  return (
    <PageTransition>
      <PageHeader title="Profile" description="View and manage your personal account." breadcrumb={[{ label: 'App' }, { label: 'Profile' }]} />

      {/* Profile header */}
      <Card padding="lg" className="mb-4 overflow-hidden">
        <div className="h-24 -mx-6 -mt-5 mb-4 bg-gradient-to-r from-brand-500 via-brand-600 to-accent-600 rounded-t-2xl" />
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
          <div className="relative">
            <Avatar src={user?.photoURL} name={name} size="lg" ring />
          </div>
          <div className="flex-1 sm:pb-1">
            <h2 className="text-xl font-bold font-display text-ink-primary">{name}</h2>
            <p className="text-sm text-ink-tertiary">{email}</p>
          </div>
          <div className="flex items-center gap-2 sm:pb-1">
            <Button variant="secondary" size="sm" icon={<Edit className="w-3.5 h-3.5" />} onClick={() => toast({ type: 'info', title: 'Edit profile', message: 'Edit form would open here.' })}>Edit</Button>
            <Button variant="secondary" size="sm" icon={<LogOut className="w-3.5 h-3.5" />} onClick={logout}>Sign out</Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Info */}
        <Card padding="md">
          <CardHeader title="Account Information" />
          <div className="space-y-4">
            {[
              { icon: Mail, label: 'Email', value: email },
              { icon: Briefcase, label: 'Role', value: 'Administrator' },
              { icon: MapPin, label: 'Location', value: 'San Francisco, US' },
              { icon: Calendar, label: 'Member since', value: 'January 2024' },
              { icon: Activity, label: 'Last login', value: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) },
            ].map((f) => (
              <div key={f.label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-surface-sunken flex items-center justify-center text-ink-tertiary shrink-0"><f.icon className="w-4 h-4" /></div>
                <div className="min-w-0"><p className="text-xs text-ink-muted">{f.label}</p><p className="text-sm font-medium text-ink-primary truncate">{f.value}</p></div>
              </div>
            ))}
          </div>
        </Card>

        {/* Stats */}
        <Card padding="md">
          <CardHeader title="Account Stats" />
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Orders', value: '142' },
              { label: 'Tasks Done', value: '38' },
              { label: 'Reports', value: '12' },
              { label: 'Login Streak', value: '24 days' },
            ].map((s) => (
              <div key={s.label} className="p-3 rounded-xl bg-surface-sunken"><p className="text-xs text-ink-muted">{s.label}</p><p className="text-lg font-bold font-display text-ink-primary mt-1">{s.value}</p></div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-line space-y-2">
            <div className="flex items-center justify-between text-sm"><span className="text-ink-tertiary">Account status</span><StatusBadge status="Active" /></div>
            <div className="flex items-center justify-between text-sm"><span className="text-ink-tertiary">2FA enabled</span><span className="text-ink-secondary">No</span></div>
            <div className="flex items-center justify-between text-sm"><span className="text-ink-tertiary">Plan</span><span className="font-medium text-ink-primary">Pro</span></div>
          </div>
        </Card>

        {/* Recent activity */}
        <Card padding="md">
          <CardHeader title="Recent Activity" />
          <div className="space-y-3">
            {activity.slice(0, 6).map((a) => (
              <div key={a.id} className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-brand-500 mt-1.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink-secondary"><span className="font-medium text-ink-primary">{a.actor}</span> {a.action} {a.target}</p>
                  <p className="text-xs text-ink-muted mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick settings */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
        {[
          { icon: Shield, label: 'Security', desc: 'Password & 2FA', to: '/settings' },
          { icon: Bell, label: 'Notifications', desc: 'Manage alerts', to: '/settings' },
          { icon: Edit, label: 'Edit Profile', desc: 'Update info', to: '/settings' },
        ].map((q) => (
          <button key={q.label} className="card p-4 flex items-center gap-3 hover:shadow-raised transition text-left">
            <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center"><q.icon className="w-5 h-5" /></div>
            <div><p className="text-sm font-semibold text-ink-primary">{q.label}</p><p className="text-xs text-ink-tertiary">{q.desc}</p></div>
          </button>
        ))}
      </div>
    </PageTransition>
  );
}
