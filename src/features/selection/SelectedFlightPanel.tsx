import { Fragment, useEffect, useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { useSelectedFlight } from "@/features/selection/useSelectedFlight";

export const SelectedFlightPanel = () => {
  const { selectedFlight, clear } = useSelectedFlight();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!!selectedFlight);
  }, [selectedFlight]);

  if (!selectedFlight && !open) return null;

  return (
    <Fragment>
      {/* Backdrop */}
      <div
        onClick={clear}
        className={clsx(
          "fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-300 z-40",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      />

      {/* Drawer */}
      <aside
        className={clsx(
          "fixed top-0 right-0 h-full w-full md:w-105 bg-white z-50",
          "transform transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full p-6">
          {/* Header */}
          <header className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-neutral-800">
              Flight Details
            </h2>
            <button
              onClick={clear}
              className={clsx(
                "h-10 w-10 rounded-full bg-neutral-100 text-neutral-600",
                "hover:bg-neutral-200 transition cursor-pointer"
              )}
            >
              ✕
            </button>
          </header>

          {/* Content */}
          <section className="flex-1 space-y-4 text-sm text-neutral-700">
            <div className="rounded-lg border border-neutral-200 p-4">
              <div className="text-lg font-semibold text-primary mb-1">
                ${selectedFlight?.price.toFixed(2)}
              </div>
              <div className="text-neutral-600">
                {selectedFlight?.airline} · {selectedFlight?.stops} Stops ·{" "}
                {selectedFlight?.durationMin} min
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-neutral-200 p-4">
                <div className="text-neutral-500 text-xs mb-1">Stops</div>
                <div className="text-lg font-semibold">
                  {selectedFlight?.stops}
                </div>
              </div>
              <div className="rounded-lg border border-neutral-200 p-4">
                <div className="text-neutral-500 text-xs mb-1">Duration</div>
                <div className="text-lg font-semibold">
                  {Math.floor(selectedFlight?.durationMin ?? 0 / 60)}h{" "}
                  {selectedFlight?.durationMin ?? 0 % 60}m
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <footer className="pt-4 border-t border-neutral-200">
            <Button size="lg" className="w-full" onClick={() => setOpen(false)}>
              Continue to Booking
            </Button>
          </footer>
        </div>
      </aside>
    </Fragment>
  );
};
