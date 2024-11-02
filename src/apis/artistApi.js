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

const editArtistApi = async ({ id, formData }) => {
    const url = `/manager/artists/${id}`;
    const response = await axiosInstance.post(url, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const useEditArtistApi = () => {

    return useMutation({
        mutationFn: editArtistApi,
        onSuccess: () => {
            showMessage('success', "Artist Updated successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
/*********************************************** ***********************************************/

const artistApi = async (params) => {
    const url = `/manager/artists`;
    const response = await axiosInstance.get(url, { params });
    return response.data?.data;
};

export const useArtistApi = (props = { pageSize: 12, page: 1 }) => {
    const { pageSize, page } = props;

    return useQuery({
        queryFn: () => artistApi(props),
        queryKey: ["artistApi", page, pageSize],
        enabled: !!pageSize && !!page,
    });
};


/*********************************************** ***********************************************/

const delArtistApi = async (id) => {
    const url = `/manager/artists/${id}`;
    const response = await axiosInstance.delete(url);
    return response.data;
};

export const useDelArtistApi = () => {

    return useMutation({
        mutationFn: delArtistApi,
        onSuccess: (data) => {
            showMessage('success', "Artist deleted successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};