import { useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError, showMessage } from "../utils/helpers";

const addTicketApi = async (body) => {
    const url = `/manager/add-ticket`;
    const response = await axiosInstance.post(url, body);
    return response.data;
};

export const useAddTicketApi = () => {

    return useMutation({
        mutationFn: addTicketApi,
        onSuccess: (data) => {
            showMessage('success', data.message);
        },
        onError: (err) => {
            console.log("ran error")
            handleError(err);
        }
    });
};


/*********************************************** ***********************************************/
/**
 *
 * @typedef {Object} Params
 * @property {'completed'|'pending'|'ongoing'} status - The status of the event, either 'completed' or 'pending'.
 * 
 * @param {Params} params - The parameters for the API call.
 * @returns {Promise<Object>} The response data from the API.
 */
const getTicketApi = async () => {
    const url = `/manager/ticket`;
    const response = await axiosInstance.get(url);
    return response.data;
};

export const useGetTicketApi = () => {
    return useQuery({
        queryFn: () => getTicketApi(),
        queryKey: ["getTicketApi"],
    });
};
