import {
  createRootRoute,
  createRoute,
  createRouter,
  createHashHistory,
  Outlet,
} from "@tanstack/react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Hero } from "../sections/Hero";
import { Intro } from "../sections/Intro";
import { Benchmarks, CompareTable } from "../sections/Benchmarks";
import { Specs, Pricing, Evidence } from "../sections/Details";
import { Features, Reproduce } from "../sections/Features";
import { Traces, About } from "../sections/Traces";
import { Availability, FaqSection, PreFooter } from "../sections/Closing";

function FlashPage() {
  return (
    <>
      <Hero />
      <Intro />
      <Benchmarks />
      <CompareTable />
      <Specs />
      <Pricing />
      <Evidence />
      <Features />
      <Reproduce />
      <Traces />
      <About />
      <Availability />
      <FaqSection />
      <PreFooter />
    </>
  );
}

const root = createRootRoute({
  component: () => (
    <div className="app-shell">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  ),
});

const routeTree = root.addChildren([
  createRoute({ getParentRoute: () => root, path: "/", component: FlashPage }),
]);

export const router = createRouter({ routeTree, history: createHashHistory() });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
