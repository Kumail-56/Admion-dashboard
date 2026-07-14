import { Link, useLocation } from 'react-router-dom';
import { routeTitles } from '../../lib/navigation';

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length <= 1) return null;

  const crumbs = segments.map((seg, i) => {
    const path = '/' + segments.slice(0, i + 1).join('/');
    const label = routeTitles[path] || seg.charAt(0).toUpperCase() + seg.slice(1);
    return { path, label, last: i === segments.length - 1 };
  });

  return (
    <nav className="flex items-center gap-1.5 text-sm text-ink-tertiary mb-1">
      {crumbs.map((c, i) => (
        <span key={c.path} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-ink-muted">/</span>}
          {c.last ? (
            <span className="text-ink-secondary font-medium">{c.label}</span>
          ) : (
            <Link to={c.path} className="hover:text-ink-primary transition">{c.label}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
