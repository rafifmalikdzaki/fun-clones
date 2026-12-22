import { createRouter, hashHistory } from "@solidjs/router";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Pricing from "./pages/Pricing";
import Library from "./pages/Library";
import Security from "./pages/Security";
import { CustomerStory, CustomersIndex } from "./pages/Customers";
import { BlogIndex, BlogPost } from "./pages/Blog";
import { ArticlePage, ArticlesIndex } from "./pages/Articles";
import { Careers, ResourceType, ResourcesIndex } from "./pages/Resources";
import Talk from "./pages/Talk";
import Brand from "./pages/Brand";
import { DigitalDownload, HarnessGuide, InferenceEngineering } from "./pages/Books";
import Legal from "./pages/Legal";
import { Thanks, Vdp } from "./pages/SecurityExtra";
import { NotFound, Stub } from "./pages/Stub";

export const Router = createRouter({
  history: hashHistory(),
  routes: [
    { path: "/", component: Home },
    { path: "/products/:slug", component: Product },
    { path: "/pricing", component: Pricing },
    { path: "/library", component: Library },
    { path: "/security", component: Security },
    { path: "/security/vdp", component: Vdp },
    { path: "/security/thanks", component: Thanks },
    { path: "/resources/customers", component: CustomersIndex },
    { path: "/resources/customers/:slug", component: CustomerStory },
    { path: "/blog", component: BlogIndex },
    { path: "/blog/category/:category", component: BlogIndex },
    { path: "/blog/:slug", component: BlogPost },
    { path: "/articles", component: ArticlesIndex },
    { path: "/articles/:slug", component: ArticlePage },
    { path: "/resources", component: ResourcesIndex },
    { path: "/resources/type/guide", component: () => <ResourceType kind="guide" title="Guides" /> },
    { path: "/resources/type/webinar", component: () => <ResourceType kind="webinar" title="Webinars" /> },
    { path: "/resources/type/event", component: () => <ResourceType kind="event" title="Events" /> },
    { path: "/resources/changelog", component: () => <ResourceType kind="changelog" title="Changelog" /> },
    { path: "/resources/careers", component: Careers },
    { path: "/talk-to-us", component: Talk },
    { path: "/talk-to-us/:variant", component: Talk },
    { path: "/brand", component: Brand },
    { path: "/inference-engineering", component: InferenceEngineering },
    { path: "/inference-engineering/digital-download", component: DigitalDownload },
    { path: "/harness-engineering-guide", component: HarnessGuide },
    { path: "/privacy-policy", component: Legal },
    { path: "/terms-and-conditions", component: Legal },
    { path: "/service-level-agreement", component: Legal },
    { path: "/research", component: () => <Stub kind="research" /> },
    { path: "/docs", component: () => <Stub kind="docs" /> },
    { path: "/login", component: () => <Stub kind="login" /> },
    { path: "/status", component: () => <Stub kind="status" /> },
    { path: "/github", component: () => <Stub kind="github" /> },
    { path: "/linkedin", component: () => <Stub kind="linkedin" /> },
    { path: "/x", component: () => <Stub kind="x" /> },
    { path: "*404", component: NotFound },
  ],
});
