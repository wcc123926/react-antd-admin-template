import { AuthError } from "@supabase/supabase-js";
import { message, Typography } from "antd";
import dayjs from "dayjs";
const { Text } = Typography;


export const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
    });
}

export const upperFirst = (str: string) => {
    return str
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
}

interface MessageType {
    type: 'success' | 'error',
    msg: string
}
export const showMessage = ({ type, msg }: MessageType) => {
    if (type === 'success') {
        message.success(msg);
    } else if (type === 'error') {
        message.error(msg);
    }
};

interface QueryFnError {
    error: unknown; // Use unknown initially for type safety
}

export const handleError = (errorResponse: unknown) => {
    let message = 'An unknown error occurred. Please try again.';

    // Check if the received errorResponse has the expected { error: ... } structure
    if (
        typeof errorResponse === 'object' &&
        errorResponse !== null &&
        'error' in errorResponse
    ) {
        const actualError = (errorResponse as QueryFnError).error;

        // Check if the actualError is an instance of AuthError or has a message property
        if (actualError instanceof AuthError) {
            // It's specifically a Supabase AuthError
            message = actualError.message;
        } else if (
            typeof actualError === 'object' &&
            actualError !== null &&
            'message' in actualError &&
            typeof (actualError as { message: unknown }).message === 'string'
        ) {
            // It might be some other error object with a message property
            message = (actualError as { message: string }).message;
        } else if (actualError instanceof Error) {
            // Fallback for generic Error instances
            message = actualError.message;
        }
    } else if (errorResponse instanceof Error) {
        // Handle cases where the error caught might not be the queryFn structure
        message = errorResponse.message;
    }

    showMessage({ type: "error", msg: message });
};


export const formatDateEmail = (date: string | Date): string => {
    const now = dayjs();
    const d = dayjs(date);

    return now.diff(d, 'hour') < 24
        ? d.format('h:mm A')
        : now.year() === d.year()
            ? d.format('MMM D')
            : d.format('MM/DD/YYYY');
};

export const noData = (str?: string) => {
    const data = str ? str : <Text type='secondary'>N/A</Text>
    return data
}

function binaryStringToBlob(binaryString: string, mimeType: string) {
    const byteArray = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        byteArray[i] = binaryString.charCodeAt(i);
    }
    return new Blob([byteArray], { type: mimeType });
}

export const binaryToURL = (audioStr: string, mimeType: string) => {
    const blob = binaryStringToBlob(audioStr, mimeType);
    const url = URL.createObjectURL(blob);
    return url;
}