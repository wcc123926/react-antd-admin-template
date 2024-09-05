import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";


const ticketCatDropApi = async () => {
    const url = `/manager/get-ticket-category`;
    const response = await axiosInstance.get(url);
    return response.data;
};

export const useTicketCatDropApi = (trigger) => {
    return useQuery({
        queryFn: () => ticketCatDropApi(),
        queryKey: ["ticketCatDropApi"],
        enabled: !!trigger
    })
};
