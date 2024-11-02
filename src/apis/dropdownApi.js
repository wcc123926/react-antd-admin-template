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
/*************************************************************************************************** */

const venueDropApi = async () => {
    const url = `/manager/get-venues`;
    const response = await axiosInstance.get(url);
    return response.data;
};

export const useVenueDropApi = (trigger) => {
    return useQuery({
        queryFn: () => venueDropApi(),
        queryKey: ["venueDropApi"],
        enabled: !!trigger
    })
};

/*************************************************************************************************** */
const eventCategoryApi = async () => {
    const url = `/manager/get-category`;
    const response = await axiosInstance.get(url);
    return response.data;
};

export const useEventCategoryApi = (trigger) => {
    return useQuery({
        queryFn: () => eventCategoryApi(),
        queryKey: ["eventCategoryApi"],
        enabled: !!trigger
    })
};
/*************************************************************************************************** */

const artistDropApi = async () => {
    const url = `/manager/get-artists`;
    const response = await axiosInstance.get(url);
    return response.data?.artists;
};

export const useArtistDropApi = (trigger) => {
    return useQuery({
        queryFn: () => artistDropApi(),
        queryKey: ["artistDropApi"],
        enabled: !!trigger
    })
};
