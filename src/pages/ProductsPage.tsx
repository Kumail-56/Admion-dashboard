import { useMemo, useState } from 'react';
import { Search, Plus, Star, Package } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { StatusBadge } from '../components/ui/Badge';
import { useToast } from '../contexts/ToastContext';
import { PageTransition } from '../components/PageTransition';
import { products as seedProducts, type Product } from '../lib/data';
import { formatCurrency, cn } from '../lib/utils';

const categories = ['All', 'Audio', 'Accessories', 'Wearables', 'Gaming', 'Home', 'Lifestyle'];
const sortOptions = [
  { label: 'Name (A–Z)', value: 'name-asc' },
  { label: 'Name (Z–A)', value: 'name-desc' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating-desc' },
];

export default function ProductsPage() {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('name-asc');

  const filtered = useMemo(() => {
    let result = seedProducts.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCat = category === 'All' || p.category === category;
      return matchesSearch && matchesCat;
    });
    const [key, dir] = sort.split('-');
    result = [...result].sort((a, b) => {
      const av = a[key as keyof Product] as number | string;
      const bv = b[key as keyof Product] as number | string;
      if (typeof av === 'number' && typeof bv === 'number') return dir === 'asc' ? av - bv : bv - av;
      return dir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return result;
  }, [search, category, sort]);

  return (
    <PageTransition>
      <PageHeader
        title="Products"
        description="Manage your product catalog, inventory, and pricing."
        breadcrumb={[{ label: 'App' }, { label: 'Products' }]}
        actions={<Button icon={<Plus className="w-4 h-4" />} onClick={() => toast({ type: 'info', title: 'Add product', message: 'Product form would open here.' })}>Add Product</Button>}
      />

      {/* Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-5">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products…" className="input pl-9" />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 bg-surface-raised border border-line rounded-xl p-1 overflow-x-auto scrollbar-none max-w-full">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  'px-3 py-1.5 text-xs font-medium rounded-lg transition whitespace-nowrap',
                  category === c ? 'bg-brand-600 text-white shadow-soft' : 'text-ink-tertiary hover:text-ink-primary hover:bg-surface-sunken',
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="input cursor-pointer text-sm py-2 w-auto">
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Total Products', value: String(seedProducts.length) },
          { label: 'In Stock', value: String(seedProducts.filter(p => p.status === 'In Stock').length) },
          { label: 'Low Stock', value: String(seedProducts.filter(p => p.status === 'Low Stock').length) },
          { label: 'Out of Stock', value: String(seedProducts.filter(p => p.status === 'Out of Stock').length) },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <p className="text-xs text-ink-muted">{s.label}</p>
            <p className="text-xl font-bold font-display text-ink-primary mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Product grid */}
      {filtered.length === 0 ? (
        <div className="card p-16 text-center">
          <Package className="w-10 h-10 text-ink-muted mx-auto mb-3" />
          <p className="text-sm text-ink-tertiary">No products found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </PageTransition>
  );
}

function ProductCard({ product }: { product: Product }) {
  const toast = useToast();
  return (
    <div className="card overflow-hidden group hover:shadow-raised transition-all duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] bg-surface-sunken overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
        <div className="absolute top-2.5 left-2.5"><StatusBadge status={product.status} /></div>
        <div className="absolute top-2.5 right-2.5 bg-surface-raised/90 backdrop-blur rounded-lg px-2 py-1 text-xs font-semibold text-ink-primary">
          {product.stock} in stock
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs text-ink-muted mb-1">{product.category}</p>
        <h3 className="font-semibold text-ink-primary text-sm leading-snug line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
        <div className="flex items-center justify-between mt-2">
          <span className="text-lg font-bold font-display text-ink-primary">{formatCurrency(product.price)}</span>
          <span className="flex items-center gap-1 text-xs text-ink-tertiary">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {product.rating} ({product.reviews})
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Button size="sm" variant="secondary" className="flex-1" onClick={() => toast({ type: 'info', title: 'Edit product', message: `${product.name} edit form.` })}>Edit</Button>
          <Button size="sm" className="flex-1" onClick={() => toast({ type: 'success', title: 'Added to cart', message: product.name })}>View</Button>
        </div>
      </div>
    </div>
  );
}
