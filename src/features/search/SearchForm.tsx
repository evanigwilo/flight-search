import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { searchSchema, SearchParams } from "@/features/search/search.schema";
import { useSearchStore } from "@/features/search/useSearch";
import { DatePicker } from "@/components/ui/DatePicker";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/TextInput";

export const SearchForm = () => {
  const setParams = useSearchStore((s) => s.setParams);

  // Initialize form
  const form = useForm<SearchParams>({
    resolver: zodResolver(searchSchema),
  });

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(setParams)}
        className="flex flex-col md:flex-row gap-3 items-center justify-center max-w-5xl mx-auto"
      >
        <div className="flex gap-3 items-center justify-center w-full">
          {/* Origin Input */}
          <TextInput
            id="origin"
            label="Origin"
            placeholder="Origin (LHR)"
            register={form.register("origin")}
          />

          {/* Destination Input */}
          <TextInput
            id="destination"
            label="Destination"
            placeholder="Destination (JFK)"
            register={form.register("destination")}
          />
        </div>

        <div className="flex gap-3 items-center justify-center w-full">
          {/* Date Picker */}
          <DatePicker />

          {/* Submit Button */}
          <Button type="submit" variant="primary" className="w-full">
            Search
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};
