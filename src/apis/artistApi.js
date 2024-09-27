import { useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError, showMessage } from "../utils/helpers";


const addArtistApi = async (formData) => {
    const url = `/manager/add-artist`;
    const response = await axiosInstance.post(url, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const useAddArtistApi = () => {

    return useMutation({
        mutationFn: addArtistApi,
        onSuccess: () => {
            showMessage('success', "Artist added successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
/*********************************************** ***********************************************/

const artistApi = async () => {
    const url = `/manager/get-artists`;
    const response = await axiosInstance.get(url);
    return response.data;
};

export const useArtistApi = (trigger) => {
    return useQuery({
        queryFn: () => artistApi(),
        queryKey: ["artistApi"],
        enabled: !!trigger
    })
};
