export default function SectionSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-360 px-6 py-20 sm:px-10 lg:px-16"
    >
      <div className="animate-pulse space-y-8">
        {/* Centered Header Skeleton */}
        <div className="mx-auto flex max-w-2xl flex-col items-center space-y-4">
          <div className="h-3 w-28 rounded-full bg-border" />
          <div className="h-9 w-3/4 rounded-2xl bg-border" />
          <div className="h-4 w-2/3 rounded-full bg-surface-tint" />
        </div>

        {/* Bento Cards Skeleton */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="h-64 rounded-3xl bg-surface-tint/70" />
          <div className="h-64 rounded-3xl bg-surface-tint/70" />
        </div>
      </div>
    </div>
  );
}
