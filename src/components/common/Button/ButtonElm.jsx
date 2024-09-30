import { Button } from 'antd';
import { tv } from 'tailwind-variants';

const buttonClasses = tv({
    base: 'rounded transition-colors',
    variants: {
        color: {
            primary: 'bg-[#1668DC] text-white',
            none: ""
        },
        flexCenter: {
            true: "flex justify-center items-center gap-2"
        },
    },
    defaultVariants: {
        // color: 'primary',
    },
});

/**
 * @typedef {Object} ButtonVariants
 * @property {'primary'|'none'} [color] - The color variant of the button.
 * @property {boolean} [flexCenter] - Whether the button has flex and centered content.
 */

/**
 * @typedef {Object} ButtonProps
 * @property {ButtonVariants} [variants] - The variants for the button styling.
 * @property {React.ReactNode} children - The content inside the button.
 * @property {React.ButtonHTMLAttributes<HTMLButtonElement>} [rest] - Other button attributes.
 */

/**
 * @param {ButtonProps} props - The properties for the button component.
 * @returns {JSX.Element} The rendered button component.
 */
export const ButtonElm = ({ type = 'primary', variants, children, ...rest }) => {
    return (
        <Button
            type={type}
            className={buttonClasses(variants)}
            style={{
                cursor: "pointer"
            }}
            {...rest}
        >
            {children}
        </Button>
    )
};

/**
 * Usage:
 * 
 * <ButtonElm
 *    onClick={handleSubmit}
 *    variants={{ color: "primary", flexCenter: true, border: "secondary" }}
 * >Label</ButtonElm>
 */
