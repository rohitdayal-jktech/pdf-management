import { cva } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white hover:bg-primary/90 dark:bg-primary-dark dark:hover:bg-primary-dark/90 focus:ring-primary",
        destructive:
          "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500",
        secondary:
          "bg-secondary text-white hover:bg-secondary/90 dark:bg-secondary-dark dark:hover:bg-secondary-dark/90 focus:ring-secondary",
        ghost: "hover:bg-gray-200 dark:hover:bg-gray-700 focus:ring-gray-400",
      },
      size: {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-3 rounded-md",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export const Button = ({ className, variant, size, ...props }) => {
  return (
    <button
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
};
