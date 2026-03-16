import { useRouter } from "../router/AppRouter";
import Footer from '../components/Footer';

export default function NotFoundPage() {
  const { navigate } = useRouter();
  return (
    <div className="fade-in">
      <div className="not-found">
        <div>
          <span className="nf-num">404</span>
          <h2 className="nf-title">Page Not Found</h2>
          <p className="nf-desc">
            The page you're looking for doesn't exist or has been moved.<br />
            Let's get you back to cooking.
          </p>
          <button className="btn-red" onClick={() => navigate('home')}>← Return Home</button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
