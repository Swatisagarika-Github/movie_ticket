// Skeleton loader card shown while movies are "loading"
export default function SkeletonCard() {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden border border-white/5 animate-pulse">
      {/* Poster skeleton */}
      <div className="aspect-[2/3] bg-gray-800" />
      {/* Info skeleton */}
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-800 rounded w-4/5" />
        <div className="h-3 bg-gray-800 rounded w-3/5" />
        <div className="h-3 bg-gray-800 rounded w-2/5" />
      </div>
    </div>
  );
}
