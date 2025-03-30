import React from 'react';

interface InboxIconProps {
    className?: string;
}

const InboxIcon: React.FC<InboxIconProps> = ({ className }) => (
    <svg
        width="100"
        height="50"
        viewBox="0 0 100 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
    >
        <text
            x="10"
            y="35"
            fill="currentColor"
            fontSize="30"
            fontWeight="bold"
            fontFamily="Arial, sans-serif"
        >
            INBOX
        </text>
    </svg>
);

export default InboxIcon;
