import { useState } from "react";
import { Link, useParams } from "react-router";
import {
    ArrowLeft,
    MapPin,
    Phone,
    UserPlus,
    UserCheck,
    Edit3,
    UserRoundCheck
} from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userServices } from "../../../services/userServices";
import { postServices } from "../../../services/postServices";
import Post from "../../common/components/Post";
import type { PostData } from "../../common/components/type";
import { useProfile } from "../../common/hooks/useProfile";

export default function UserProfile() {
    const [activeTab, setActiveTab] = useState("posts");
    const { username } = useParams();
    const queryClient = useQueryClient();
    const { profile } = useProfile();


    // const { data: profile } = useQuery({
    //     queryKey: ['profile'],
    //     queryFn: () => userServices.userProfile(),
    // })

    const { data: userData } = useQuery({
        queryKey: ['user_profile', username],
        queryFn: () => userServices.getUserProfile(username)
    })

    const { data: followerList } = useQuery({
        queryFn: () => userServices.getFollowerList(username),
        queryKey: ['follower_list', username]
    })

    const { data: followingList } = useQuery({
        queryFn: () => userServices.getFollowingList(username),
        queryKey: ['following_list', username]
    })


    const { data: postData, isPending: isUserPostPending } = useQuery({
        queryFn: () => postServices.postByUsername(username),
        queryKey: ['postData', username]
    })

    const { mutate: onFollowToggle, isPending: isFollowPending } = useMutation({
        mutationFn: (id: string) => postServices.followunfollowUser(id),
        onSettled: () => {
            return Promise.all([
                queryClient.invalidateQueries({ queryKey: ["user_profile"] }),
                queryClient.invalidateQueries({ queryKey: ["follower_list"] }),
            ])
        }
    })

    const isFollowToggle = isFollowPending ? !userData?.data?.isFollowing : userData?.data?.isFollowing

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-8">
            <div className="mx-auto max-w-3xl space-y-5">

                {/* Top Navigation Bar */}
                <div className="flex items-center gap-3 rounded-2xl border border-blue-200 bg-white px-5 py-3.5 shadow-sm">
                    <Link
                        to="/"
                        className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition hover:bg-blue-50 hover:text-blue-900"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-base font-bold text-gray-900">
                            {userData?.data?.firstName} {userData?.data?.lastName}
                        </h1>
                    </div>
                </div>

                {/* Main Profile Card */}
                <div className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
                    {/* Cover Image */}
                    <div className="h-40 w-full bg-blue-100 sm:h-48">
                        <img
                            src={userData?.data?.coverImage?.url}
                            alt={userData?.data?.username}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    {/* Profile Header Info */}
                    <div className="px-6 pb-6">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            {/* Avatar */}
                            <img
                                src={userData?.data?.account?.avatar?.url}
                                alt={userData?.data?.username}
                                className="-mt-12 h-24 w-24 rounded-full border-4 border-white object-cover shadow-md sm:-mt-14 sm:h-28 sm:w-28"
                            />

                            {/* Primary Action Button */}
                            {profile?.data?.account?.username === username ? (
                                <Link
                                    to="/update-user-profile"
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                                >
                                    <Edit3 size={16} />
                                    <span>Edit Profile</span>
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => onFollowToggle(userData?.data?.account?._id)}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                                >
                                    {
                                        isFollowToggle ? (
                                            <>
                                                <UserRoundCheck size={16} />
                                                <span>Following</span>
                                            </>
                                        ) : (
                                            <>
                                                <UserPlus size={16} />
                                                <span>Follow</span>
                                            </>
                                        )
                                    }
                                </button>
                            )}
                        </div>

                        {/* Name, Username & Bio */}
                        <div className="mt-4 space-y-2">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">
                                    {userData?.data?.firstName} {userData?.data?.lastName}

                                </h2>
                                <p className="text-sm font-medium text-blue-800">
                                    @{userData?.data?.account?.username}
                                </p>
                            </div>

                            <p className="text-sm leading-relaxed text-gray-700">
                                {userData?.data?.bio}
                            </p>

                            {/* Personal Details Row */}
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-gray-500">
                                {userData?.data?.location && (
                                    <span className="flex items-center gap-1.5">
                                        <MapPin size={15} className="text-blue-800" />
                                        {userData?.data?.location}
                                    </span>
                                )}
                                {userData?.data?.phoneNumber && (
                                    <span className="flex items-center gap-1.5">
                                        <Phone size={15} className="text-blue-800" />
                                        {userData?.data?.phoneNumber}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Clickable Stats Row */}
                        <div className="mt-5 flex items-center gap-6 border-t border-gray-100 pt-4">
                            <button
                                type="button"
                                onClick={() => setActiveTab("posts")}
                                className="text-left transition hover:opacity-80"
                            >
                                <span className="text-base font-bold text-gray-900">
                                    {postData?.posts?.length}
                                </span>{" "}
                                <span className="text-sm text-gray-500">Posts</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setActiveTab("followers")}
                                className="text-left transition hover:opacity-80"
                            >
                                <span className="text-base font-bold text-gray-900">
                                    {followerList?.followers.length}
                                </span>{" "}
                                <span className="text-sm text-gray-500">Followers</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setActiveTab("following")}
                                className="text-left transition hover:opacity-80"
                            >
                                <span className="text-base font-bold text-gray-900">
                                    {followingList?.following?.length}
                                </span>{" "}
                                <span className="text-sm text-gray-500">Following</span>
                            </button>
                        </div>
                    </div>

                    {/* Section Tabs */}
                    <div className="grid grid-cols-3 border-t border-gray-100 bg-gray-50/50">
                        {[
                            { id: "posts", label: "Posts" },
                            { id: "followers", label: "Followers" },
                            { id: "following", label: "Following" },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-3.5 text-sm font-semibold transition ${activeTab === tab.id
                                    ? "border-b-2 border-blue-900 bg-white text-blue-900"
                                    : "text-gray-500 hover:bg-white/60 hover:text-gray-800"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* TAB 1: POSTS LIST */}
                {activeTab === "posts" && (
                    <div className="space-y-4">
                        {postData?.posts?.length === 0 ? (
                            <div className="rounded-2xl border border-blue-200 bg-white p-12 text-center shadow-sm">
                                <p className="text-base font-bold text-gray-900">No posts yet</p>
                                <p className="mt-1 text-sm text-gray-500">
                                    When posts are shared, they will appear right here.
                                </p>
                            </div>
                        ) : (
                            postData?.posts?.map((post: PostData) => (
                                <Post
                                    post={post}
                                    isUserPostPending={isUserPostPending}
                                />
                            ))
                        )}
                    </div>
                )}

                {/* TAB 2: FOLLOWERS LIST */}
                {activeTab === "followers" && (
                    <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
                        {followerList?.followers?.length === 0 ? (
                            <div className="p-12 text-center text-sm text-gray-500">
                                No followers yet.
                            </div>
                        ) : (
                            followerList?.followers?.map((user) => (
                                <div
                                    key={user?._id}
                                    className="flex items-center justify-between gap-4 p-4 transition hover:bg-blue-50/30"
                                >
                                    <div className="flex items-center gap-3.5 overflow-hidden">
                                        <img
                                            src={
                                                user?.avatar?.url ||
                                                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX17MoywpLOvoaXdvS41rAOKhR-Uq7Xd0Rzocjx5cJRg&s=10"
                                            }
                                            alt={user?.username}
                                            className="h-12 w-12 shrink-0 rounded-full object-cover"
                                        />
                                        <div className="truncate">
                                            <p className="truncate font-semibold text-gray-900">
                                                {user?.profile?.firstName} {user?.profile?.lastName}
                                            </p>
                                            <p className="text-xs font-medium text-blue-800">
                                                @{user?.username}
                                            </p>
                                            {user?.profile?.bio && (
                                                <p className="mt-0.5 truncate text-xs text-gray-500">
                                                    {user?.profile?.bio}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {user?.username !== profile?.data?.account?.username && <button
                                        type="button"
                                        // onClick={() => onFollowToggle?.(user._id)}
                                        className={`flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${user.isFollowing
                                            ? "border border-blue-200 bg-blue-50 text-blue-900 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                                            : "bg-blue-900 text-white hover:bg-blue-800"
                                            }`}
                                    >

                                        {user.isFollowing ? (
                                            <>
                                                <UserCheck size={14} />
                                                <span>Following</span>
                                            </>
                                        ) : (
                                            <>
                                                <UserPlus size={14} />
                                                <span>Follow</span>
                                            </>
                                        )}
                                    </button>}
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* TAB 3: FOLLOWING LIST */}
                {activeTab === "following" && (
                    <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-sm">
                        {followingList?.following?.length === 0 ? (
                            <div className="p-12 text-center text-sm text-gray-500">
                                Not following anyone yet.
                            </div>
                        ) : (
                            followingList?.following?.map((user) => (
                                <div
                                    key={user?._id}
                                    className="flex items-center justify-between gap-4 p-4 transition hover:bg-blue-50/30"
                                >
                                    <div className="flex items-center gap-3.5 overflow-hidden">
                                        <img
                                            src={
                                                user?.avatar?.url ||
                                                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX17MoywpLOvoaXdvS41rAOKhR-Uq7Xd0Rzocjx5cJRg&s=10"
                                            }
                                            alt={user?.username}
                                            className="h-12 w-12 shrink-0 rounded-full object-cover"
                                        />
                                        <div className="truncate">
                                            <p className="truncate font-semibold text-gray-900">
                                                {user?.profile?.firstName} {user?.profile?.lastName}
                                            </p>
                                            <p className="text-xs font-medium text-blue-800">
                                                @{user?.username}
                                            </p>
                                            {user?.profile?.bio && (
                                                <p className="mt-0.5 truncate text-xs text-gray-500">
                                                    {user?.profile?.bio}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        // onClick={() => onFollowToggle?.(user._id)}
                                        className={`flex shrink-0 items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition ${user.isFollowing
                                            ? "border border-blue-200 bg-blue-50 text-blue-900 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                                            : "bg-blue-900 text-white hover:bg-blue-800"
                                            }`}
                                    >
                                        {user.isFollowing ? (
                                            <>
                                                <UserCheck size={14} />
                                                <span>Following</span>
                                            </>
                                        ) : (
                                            <>
                                                <UserPlus size={14} />
                                                <span>Follow</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                )}

            </div>
        </div>
    );
}