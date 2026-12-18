import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postServices } from '../../../services/postServices';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ThumbsUp, MessageSquareText, Forward, Bookmark } from 'lucide-react';
import { Link } from 'react-router';
import { useProfile } from '../../common/hooks/useProfile';
import PostAssistant from '../components/PostAssitant';

const CreatePost = () => {

    const navigate = useNavigate();
    const [images, setImages] = useState<File[]>([]);
    const [content, setContent] = useState<string>('');
    const queryClient = useQueryClient();
    const { profile } = useProfile();

    const { mutate, isPending, isError, error: apiError } = useMutation({
        mutationFn: postServices.createPost,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["posts"] });
            setContent("");
            setImages([]);
            navigate("/dashboard")
        },
    })

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (images.length === 5) return;
        const selectFiles = Array.from(e.target.files ?? []);
        setImages((prev) => [...prev, ...selectFiles]);
        e.target.value = ""
    }

    const removeImage = (index: number) => {
        setImages((prev) => prev.filter((_, i) => i !== index))
    }

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (!content.trim()) return;

        const formData = new FormData();
        formData.append("content", content);
        images.forEach((image) => formData.append("images", image))
        mutate(formData)
    }

    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
            {/* ── Sticky Top Header ── */}
            <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <Link
                            to="/"
                            aria-label="Go back"
                            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-lg font-bold leading-tight text-slate-900">
                                Create Post
                            </h1>
                            <p className="hidden text-xs text-slate-500 sm:block">
                                Follow the steps below to write, attach media, and preview before publishing.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="submit"
                            disabled={isPending || (!content?.trim() && images.length === 0)}
                            onClick={handleSubmit}
                            className="inline-flex min-w-[104px] items-center justify-center rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isPending ? (
                                <span className="flex items-center gap-2">
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    Posting...
                                </span>
                            ) : (
                                "Publish Post"
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Main Two-Column Workspace ── */}
            <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:p-8">

                {/* ── LEFT COLUMN: Creation Steps (7 cols) ── */}
                <section className="space-y-6 lg:col-span-7">

                    {/* STEP 1: Write Content */}
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                                    1
                                </span>
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-900">
                                        Write Your Post
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        Share an update, ask a question, or use the AI assistant to draft and refine your message.
                                    </p>
                                </div>
                            </div>
                            <span className="hidden rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700 sm:inline-block">
                                Public
                            </span>
                        </div>

                        <div className="p-6">
                            {/* Author Row */}
                            <div className="mb-4 flex items-center gap-3">
                                <img
                                    src={profile?.data?.account?.avatar?.url || "/default-avatar.png"}
                                    alt="User avatar"
                                    className="h-10 w-10 rounded-full border border-slate-200 object-cover"
                                />
                                <div>
                                    <h3 className="text-sm font-semibold text-slate-900">
                                        {profile?.data?.account?.username || "Your Name"}
                                    </h3>
                                    <p className="text-xs text-slate-500">Posting to Anyone</p>
                                </div>
                            </div>

                            {/* AI Post Assistant / Editor */}
                            <PostAssistant content={content} setContent={setContent} />

                            {/* API Error Alert */}
                            {isError && (
                                <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                                    <span className="font-semibold">Error:</span>
                                    <span>{apiError?.message || "Something went wrong. Please try again."}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* STEP 2: Add Photos */}
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/60 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                                    2
                                </span>
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-900">
                                        Add Photos <span className="font-normal text-slate-400">(Optional)</span>
                                    </h2>
                                    <p className="text-xs text-slate-500">
                                        Upload up to 5 images in PNG, JPG, or WEBP format. The first image appears as the main cover.
                                    </p>
                                </div>
                            </div>
                            <span className="shrink-0 rounded-full bg-slate-200/70 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                                {images.length} / 5
                            </span>
                        </div>

                        <div className="p-6">
                            {images.length === 0 ? (
                                /* Empty State Dropzone */
                                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/70 px-6 py-10 text-center transition hover:border-blue-500 hover:bg-blue-50/40">
                                    <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl font-light text-blue-700">
                                        +
                                    </span>
                                    <span className="text-sm font-semibold text-slate-800">
                                        Click to upload photos
                                    </span>
                                    <span className="mt-1 text-xs text-slate-500">
                                        You can select multiple images at once (max 5)
                                    </span>
                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        multiple
                                        disabled={isPending}
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                            ) : (
                                /* Selected Images Grid */
                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {images.map((file, index) => (
                                        <div
                                            key={index}
                                            className="group relative aspect-square overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                                        >
                                            <img
                                                src={URL.createObjectURL(file)}
                                                alt={`Preview ${index + 1}`}
                                                className="h-full w-full object-cover"
                                            />
                                            {index === 0 && (
                                                <span className="absolute bottom-2 left-2 rounded bg-black/65 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                                                    Cover
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                disabled={isPending}
                                                onClick={() => removeImage(index)}
                                                aria-label={`Remove image ${index + 1}`}
                                                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-xs text-white transition hover:bg-red-600"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}

                                    {/* Compact Add More Tile */}
                                    {images.length < 5 && (
                                        <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-600 transition hover:border-blue-500 hover:bg-blue-50/50 hover:text-blue-700">
                                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200/80 text-xl font-medium">
                                                +
                                            </span>
                                            <span className="text-xs font-semibold">Add More</span>
                                            <span className="text-[11px] text-slate-400">
                                                {5 - images.length} left
                                            </span>
                                            <input
                                                type="file"
                                                accept="image/png,image/jpeg,image/webp"
                                                multiple
                                                disabled={isPending}
                                                onChange={handleImageChange}
                                                className="hidden"
                                            />
                                        </label>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* ── RIGHT COLUMN: Live Preview (5 cols) ── */}
                <aside className="lg:col-span-5">
                    <div className="sticky top-24 space-y-4">

                        {/* Section Label */}
                        <div className="flex items-center justify-between px-1">
                            <div>
                                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                                    Live Preview
                                </h2>
                                <p className="text-xs text-slate-400">
                                    This is how your post will appear in the feed.
                                </p>
                            </div>
                            <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Live
                            </span>
                        </div>

                        {/* Feed Post Card */}
                        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            {/* Author Header */}
                            <div className="flex items-start justify-between p-4 pb-3">
                                <div className="flex items-center gap-3">
                                    <img
                                        src={profile?.data?.account?.avatar?.url || "/default-avatar.png"}
                                        alt="User avatar"
                                        className="h-11 w-11 rounded-full border border-slate-100 object-cover"
                                    />
                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-900">
                                            {profile?.data?.account?.username || "Your Name"}
                                        </h4>
                                        <p className="text-xs text-slate-500">Just now • Anyone</p>
                                    </div>
                                </div>
                            </div>

                            {/* Caption Preview */}
                            <div className="px-4 pb-3">
                                {content?.trim() ? (
                                    <p className="whitespace-pre-line break-words text-sm leading-relaxed text-slate-800">
                                        {content}
                                    </p>
                                ) : (
                                    <p className="rounded-lg bg-slate-50 p-3 text-sm italic text-slate-400">
                                        Start typing to see your post preview here...
                                    </p>
                                )}
                            </div>

                            {/* Images Grid Preview */}
                            {images.length > 0 && (
                                <div
                                    className={`grid gap-0.5 bg-slate-100 ${images.length === 1 ? "grid-cols-1" : "grid-cols-2"
                                        }`}
                                >
                                    {images.slice(0, 4).map((file, index) => (
                                        <div
                                            key={index}
                                            className={`relative overflow-hidden bg-slate-200 ${images.length === 1 ? "max-h-96" : "aspect-square"
                                                } ${images.length === 3 && index === 0
                                                    ? "col-span-2 aspect-video"
                                                    : ""
                                                }`}
                                        >
                                            <img
                                                src={URL.createObjectURL(file)}
                                                alt={`Post preview ${index + 1}`}
                                                className="h-full w-full object-cover"
                                            />
                                            {index === 3 && images.length > 4 && (
                                                <div className="absolute inset-0 flex items-center justify-center bg-black/55 text-xl font-bold text-white">
                                                    +{images.length - 4}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Engagement Bar */}
                            <div className="flex items-center justify-between border-t border-slate-100 px-3 py-2 text-xs font-medium text-slate-500">
                                <span className="flex rounded-md px-3 py-1.5 gap-1"><ThumbsUp size={16}  />Like</span>
                                <span className="flex rounded-md px-3 py-1.5 gap-1"><MessageSquareText size={16} />Comment</span>
                                <span className="flex rounded-md px-3 py-1.5 gap-1"><Forward size={16} />Share</span>
                                <span className="flex rounded-md px-3 py-1.5 gap-1"><Bookmark size={16} />Save</span>
                            </div>
                        </article>
                    </div>
                </aside>
            </main>
        </div>
    )
}

export default CreatePost