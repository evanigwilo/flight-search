import {
  createRouter,
  createRootRoute,
  createRoute,
} from "@tanstack/react-router";
import { FiltersPanel } from "@/features/filters/FiltersPanel";
import { SelectedFlightPanel } from "@/features/selection/SelectedFlightPanel";
import { FlightsSection } from "@/features/flights/FlightsSection";
import { SearchHeader } from "@/features/search/SearchHeader";

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-surface text-neutral-900 font-sans">
      {/* Sticky search bar */}
      <SearchHeader />

      {/* Main content grid */}
      <main className="p-4 md:p-6 grid grid-cols-1 gap-4 md:grid-cols-[280px_1fr]">
        {/* Filters: appear first on mobile, sidebar on desktop */}
        <aside className="order-1 md:order-1">
          <FiltersPanel />
        </aside>

        {/* Primary content: below filters on mobile, right of sidebar on desktop */}
        <section className="order-2 md:order-2 space-y-6">
          <FlightsSection />
          <article>
            <SelectedFlightPanel />
          </article>
        </section>
      </main>
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => null,
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([indexRoute]),
});
