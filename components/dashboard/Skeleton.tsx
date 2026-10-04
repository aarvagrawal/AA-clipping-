export function SkeletonRow() {
  return (
    <div className="bg-white border border-border rounded-2xl p-5">
      <div className="h-4 w-40 rounded-md shimmer" />
      <div className="mt-3 h-3 w-64 rounded-md shimmer" />
    </div>
  );
}

export function SkeletonCard() {
  return <div className="h-24 rounded-2xl shimmer" />;
}
