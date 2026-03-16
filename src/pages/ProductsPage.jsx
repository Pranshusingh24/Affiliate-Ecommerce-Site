import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import PageHeader from '../components/PageHeader';
import Footer from '../components/Footer';
import products from '../data/products';

const categories = [
  { name: 'All',          count: products.length },
  { name: 'Essential',    count: products.filter(p => p.category === 'Essential').length },
  { name: 'Smart',        count: products.filter(p => p.category === 'Smart').length },
  { name: 'Premium',      count: products.filter(p => p.category === 'Premium').length },
  { name: 'Professional', count: products.filter(p => p.category === 'Professional').length },
];

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const [cat,    setCat]    = useState('All');
  const [sort,   setSort]   = useState('default');

  let list = products.filter(p => {
    const ms = cat === 'All' || p.category === cat;
    const mq = p.name.toLowerCase().includes(search.toLowerCase()) ||
               p.description.toLowerCase().includes(search.toLowerCase());
    return ms && mq;
  });
  if (sort === 'low')  list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);

  return (
    <div className="fade-in">
      <PageHeader tag="" title="All Induction Cookers" sub={`Showing ${list.length} of ${products.length} models`} />

      <section className="section section-bg-white">
        <div className="section-inner">
          {/* Filters */}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 32, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
              <span style={{ position: 'absolute', left: 13, top: '55%', transform: 'translateY(-50%)', fontSize: 14, color: 'var(--muted)' }}>
                <svg width="18" height="18" class="" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><title>Search Icon</title><path d="M10.5 18C14.6421 18 18 14.6421 18 10.5C18 6.35786 14.6421 3 10.5 3C6.35786 3 3 6.35786 3 10.5C3 14.6421 6.35786 18 10.5 18Z" stroke="#717478" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16 16L21 21" stroke="#717478" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>
              </span>
              <input
                style={{ width: '100%', padding: '11px 13px 11px 38px', border: '1.5px solid var(--border)', borderRadius: 6, fontSize: 13, outline: 'none', background: 'var(--off-white)', color: 'var(--ink)' }}
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select
              style={{ padding: '11px 16px', border: '1.5px solid var(--border)', borderRadius: 6, fontSize: 13, outline: 'none', background: 'var(--off-white)', color: 'var(--ink)' }}
              value={cat} onChange={e => setCat(e.target.value)}
            >
              {categories.map(c => <option key={c.name} value={c.name}>{c.name} ({c.count})</option>)}
            </select>
            <select
              style={{ padding: '11px 16px', border: '1.5px solid var(--border)', borderRadius: 6, fontSize: 13, outline: 'none', background: 'var(--off-white)', color: 'var(--ink)' }}
              value={sort} onChange={e => setSort(e.target.value)}
            >
              <option value="default">Sort: Default</option>
              <option value="low">Price: Low → High</option>
              <option value="high">Price: High → Low</option>
            </select>
          </div>

          {list.length > 0
            ? <div className="product-grid">{list.map(p => <ProductCard key={p.id} product={p} />)}</div>
            : (
              <div style={{ textAlign: 'center', padding: '72px 20px', background: 'var(--blue-pale)', borderRadius: 12, border: '1.5px solid var(--border)' }}>
                <div style={{ fontSize: 60, marginBottom: 18 }}>🔍</div>
                <h3 style={{ fontFamily: "'Lora',serif", fontSize: 24, marginBottom: 8, color: 'var(--ink)' }}>No products found</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>Try adjusting your search or filter</p>
              </div>
            )
          }
        </div>
      </section>
      <Footer />
    </div>
  );
}
