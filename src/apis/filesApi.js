import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError, showMessage } from "../utils/helpers";

export const uploadArtist = async (formData) => {
    const url = `/manager/upload-image`;
    const response = await axiosInstance.post(url, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data?.data;
};
export const useUploadArtist = () => {

    return useMutation({
        mutationFn: uploadArtist,
        onSuccess: () => {
            showMessage("success", "File uploaded successfully!")
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
