export default function PageHeader({ tag, tagColor = 'blue', title, sub }) {
  return (
    <div className="page-header">
      <div className="page-header-inner">
        <span className={`section-tag ${tagColor}`}>{tag}</span>
        <h1 style={{ fontFamily: "inherit", fontSize: 'clamp(28px,5vw,45px)', fontWeight: 600, color: 'var(--ink)', marginTop: 10 }}>
          {title}
        </h1>
        {sub && <p style={{ fontSize: 15, color: 'var(--muted)', marginTop: 10 }}>{sub}</p>}
      </div>
    </div>
  );
}
