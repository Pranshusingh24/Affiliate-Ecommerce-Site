import { useRouter } from "../router/AppRouter";

const BG = ['#FFF5E8', '#EBF4FF', '#F0FFF4', '#FFF0F5'];

export default function BlogCard({ post }) {
  const { navigate } = useRouter();
  
  const bg = BG[(post.id - 1) % 4];

  return (
    // <div className="blog-card" onClick={() => navigate('blogpost', { id: post.id })}>
    <div className="blog-card">
      <div className="bc-img" style={{ background: bg }}>
        <div className="bc-cat">{post.cat}</div>
        <span style={{ fontSize: 66 }}>{post.emoji}</span>
      </div>
      <div className="bc-body">
        <div className="bc-date">{post.date}</div>
        <div className="bc-title">{post.title}</div>
        <div className="bc-excerpt">{post.excerpt}</div>
        {/* <div className="bc-readmore">Read More <span>→</span></div> */}
      </div>
    </div>
  );
}
