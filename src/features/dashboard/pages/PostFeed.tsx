import { useQuery } from '@tanstack/react-query';
import { postServices } from '../../../services/postServices';
import Post from '../../common/components/Post';
import type { PostData } from '../../common/components/type';
import PostSkeleton from '../../common/components/PostSkeleton';
import { useState } from 'react';

const PostFeed = () => {

    const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null)

    const {
        data: allPosts,
        isPending: isPostsPending,
    } = useQuery({
        queryKey: ['allPosts'],
        queryFn: () => postServices.getAllPost(),
    });

    const sortedPost = [...(allPosts?.data?.data?.posts ?? [])].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    return (
        <section className="flex-1 space-y-4">
            {isPostsPending ? (
                <PostSkeleton />
            ) : sortedPost.map((post: PostData) => {
                return (
                    <Post
                        key={post._id}
                        post={post}
                        isAllFeed={true}
                        deleteTargetId={deleteTargetId}
                        setDeleteTargetId={setDeleteTargetId}
                    />
                )
            })}
        </section>
    )
}

export default PostFeed