import { forwardRef, InputHTMLAttributes } from "react";
import clsx from "clsx";
import { UseFormRegisterReturn } from "react-hook-form";

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  register?: UseFormRegisterReturn;
  className?: string;
}

/**
 * Reusable, modern text input component.
 * - Works with React Hook Form
 * - Uses Tailwind design tokens
 * - Accessible with sr-only labels
 */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, register, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        <label htmlFor={props.id} className="sr-only">
          {label}
        </label>
        <input
          {...props}
          {...register}
          // Merge React Hook Form ref with forwardRef
          ref={(e) => {
            register?.ref(e);
            if (ref) {
              if (typeof ref === "function") ref(e);
              else
                (
                  ref as React.MutableRefObject<HTMLInputElement | null>
                ).current = e;
            }
          }}
          className={clsx(
            "col-span-2 md:col-span-1 border border-border rounded-md w-full",
            "px-4 py-2 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary",
            className
          )}
        />
      </div>
    );
  }
);

TextInput.displayName = "TextInput";
