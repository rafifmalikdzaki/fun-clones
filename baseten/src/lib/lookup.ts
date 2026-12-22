import { articleBySlug } from "../content/articles";
import { postBySlug } from "../content/blog";
import { customerBySlug } from "../content/customers";
import { legalBySlug } from "../content/legal";
import { productBySlug } from "../content/products";
import { talkBySlug } from "../content/talk";

export type ContentKind = "product" | "customer" | "blog" | "article" | "legal" | "talk";

export function lookupContent(kind: ContentKind, slug: string) {
  switch (kind) {
    case "product":
      return productBySlug(slug);
    case "customer":
      return customerBySlug(slug);
    case "blog":
      return postBySlug(slug);
    case "article":
      return articleBySlug(slug);
    case "legal":
      return legalBySlug(slug);
    case "talk":
      return talkBySlug(slug);
    default: {
      const exhaustive: never = kind;
      return exhaustive;
    }
  }
}
