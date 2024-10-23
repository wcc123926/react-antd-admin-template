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
 * @property {'primary'|'default'|'dashed'|'link'|'text'|'ghost'} [type] - The variant type of the button, based on Ant Design's button types.
 * @property {boolean} [flexCenter] - Whether the button content is centered using flexbox.
 */

/**
 * @typedef {Object} ButtonProps
 * @property {ButtonVariants} [variants] - The variants for additional button styling.
 * @property {'primary'|'default'|'dashed'|'link'|'text'|'ghost'} [type] - The main type of the button as per Ant Design's supported types.
 * @property {React.ReactNode} children - The content to be displayed inside the button.
 * @property {React.ButtonHTMLAttributes<HTMLButtonElement>} [rest] - Any other HTML attributes for the button.
 */

/**
 * Button component using Ant Design's Button with custom variants.
 * @param {ButtonProps} props - The properties for the button component.
 * @returns {JSX.Element} The rendered button component.
 */
export const ButtonElm = ({ type = 'primary', variants, children, style, ...rest }) => {
    return (
        <Button
            type={type}
            className={buttonClasses(variants)}
            style={{
                cursor: "pointer",
                // transitionDuration: '200ms'
                ...style
            }}
            {...rest}
        >
            {children}
        </Button>
    );
};


/**
 * Usage:
 * 
 * <ButtonElm
 *    onClick={handleSubmit}
 *    variants={{ color: "primary", flexCenter: true, border: "secondary" }}
 * >Label</ButtonElm>
 */


