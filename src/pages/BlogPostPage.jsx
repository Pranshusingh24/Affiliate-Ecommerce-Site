// import { useRouter } from "../router/AppRouter";

import Footer from '../components/Footer';
import blogPosts from '../data/blogPosts';

const BG = ['#FFF5E8', '#EBF4FF', '#F0FFF4', '#FFF0F5'];

export default function BlogPostPage() {
  const { params, navigate } = useRouter();
  const post = blogPosts.find(p => p.id === params.id);

  if (!post) {
    return (
      <div className="fade-in">
        <div className="not-found">
          <div>
            <span className="nf-num">404</span>
            <h2 className="nf-title">Post Not Found</h2>
            <p className="nf-desc">This article doesn't exist or has been removed.</p>
            <button className="btn-red" onClick={() => navigate('blog')}>← Back to Blog</button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const bg = BG[(post.id - 1) % 4];

  return (
    <div className="fade-in">
      <div className="blog-post">

        {/* Breadcrumb */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 28, fontSize: 12, color: 'var(--muted)' }}>
          <span style={{ cursor: 'pointer', color: 'var(--blue)' }} onClick={() => navigate('home')}>Home</span>
          <span>›</span>
          <span style={{ cursor: 'pointer', color: 'var(--blue)' }} onClick={() => navigate('blog')}>Blog</span>
          <span>›</span>
          <span style={{ color: 'var(--red)', fontWeight: 600 }}>Article</span>
        </div>

        <div className="bp-hero-img" style={{ background: bg }}>
          <span>{post.emoji}</span>
        </div>

        <span className="bp-cat">{post.cat}</span>
        <h1 className="bp-title">{post.title}</h1>
        <div className="bp-meta">
          By <strong>Ignis Editorial Team</strong> · {post.date} · 5 min read
        </div>

        <div className="bp-body" dangerouslySetInnerHTML={{ __html: post.body }} />

        <div style={{ marginTop: 44, paddingTop: 28, borderTop: '1.5px solid var(--border)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
          <button
            style={{ color: 'var(--blue)', fontWeight: 700, fontSize: 13, background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => navigate('blog')}
          >← Back to Blog</button>
          <button className="btn-red" onClick={() => navigate('products')}>Explore Products →</button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
