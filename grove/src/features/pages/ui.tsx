import type { ReactNode } from "react";
import { useCatalog } from "../../app/catalog";
import "./pages.css";

export function Page({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="page">
      <div className="page-head">
        <h1>{title}</h1>
        {action}
      </div>
      {children}
    </div>
  );
}

export function useSpaceCatalog() {
  const query = useCatalog();
  const catalog = query.data;
  const space = catalog?.settings.currentSpace;
  return { ...query, catalog, space };
}

export function Status({ value }: { value: string }) {
  return <span className={`chip ${value}`}>{value}</span>;
}
