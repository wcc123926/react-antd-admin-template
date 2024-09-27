import { useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError, showMessage } from "../utils/helpers";


const addEventApi = async (body) => {
    const url = `/manager/add-event`;
    const response = await axiosInstance.post(url, body);
    return response.data;
};

export const useAddEventApi = () => {

    return useMutation({
        mutationFn: addEventApi,
        onSuccess: () => {
            showMessage('success', "Venue added successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
/*********************************************** ***********************************************/

const addVenueApi = async (body) => {
    const url = `/manager/add-venue`;
    const response = await axiosInstance.post(url, body);
    return response.data;
};

export const useAddVenueApi = () => {

    return useMutation({
        mutationFn: addVenueApi,
        onSuccess: (data) => {
            showMessage('success', "Venue added successfully!");
        },
        onError: (err) => {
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
const getEventApi = async (params) => {
    const url = `/manager/history`;
    const response = await axiosInstance.get(url, { params });
    return response.data?.data;
};

export const useGetEventApi = (params) => {
    return useQuery({
        queryFn: () => getEventApi(params),
        queryKey: ["getEventApi", params],
        enabled: !!params.status
    })
};
