interface ImageProp {
    url: string,
    localPath: string,
    _id: string
}

export interface PostData {
    _id: string;
    content: string;
    images: ImageProp[];
    author: {
        _id: string;
        coverImage: ImageProp;
        firstName: string;
        lastName: string;
        bio: string;
        dob: string;
        location: string;
        countryCode: string;
        phoneNumber: string;
        owner: string;
        account: {
            _id: string;
            avatar: ImageProp;
            username: string;
            email: string;
        }
    }
    createdAt: string;
    comments: number;
    likes: number;
    isLiked: boolean;
    isBookmarked: boolean;
}

export interface CommentState {
    _id: string;
    content: string;
    postId: string;
    author: {
        _id: string;
        firstName: string;
        lastName: string;
        account: {
            _id: string;
            avatar: ImageProp;
            username: string;
            email: string;
        }
    },
    createdAt: string;
    likes: number;
    isLiked: boolean;
}