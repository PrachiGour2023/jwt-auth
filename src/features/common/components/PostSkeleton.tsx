const PostSkeleton = () => {
    return (
        <div className="space-y-4">
            {[1, 2].map((item) => (
                <div
                    key={item}
                    className="animate-pulse rounded-2xl border border-blue-100 bg-white p-4 shadow-sm"
                >
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gray-200" />
                        <div className="h-4 w-32 rounded bg-gray-200" />
                    </div>
                    <div className="mt-4 space-y-2">
                        <div className="h-3 w-full rounded bg-gray-200" />
                        <div className="h-3 w-3/4 rounded bg-gray-200" />
                    </div>
                    <div className="mt-4 h-64 w-full rounded-xl bg-gray-200" />
                </div>
            ))}
        </div>
    )
}

export default PostSkeleton