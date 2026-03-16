// import { useRouter } from "../router/AppRouter";

// const fmt = n =>
//   new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

// export default function ProductCard({ product }) {
//   const { navigate } = useRouter();

//   return (
//     <div className="product-card" onClick={() => navigate('product', { id: product.id })}>
//       <div className="pc-img">
//         <span>{product.image}</span>
//         {product.tag && <div className="pc-tag">{product.tag}</div>}
//       </div>
//       <div className="pc-body">
//         <div className="pc-brand">{product.brand} · {product.category}</div>
//         <div className="pc-name">{product.name}</div>
//         <div className="pc-desc">{product.description}</div>
//         <div className="pc-price">{fmt(product.price)} <span>incl. all taxes</span></div>
//         <button className="pc-btn">View Details →</button>
//       </div>
//     </div>
//   );
// }

import { useRouter } from "../router/AppRouter";

const fmt = n =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(n);

export default function ProductCard({ product }) {
  const { navigate } = useRouter();

  return (
    <div
      className="product-card"
      onClick={() => navigate('product', { id: product.id })}
    >
      <div className="pc-img">
        <img src={product.image} alt={product.name} />

        {product.tag && (
          <div className="pc-tag">{product.tag}</div>
        )}
      </div>

      <div className="pc-body">
        <div className="pc-brand">
          {product.brand} · {product.category}
        </div>

        <div className="pc-name">
          {product.name}
        </div>

        <div className="pc-desc">
          {product.description}
        </div>

        <div className="pc-price">
          {fmt(product.price)} <span>incl. all taxes</span>
        </div>

        <button className="pc-btn">
          View Details →
        </button>
      </div>
    </div>
  );
}