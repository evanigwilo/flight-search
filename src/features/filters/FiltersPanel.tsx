import { useState } from "react";
import { HiOutlineAdjustments } from "react-icons/hi";
import clsx from "clsx";
import { useFiltersStore } from "@/features/filters/filters.store";

export const FiltersPanel = () => {
  const [open, setOpen] = useState(false);
  const { maxPrice, stops, airlines, maxDurationMin } = useFiltersStore();
  const set = useFiltersStore.setState;

  return (
    <aside className="border border-border rounded-md md:sticky md:top-24 bg-surface overflow-hidden">
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className={clsx(
          "md:hidden w-full px-4 py-3 text-left font-semibold flex items-center justify-between",
          "text-neutral-900 bg-surface hover:bg-neutral-50 transition rounded-t-md"
        )}
      >
        <span>Filters</span>
        <HiOutlineAdjustments className="h-5 w-5 md:hidden" />
      </button>

      <div className={`${open ? "block" : "hidden"} md:block p-4 space-y-6`}>
        {/* Max Price */}
        <fieldset>
          <legend className="text-sm font-medium text-neutral-700">
            Max Price: ${maxPrice}
          </legend>
          <input
            type="range"
            min={100}
            max={5000}
            value={maxPrice}
            onChange={(e) => set({ maxPrice: Number(e.target.value) })}
            className="w-full accent-primary"
          />
        </fieldset>

        {/* Stops */}
        <fieldset>
          <legend className="text-sm font-medium text-neutral-700">
            Stops
          </legend>
          <div className="flex gap-3">
            {[0, 1, 2].map((s) => (
              <label
                key={s}
                className="flex items-center gap-1 text-sm text-neutral-900"
              >
                <input
                  type="checkbox"
                  checked={stops.includes(s)}
                  onChange={(e) =>
                    set({
                      stops: e.target.checked
                        ? [...stops, s]
                        : stops.filter((x) => x !== s),
                    })
                  }
                  className="accent-primary"
                />
                {s}
              </label>
            ))}
          </div>
        </fieldset>

        {/* Airlines */}
        <fieldset>
          <legend className="text-sm font-medium text-neutral-700">
            Airlines
          </legend>
          <input
            type="text"
            placeholder="BA, DL"
            value={airlines.join(", ")}
            onChange={(e) =>
              set({
                airlines: e.target.value
                  .split(",")
                  .map((a) => a.trim())
                  .filter(Boolean),
              })
            }
            className="w-full border border-border rounded-md px-3 py-2 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </fieldset>

        {/* Max Duration */}
        <fieldset>
          <legend className="text-sm font-medium text-neutral-700">
            Max Duration: {maxDurationMin} min
          </legend>
          <input
            type="range"
            min={60}
            max={24 * 60 * 3}
            step={30}
            value={maxDurationMin}
            onChange={(e) => set({ maxDurationMin: Number(e.target.value) })}
            className="w-full accent-primary"
          />
        </fieldset>
      </div>
    </aside>
  );
};
