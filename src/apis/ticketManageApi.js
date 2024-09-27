/*********************************************** ***********************************************/

import { useMutation } from "@tanstack/react-query";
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
