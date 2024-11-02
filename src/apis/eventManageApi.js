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
            showMessage('success', "Event added successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};

/*********************************************** ***********************************************/
const editEventApi = async ({ id, ...body }) => {
    const url = `/manager/event/${id}`;
    const response = await axiosInstance.post(url, body);
    return response.data;
};

export const useEditEventApi = () => {

    return useMutation({
        mutationFn: editEventApi,
        onSuccess: () => {
            showMessage('success', "Event updated successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};

/*********************************************** ***********************************************/

const delEventApi = async (id) => {
    const url = `/manager/event/${id}?id=${id}`;
    const response = await axiosInstance.delete(url);
    return response.data;
};

export const useDelEventApi = () => {

    return useMutation({
        mutationFn: delEventApi,
        onSuccess: (data) => {
            console.log(data, 'del data')
            showMessage('success', "Event deleted successfully!");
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
    // const url = `/manager/event`;
    const url = `/manager/history`;
    const response = await axiosInstance.get(url, { params });
    return response.data?.data;
};

export const useGetEventApi = (props = { pageSize: 12, page: 1, status: 'ongoing' }) => {
    const { pageSize = 12, page = 1, status = 'ongoing' } = props;

    return useQuery({
        queryFn: () => getEventApi(props),
        queryKey: ["getEventApi", status, page, pageSize],
        enabled: !!status && !!pageSize && !!page,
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
const getDashboardApi = async (params) => {
    const url = `/manager/dashboard?page=1&search=`;
    const response = await axiosInstance.get(url, { params });
    return response.data?.events;
};

export const useGetDashboardApi = () => {
    return useQuery({
        queryFn: () => getDashboardApi(),
        queryKey: ["useGetDashboardApi"],
    });
};