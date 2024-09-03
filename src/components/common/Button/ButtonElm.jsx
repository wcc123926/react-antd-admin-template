import { Button } from 'antd';
import { tv } from 'tailwind-variants';

const buttonClasses = tv({
    base: 'rounded transition-colors',
    variants: {
        color: {
            primary: 'bg-[#3554D1] text-white',
            none: ""
        },
        flexCenter: {
            true: "flex justify-center items-center gap-2"
        },
        size: {
            base: "px-3 py-1"
        },
    },
    defaultVariants: {
        color: 'primary',
        size: "base",
    },
});

/**
 * @typedef {Object} ButtonVariants
 * @property {'primary'|'secondary'|'customBlue'|'paleBlue'| 'none'} [color] - The color variant of the button.
 * @property {boolean} [flexCenter] - Whether the button has flex and centered content.
 * @property {'base'} [size] - Whether the button has flex and centered content.
 * @property {'primary'|'secondary'} [border] - The border variant of the button.
 * @property {'navyBlue'} [gradient] - The gradient variant of the button.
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
export const ButtonElm = ({ variants, children, ...rest }) => {
    return (
        <Button
            type='primary'
            className={buttonClasses(variants)}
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
