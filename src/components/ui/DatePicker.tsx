import clsx from "clsx";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css"; // Tailwind override below
import { useFormContext, Controller } from "react-hook-form";

export const DatePicker = () => {
  const { control } = useFormContext(); // or pass `form.control` prop

  return (
    <Controller
      name="date"
      control={control}
      render={({ field }) => (
        <ReactDatePicker
          {...field}
          placeholderText="Select date"
          selected={field.value ? new Date(field.value) : null}
          // Explicitly type the date parameter
          onChange={(date: Date | null) => field.onChange(date)}
          className={clsx(
            "w-full border border-border rounded-md px-4 py-2",
            "focus:outline-none focus:ring-2 focus:ring-primary"
          )}
          minDate={new Date()} // Prevent past dates
          calendarClassName="bg-surface border border-border rounded-md shadow-md"
          dateFormat="dd/MM/yyyy"
          wrapperClassName="w-full"
        />
      )}
    />
  );
};
