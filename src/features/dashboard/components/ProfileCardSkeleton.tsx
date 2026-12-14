export function ProfileCardSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="w-full shrink-0 animate-pulse overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm lg:sticky lg:top-20 lg:w-72"
    >
      {/* Cover Image Skeleton */}
      <div className="h-24 w-full bg-gray-200 sm:h-28" />

      {/* Profile Content Skeleton */}
      <div className="px-4 pb-5">
        {/* Overlapping Avatar Skeleton */}
        <div className="-mt-10 h-20 w-20 rounded-full border-4 border-white bg-gray-300 shadow-sm sm:-mt-12 sm:h-24 sm:w-24" />

        <div className="mt-3 space-y-2.5">
          {/* Username */}
          <div className="h-6 w-36 rounded-md bg-gray-200" />

          {/* Bio (2 lines) */}
          <div className="space-y-1.5 pt-0.5">
            <div className="h-3.5 w-full rounded bg-gray-200" />
            <div className="h-3.5 w-4/5 rounded bg-gray-200" />
          </div>

          {/* Location */}
          <div className="h-3.5 w-28 rounded bg-gray-200" />

          {/* Profile Button */}
          <div className="mt-3 h-9 w-full rounded-md bg-blue-100" />
        </div>
      </div>
    </section>
  );
}