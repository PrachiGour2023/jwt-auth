import { useState } from 'react'
import { Link } from 'react-router';
import { timeAgo } from '../../dashboard/components/TimeFormat';
import { Bookmark, BookmarkCheck, Heart, MessageCircle, Ellipsis, BookmarkX, Trash } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postServices } from '../../../services/postServices';
import { userServices } from '../../../services/userServices';
import InputField from '../../auth/component/InputField';
import ImageCarousel from '../../../components/ui/ImageCarousel';
import type { CommentState, PostData } from './type';
import ConfirmDialogBox from './ConfirmDialogBox';

interface PostProps {
    post: PostData;
    isAllFeed?: boolean;
    isBookmarked?: boolean;
    deleteTargetId?: string | null;
    setDeleteTargetId?: (val: string | null) => void;
}

const POST_CACHE_KEYS = ["allPosts", "bookmarks", "posts", "postData", "userPosts"];

function Post({
    post,
    isAllFeed,
    isBookmarked,
    deleteTargetId,
    setDeleteTargetId,
}: PostProps) {

    const queryClient = useQueryClient();
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const [expandedPosts, setExpandedPosts] = useState<Record<string, boolean>>({});
    const [content, setContent] = useState<string>('');
    const [openCommentId, setOpenCommentId] = useState<Record<string, boolean>>({});
    const [postId, setPostId] = useState<string | null>(null);

    // Refreshes Feed, Profile, Bookmarks, and Single Post caches at once
    const syncAllPostPages = () => {
        return queryClient.invalidateQueries({
            predicate: (query) =>
                POST_CACHE_KEYS.includes(query.queryKey[0] as string),
        });
    };

    const { data: profileData } = useQuery({
        queryFn: () => userServices.userProfile(),
        queryKey: ["profile"],
    });

    const { mutate: toggleBookmark, isPending: isBookmarking } = useMutation({
        mutationFn: (id: string) => postServices.togglePostBookmark(id),
        onSuccess: () => {
            syncAllPostPages();
        },
    });

    const { mutate: deletePost, isPending: isDeleting } = useMutation({
        mutationFn: (id: string) => postServices.deletePost(id),
        onSuccess: () => {
            setDeleteTargetId(null);
            syncAllPostPages();
        },
    });

    const { mutate: toggleLike, isPending } = useMutation({
        mutationFn: (id: string) => postServices.likeunlikePost(id),
        onSettled: () => {
            return syncAllPostPages();
        },
    });

    const { mutate: addComment, isPending: isCommenting } = useMutation({
        mutationFn: (id: string) => postServices.addCommentPost(id, content),
        onSettled: (_data, _err, id) => {
            return Promise.all([
                syncAllPostPages(),
                queryClient.invalidateQueries({ queryKey: ["comments", id] }),
            ]);
        },
    });

    const handleOpenComment = (id: string) => {
        setPostId(id);
        setOpenCommentId((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const { data: postComment } = useQuery({
        queryFn: () => postServices.getPostComment(postId),
        queryKey: ["comments", postId],
        enabled: !!postId,
    });

    const handleAddCommnent = (id: string) => {
        if (!content.trim() || isCommenting) return;
        addComment(id);
        setContent("");
    };

    const toggleExpand = (postId: string) => {
        setExpandedPosts((prev) => ({
            ...prev,
            [postId]: !prev[postId],
        }));
    };

    const isLiked = isPending ? !post.isLiked : post.isLiked;
    const likesCount = isPending
        ? post.likes + (isLiked ? 1 : -1)
        : post.likes;

    return (
        <article
            key={post._id}
            className="w-full rounded-2xl border border-blue-200 bg-white shadow-sm relative"
        >
            {post?._id === deleteTargetId && (
                <ConfirmDialogBox
                    confirmText={'Are you sure you want to delete this post?'}
                    onConfirm={() => deletePost(post?._id)}
                    onCancel={() => setDeleteTargetId(null)}
                    isLoading={isDeleting}
                />
            )}

            {/* Post Header */}
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <img
                        src={
                            post?.author?.account?.avatar?.url ||
                            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX17MoywpLOvoaXdvS41rAOKhR-Uq7Xd0Rzocjx5cJRg&s=10"
                        }
                        alt="user"
                        className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex flex-col">
                        <Link to={`/user-profile/${post?.author?.account?.username}`}>
                            <p className="font-semibold text-gray-900">
                                {post?.author?.account?.username}
                            </p>
                        </Link>
                        <span className="text-gray-600 text-xs">{timeAgo(post?.createdAt)}</span>
                    </div>
                </div>

                {/* Three-Dots Dropdown & Unsave */}
                <div className="relative" onClick={(e) => e.stopPropagation()}>
                    {(isAllFeed || post?.author?.owner === profileData?.data?.owner) && !isBookmarked && (
                        <button
                            type="button"
                            onClick={() =>
                                setOpenMenuId((prev) => (prev === post._id ? null : post._id))
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full text-gray-600 transition hover:bg-blue-50 hover:text-blue-900"
                        >
                            <Ellipsis size={20} />
                        </button>
                    )}

                    {isBookmarked && (
                        <button
                            type="button"
                            disabled={isBookmarking}
                            onClick={() => toggleBookmark(post._id)}
                            title="Remove from bookmarks"
                            className="flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50/70 px-3 py-1.5 text-xs font-semibold text-blue-900 transition hover:bg-red-50 hover:border-red-200 hover:text-red-600 disabled:opacity-50"
                        >
                            <BookmarkX size={15} />
                            <span>Unsave</span>
                        </button>
                    )}

                    {openMenuId === post?._id && (
                        <div className="absolute right-0 z-20 mt-1.5 w-44 rounded-xl border border-blue-100 bg-white py-1.5 shadow-lg">
                            <button
                                type="button"
                                onClick={() => {
                                    toggleBookmark(post?._id);
                                    setOpenMenuId(null);
                                }}
                                className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm font-medium text-gray-700 transition hover:bg-blue-50 hover:text-blue-900"
                            >
                                {post?.isBookmarked ? (
                                    <>
                                        <BookmarkCheck size={16} />
                                        <span>Saved</span>
                                    </>
                                ) : (
                                    <>
                                        <Bookmark size={16} />
                                        <span>Save</span>
                                    </>
                                )}
                            </button>

                            {post?.author.owner === profileData?.data?.owner && (
                                <>
                                    <hr className="my-1 border-gray-100" />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOpenMenuId(null);
                                            setDeleteTargetId(post?._id);
                                        }}
                                        className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                                    >
                                        <Trash size={16} />
                                        <span>Delete</span>
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Post Caption */}
            {post?.content && (
                <div className="px-4 pb-4">
                    <p className="whitespace-pre-line text-sm text-gray-800">
                        {post.content.length > 200 ? (
                            <>
                                {expandedPosts[post._id]
                                    ? post.content
                                    : `${post.content.substring(0, 200)}...`}{" "}
                                <button
                                    type="button"
                                    onClick={() => toggleExpand(post._id)}
                                    className="font-semibold text-blue-800 hover:underline"
                                >
                                    {expandedPosts[post._id] ? "less" : "more"}
                                </button>
                            </>
                        ) : (
                            post.content
                        )}
                    </p>
                </div>
            )}

            {/* Post Image */}
            {post?.images?.length > 0 && (
                post?.images?.length > 1 ? (
                    <ImageCarousel slides={post?.images as never[]} autoPlay={true} interval={4000} />
                ) : (
                    <img
                        src={post.images[0]?.url}
                        alt="Post content"
                        className="h-[400px] w-full object-cover"
                    />
                )
            )}

            {/* Likes & Comments */}
            <div className="flex items-center gap-6 p-4">
                <button
                    type="button"
                    className="flex items-center gap-1.5 text-sm text-gray-700 transition hover:text-blue-800 cursor-pointer"
                    onClick={() => toggleLike(post?._id)}
                >
                    {isLiked ? <Heart size={20} fill="red" strokeWidth={0} /> : <Heart size={20} />}
                    <span>{likesCount}</span>
                </button>
                <button
                    type="button"
                    onClick={() => handleOpenComment(post?._id)}
                    className="flex items-center gap-1.5 text-sm text-gray-700 transition hover:text-blue-800 cursor-pointer"
                >
                    <MessageCircle size={20} />
                    <span>{post?.comments}</span>
                </button>
            </div>

            {openCommentId[post?._id] && (
                <div className="flex m-3 gap-3">
                    <img src={profileData?.data?.account?.avatar?.url} className="w-10 h-10 rounded-full" />
                    <div className="flex-1">
                        <InputField
                            name="content"
                            type="text"
                            value={content}
                            placeholder="Add a comment"
                            handleChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                    <button
                        type="button"
                        disabled={isCommenting}
                        onClick={() => handleAddCommnent(post._id)}
                        className="bg-blue-900 text-white px-2 rounded-xl disabled:opacity-50"
                    >
                        comment
                    </button>
                </div>
            )}

            {openCommentId[post?._id] && postId === post?._id && postComment?.data?.comments?.length > 0 && (
                <div>
                    {postComment.data.comments.map((comment: CommentState) => (
                        <div key={comment._id} className="flex items-start m-3 gap-2">
                            <img className="w-10 h-10 rounded-full" src={comment?.author?.account?.avatar?.url} />
                            <div className="flex flex-col">
                                <span className="text-blue-900 text-sm font-medium">@{comment?.author?.account?.username}</span>
                                <span className="text-xs">{timeAgo(comment?.createdAt)}</span>
                                <span className="mt-2">{comment?.content}</span>
                                <button type="button" className="flex items-center text-xs gap-2 hover:text-red-500">
                                    <Heart size={15} />
                                    {comment?.likes}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </article>
    );
}
export default Post