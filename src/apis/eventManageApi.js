import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError } from "../utils/helpers";


const addEventApi = async (body) => {
    const url = `/manager/add-event`;
    const response = await axiosInstance.post(url, body);
    return response.data;
};

export const useAddEventApi = () => {

    return useMutation({
        mutationFn: addEventApi,
        onSuccess: (data) => {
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
            console.log(data)
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
/*********************************************** ***********************************************/
