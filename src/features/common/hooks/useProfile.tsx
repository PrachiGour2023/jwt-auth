import { useQuery } from "@tanstack/react-query";
import { userServices } from "../../../services/userServices";

export const useProfile = () => {

    const { data: profile, isPending } = useQuery({
        queryKey: ['profile'],
        queryFn: () => userServices.userProfile(),
        staleTime: 1000 * 60 * 1
    })

    return { profile, isPending }
}