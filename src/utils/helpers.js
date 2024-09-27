import { message, Typography } from "antd";
import dayjs from "dayjs";
const { Text } = Typography;


export const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
    });
}

/**
 * @param {string} str 
 * @return {string} 
 */
export const upperFirst = (str) => {
    return str
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ')
}

/**
 * @param {'success' | 'error'} type
 * @param {string} message
 */
export const showMessage = (type, msg) => {
    if (type === 'success') {
        message.success(msg);
    } else if (type === 'error') {
        message.error(msg);
    }
};

export const handleError = (error) => {
    let message = error.response?.data?.message || 'An error occurred. Please try again.';

    // Check for "Invalid access token" message
    if (message === "Invalid access token") {
        message = "Your session has expired. Please log in again to continue.";
    }

    // Safely handle potential validation errors
    const errors = error.response?.data?.error;
    if (errors && typeof errors === 'object') {
        Object.entries(errors).forEach(([field, messages]) => {
            if (Array.isArray(messages)) {
                messages.forEach((msg) => {
                    if (msg) {
                        showMessage('error', `${field}: ${msg}`);
                    }
                });
            }
        });
    } else {
        showMessage('error', message);
    }
};



/**
 * @param {string} date
 * @return {string}
 */
export const formatDate = (date) => {
    const formattedTime = dayjs(date).format('hh:mm A, DD MMM, YYYY');
    return date ? formattedTime : noData();
}

export const displayDate = (date) => {
    const formattedTime = dayjs(date).format('DD-MM-YYYY h:mm a');
    return date ? formattedTime : noData();
}

/**
 * 
 * @param {number} usd 
 * @returns {number}
 */
export const convertAudToCents = (aud) => {
    if (isNaN(aud)) {
        throw new Error('Input must be a number');
    }
    // Ensure the input is a valid floating-point number
    const validAud = parseFloat(aud);
    // Multiply by 100 and round to nearest integer to avoid floating-point precision issues
    return Math.round(validAud * 100);
};


/**
 * 
 * @param {number} cents 
 * @returns {number}
 */
export const convertCentsToAud = (cents) => {
    if (isNaN(cents)) {
        throw new Error('Input must be a number');
    }
    // Ensure the input is a valid integer
    const validCents = parseInt(cents, 10);
    // Divide by 100 to convert to AUD and return as a number
    return validCents / 100;
};

export const noData = (str) => {
    const data = str ? str : <Text type='secondary'>N/A</Text>
    return data
}

export const highlightText = (text, searchVal) => {

    const strText = text ? text.toString() : noData();
    if (!strText || typeof strText !== 'string') return strText;

    // Remove this to see all the text that can be highlighted.
    if (!searchVal) return text;

    const regex = new RegExp(`(${searchVal})`, 'gi');
    const parts = strText?.split(regex);

    return (
        <>
            {parts.map((part, index) =>
                regex.test(part) ? (
                    <Text key={index} mark>{part}</Text>
                ) : (
                    part
                )
            )}
        </>
    );
};
