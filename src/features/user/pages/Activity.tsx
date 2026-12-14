import React from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { userServices } from '../../../services/userServices';
import { Heart, MessageCircle, UserPlus, ArrowLeft, Trash, BellOff } from "lucide-react";
import { timeAgo } from '../../dashboard/components/TimeFormat';
import { Link } from 'react-router';
import Navbar from '../../common/pages/Navbar';

export function Activity() {

    const queryClient = useQueryClient();
    const { data: activity, isPending } = useQuery({
        queryKey: ["activity"],
        queryFn: userServices.getActivity
    })

    const { mutate: deleteActivity, isPending: isDeleting } = useMutation({
        mutationFn: (id: string) => userServices.deleteActivity(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['activity'] })
        }
    })

    const { mutate: clearAllActivity } = useMutation({
        mutationFn: userServices.clearAllActivity,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['activity'] })
        }
    })


    const BADGE_CONFIG: Record<string, { bg: string; icon: React.ReactNode }> = {
        LIKE_POST: {
            bg: "bg-rose-500",
            icon: <Heart className="h-3 w-3 fill-white text-white" />,
        },
        LIKE_COMMENT: {
            bg: "bg-rose-500",
            icon: <Heart className="h-3 w-3 fill-white text-white" />,
        },
        COMMENT: {
            bg: "bg-sky-500",
            icon: <MessageCircle className="h-3 w-3 fill-white text-white" />,
        },
        FOLLOW: {
            bg: "bg-indigo-500",
            icon: <UserPlus className="h-3 w-3 text-white" />,
        },
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="sticky top-0 z-10 flex h-16 items-center justify-between bg-blue-800 px-6 text-white shadow-sm">
                <Navbar />
            </header>
            <div className="mx-auto max-w-3xl space-y-3 my-5">

                {/* Activity List */}
                {!isPending && activity?.data?.activities?.length === 0 && (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-blue-200 bg-white px-6 py-14 text-center shadow-sm">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-900">
                            <BellOff size={26} />
                        </div>
                        <h3 className="mt-4 text-base font-bold text-gray-900">
                            No activity yet
                        </h3>
                        <p className="mt-1 max-w-xs text-sm text-gray-500">
                            Publish a post to reach people and see likes, comments, and follows show up here.
                        </p>
                        <Link
                            to="/create-post"
                            className="mt-5 rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                            Publish Post
                        </Link>
                    </div>
                )}
                {activity?.data?.activities?.length > 1 && <button
                    onClick={() => clearAllActivity()}
                    className='flex items-center gap-2 border-1 border-blue-400 px-2 py-1 rounded-lg hover:bg-blue-200 text-sm'>Clear All
                    <Trash size={14} />
                </button>}

                {activity?.data?.activities?.map((item: any) => {
                    const badgeConfig = BADGE_CONFIG[item?.type];
                    console.log(badgeConfig);

                    const isPostActivity = item?.type !== "FOLLOW";
                    const imageUrl = item?.post?.images?.[0]?.url;
                    const postContent = item?.post?.content;
                    const hasImage = Boolean(imageUrl);
                    const hasText = Boolean(postContent);

                    return (
                        <div
                            key={item?._id}
                            className={`flex w-full items-start gap-3 rounded-2xl border border-blue-200 px-4 py-3 text-left transition-colors hover:bg-indigo-50/70 dark:hover:bg-zinc-800/70 ${!item?.isRead
                                ? "bg-white dark:bg-indigo-950/25"
                                : "bg-white dark:bg-zinc-900"
                                }`}
                        >
                            {/* Actor Avatar */}
                            <div className="relative shrink-0">
                                {item?.actor?.avatar?.url ? (
                                    <img
                                        src={item.actor.avatar.url}
                                        alt={item?.actor?.username || "User"}
                                        className="h-10 w-10 rounded-full object-cover ring-1 ring-zinc-200 dark:ring-zinc-700"
                                    />
                                ) : (
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold uppercase text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                                        {item?.actor?.username?.slice(0, 2) || "U"}
                                    </div>
                                )}
                                {badgeConfig && (
                                    <span
                                        className={`absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full ring-2 ring-white dark:ring-zinc-900 ${badgeConfig.bg}`}
                                    >
                                        {badgeConfig.icon}
                                    </span>
                                )}
                            </div>

                            {/* Middle Column: Action Text + Content Box (when text-only) */}
                            <div className="min-w-0 flex-1 text-sm leading-snug">
                                <p className="text-zinc-800 dark:text-zinc-200">
                                    <span className="font-semibold text-zinc-950 dark:text-white">
                                        {item?.actor?.username}
                                    </span>{" "}
                                    {item?.type === "LIKE_POST" && "liked your post."}
                                    {item?.type === "LIKE_COMMENT" && "liked your comment."}
                                    {item?.type === "COMMENT" && (
                                        <>
                                            commented:{" "}
                                            <span className="text-zinc-600 dark:text-zinc-300">
                                                “{item?.commentText}”
                                            </span>
                                        </>
                                    )}
                                    {item?.type === "FOLLOW" && "started following you."}
                                </p>

                                {/* Case 1: Image + Content -> optional single-line caption below action */}
                                {isPostActivity && hasImage && hasText && (
                                    <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                                        {postContent}
                                    </p>
                                )}

                                {/* Case 2: Content ONLY (no image) -> fixed-size box below action/comment */}
                                {isPostActivity && !hasImage && hasText && (
                                    <div className="mt-1.5 w-full max-w-sm overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 dark:border-zinc-700 dark:bg-zinc-800/80">
                                        <p className="line-clamp-2 break-words text-xs leading-snug text-zinc-600 dark:text-zinc-300">
                                            {postContent}
                                        </p>
                                    </div>
                                )}

                                <span className="mt-1 block text-xs text-zinc-400 dark:text-zinc-500">
                                    {timeAgo(item?.createdAt)}
                                </span>
                            </div>

                            {/* Right Corner: Only render thumbnail when post has an image */}
                            <div className="flex shrink-0 items-center gap-2.5 self-center">
                                {isPostActivity && hasImage && (
                                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800">
                                        <img
                                            src={imageUrl}
                                            alt="Post preview"
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                )}
                                {
                                    isDeleting ? (
                                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-gray-400 border-t-blue-600" />
                                    ) : (
                                        <button
                                            onClick={() => deleteActivity(item?._id)}
                                            className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition bg-blue-50 hover:text-blue-900">
                                            <Trash size={15} />
                                        </button>
                                    )
                                }


                                {/* {!item?.isRead && (
                                    <span
                                        aria-label="Unread"
                                        className="h-2 w-2 shrink-0 rounded-full bg-indigo-600 dark:bg-indigo-400"
                                    />
                                )} */}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Activity