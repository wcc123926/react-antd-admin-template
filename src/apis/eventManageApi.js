import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError } from "../utils/helpers";


const addEventApi = async (body) => {
    const url = `/`;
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
