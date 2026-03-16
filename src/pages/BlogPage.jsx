import BlogCard from '../components/BlogCard';
import PageHeader from '../components/PageHeader';
import Footer from '../components/Footer';
import blogPosts from '../data/blogPosts';

export default function BlogPage() {
  return (
    <div className="fade-in">
      <PageHeader
        tag="Knowledge Hub"
        tagColor="blue"
        title="Ignis Blog"
        sub="Cooking tips, technology insights, and buying guides from our expert team."
      />
      <section className="section section-bg-white">
        <div className="section-inner">
          <div className="blog-grid">
            {blogPosts.map(p => <BlogCard key={p.id} post={p} />)}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
