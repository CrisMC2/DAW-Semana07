export default function SkeletonCard() {
  return (
    <div className="post-card skeleton">
      <div className="skeleton-line w-20" />
      <div className="skeleton-line w-60" />
      <div className="skeleton-line w-100" />
      <div className="skeleton-line w-80" />
      <div className="skeleton-footer">
        <div className="skeleton-circle" />
        <div className="skeleton-line w-30" />
      </div>
    </div>
  )
}
