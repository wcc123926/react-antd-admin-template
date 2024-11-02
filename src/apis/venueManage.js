import { useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "./baseConfig";
import { handleError, showMessage } from "../utils/helpers";


const editVenueApi = async ({ id, ...body }) => {
    const url = `/manager/venues/${id}`;
    const response = await axiosInstance.post(url, body);
    return response.data;
};

export const useEditVenueApi = () => {

    return useMutation({
        mutationFn: editVenueApi,
        onSuccess: (data) => {
            showMessage('success', "Venue edited successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};

/*********************************************** ***********************************************/

const getVenueApi = async (params) => {
    const url = `/manager/venues`;
    const response = await axiosInstance.get(url, { params });
    return response.data?.venue;
};

export const useGetVenueApi = (props = { pageSize: 12, page: 1 }) => {
    const { pageSize, page } = props;
    console.log(props, 'prop')
    return useQuery({
        queryFn: () => getVenueApi(props),
        queryKey: ["getVenueApi", pageSize, page],
        enabled: !!pageSize && !!page,
    });
};

/*********************************************** ***********************************************/

const delVenueApi = async (id) => {
    const url = `/manager/venues/${id}?id=${id}`;
    const response = await axiosInstance.delete(url);
    return response.data;
};

export const useDelVenueApi = () => {

    return useMutation({
        mutationFn: delVenueApi,
        onSuccess: (data) => {
            showMessage('success', "Venue deleted successfully!");
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
