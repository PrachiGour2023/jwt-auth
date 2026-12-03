import { useQuery } from '@tanstack/react-query';
import { postServices } from '../../../services/postServices';
import Post from '../../common/components/Post';
import type { PostData } from '../../common/components/type';

const PostFeed = () => {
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
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            ) : sortedPost.map((post: PostData) => {
                return (
                    <Post
                        post={post}
                        isAllFeed={true}
                    />
                )
            })}
        </section>
    )
}

export default PostFeed