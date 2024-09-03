import { useNavigate } from "react-router-dom";
import { axiosInstance, axiosTokenless } from "./baseConfig";
import { useMutation, useQuery } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { handleError, showMessage } from "../utils/helpers";


// login
/*********************************************** ***********************************************/

const loginUser = async (loginData) => {
    const loginUrl = `/login`;
    const response = await axiosTokenless.post(loginUrl, loginData);
    return response.data;
};

export const useLogin = () => {

    const navigate = useNavigate();

    return useMutation({
        mutationFn: loginUser,
        onSuccess: (data) => {
            showMessage('success', data.message);
            Cookies.set("access_token_manager", data.access_token)
            navigate(`/`, { replace: true });
        },
        onError: (err) => {
            handleError(err);
        }
    });
};


/***Logout******************************************** ***********************************************/
export const logOut = async () => {
    const logOutUrl = `/logout`;
    const response = await axiosInstance.get(logOutUrl);
    Cookies.remove("access_token_manager")
    return response.data;
};

export const useLogOut = () => {

    const navigate = useNavigate();

    return useMutation({
        mutationFn: logOut,
        onSuccess: (data) => {
            showMessage('success', data.message);
            Cookies.remove("access_token_manager")
            navigate(`/`, { replace: true });
        },
        onError: (err) => {
            handleError(err);
        }
    });
};
