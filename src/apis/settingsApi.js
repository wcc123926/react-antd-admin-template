import { useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError, showMessage } from "../utils/helpers";


/***************************************** PROFILE ***********************************************/
export const updateProfile = async (body) => {
    const url = `/profile-update`;
    const response = await axiosInstance.post(url, body);
    return response.data;
};

export const useUpdateProfile = () => {

    return useMutation({
        mutationFn: updateProfile,
        onSuccess: (data) => {
            showMessage('success', data.message);
        },
        onError: (err) => {
            handleError(err);
        }
    });
};


/*********************************************** ***********************************************/
const getProfile = async () => {
    const url = `/profile`;
    const response = await axiosInstance.get(url);
    return response.data;
};

export const useGetProfile = () => {
    return useQuery({
        queryFn: getProfile,
        queryKey: ["getProfile"],
    })
};


/*********************************************** ***********************************************/
export const uploadImg = async (formData) => {
    console.log(formData, "FormData");
    const url = `/profile-image`;
    const response = await axiosInstance.post(url, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};
export const useUploadImg = () => {

    return useMutation({
        mutationFn: uploadImg,
        onSuccess: (data) => {
            showMessage('success', data.message);
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
