import { tv } from 'tailwind-variants';

const buttonClasses = tv({
    base: 'rounded transition-colors',
    variants: {
        color: {
            primary: 'bg-[#3554D1] text-white hover:bg-[#0A58CA]',
            secondary: 'bg-[#13357B] text-white hover:bg-[#0A58CA]',
            customBlue: 'bg-[#0D2857] text-white hover:bg-[#0A58CA]',
            paleBlue: 'bg-[#F5F6FD] text-[#051036] hover:bg-[#0A58CA]',
            none: "bg-transparent text-[#051036]"
        },
        flexCenter: {
            true: "flex justify-center items-center gap-2"
        },
        size: {
            base: "px-3 py-1"
        },
        border: {
            primary: 'border-2 border-[#3554D1]',
            secondary: 'border-2 border-[#4318BF]',
        },
        gradient: {
            navyBlue: 'bg-gradient-to-r from-[rgba(12,22,64,0.8)] to-[rgba(12,22,64,0.4)] text-white'
        }
    },
    defaultVariants: {
        color: 'primary',
        size: "base"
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
        <button
            className={buttonClasses(variants)}
            {...rest}
        >
            {children}
        </button>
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
