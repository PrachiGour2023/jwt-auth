import { apiInstance } from "./apiInstance"

export const userServices = {
    userProfile: async () => {
        const response = await apiInstance.get('/social-media/profile');
        return response?.data;
    },
    updateProfile: async (payload: any) => {
        const response = await apiInstance.patch('/social-media/profile', payload);
        return response?.data;
    },
    updateCoverImage: async (payload: any) => {
        const response = await apiInstance.patch('/social-media/profile/cover-image', payload, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }

        });
        return response?.data;
    },
    updateAvatar: async (payload: any) => {
        const response = await apiInstance.patch('/users/avatar', payload, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
        return response?.data
    },
    getUserProfile: async (username: string) => {
        const response = await apiInstance.get(`/social-media/profile/u/${username}`)
        return response?.data;
    },
    getFollowerList: async (username: string) => {
        const response = await apiInstance.get(`/social-media/follow/list/followers/${username}`)
        return response?.data?.data;
    },
    getFollowingList: async (username: string) => {
        const response = await apiInstance.get(`/social-media/follow/list/following/${username}`)
        return response?.data?.data;
    },
    getActivity: async () => {
        const response = await apiInstance.get('/social-media/activities');
        return response?.data;
    },
    deleteActivity: async (id: string) => {
        const response = await apiInstance.delete(`/social-media/activities/${id}`)
        return response;
    },
    clearAllActivity: async () => {
        const response = await apiInstance.delete('/social-media/activities/clear-all-activities');
        return response;
    }
}
