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
            showMessage('success', "Ticket added successfully!");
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
const getTicketApi = async (params) => {
    const url = `/manager/ticket`;
    const response = await axiosInstance.get(url, { params });
    return response.data?.tickets;
};

export const useGetTicketApi = (props = { pageSize: 12, page: 1 }) => {
    const { pageSize, page } = props;

    return useQuery({
        queryFn: () => getTicketApi(props),
        queryKey: ["getTicketApi", pageSize, page],
        enabled: !!pageSize && !!page,
    });
};
