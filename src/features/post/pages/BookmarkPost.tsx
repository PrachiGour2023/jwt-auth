import { useQuery } from "@tanstack/react-query";
import {
    ArrowLeft,
    Bookmark,
} from "lucide-react";
import { postServices } from "../../../services/postServices";
import { Link } from "react-router";
import Post from "../../common/components/Post";
import type { PostData } from "../../common/components/type";

export default function BookmarkPost() {

    const { data, isPending, isError } = useQuery({
        queryKey: ["bookmarks"],
        queryFn: () => postServices.bookmarkPost(),
    });

    const bookmarks = data?.data?.bookmarkedPosts || data?.data || [];

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8">
            <div className="mx-auto max-w-2xl space-y-5">

                {/* Page Header */}
                <div className="flex items-center justify-between rounded-2xl border border-blue-200 bg-white px-5 py-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <Link
                            to="/"
                            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition hover:bg-blue-50 hover:text-blue-900"
                        >
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-lg font-bold text-gray-900">Saved Posts</h1>
                            <p className="text-xs text-gray-500">
                                Posts you&apos;ve bookmarked for later
                            </p>
                        </div>
                    </div>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-900">
                        {bookmarks?.length} {bookmarks?.length === 1 ? "Post" : "Posts"}
                    </span>
                </div>

                {/* Loading Skeletons */}
                {isPending && (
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
                )}

                {/* Error State */}
                {isError && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
                        Failed to load bookmarked posts. Please try refreshing the page.
                    </div>
                )}

                {/* Empty State */}
                {!isPending && !isError && bookmarks?.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-blue-200 bg-white px-6 py-14 text-center shadow-sm">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-900">
                            <Bookmark size={26} />
                        </div>
                        <h3 className="mt-4 text-base font-bold text-gray-900">
                            No saved posts yet
                        </h3>
                        <p className="mt-1 max-w-xs text-sm text-gray-500">
                            Tap the options menu on any post in your feed and hit Save to see
                            it here.
                        </p>
                        <Link
                            to="/"
                            className="mt-5 rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            Explore Feed
                        </Link>
                    </div>
                )}

                {/* Bookmarked Posts List */}
                {!isPending && !isError && bookmarks.length > 0 && (
                    <div className="space-y-4">
                        {bookmarks.map((post: PostData) => (
                            <Post post={post} isBookmarked={true} />
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}