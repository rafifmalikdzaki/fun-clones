import type { LibraryModel, ModelCategory } from "../content/library";

export function filterLibrary(
  models: LibraryModel[],
  query: string,
  category: ModelCategory | "all",
): LibraryModel[] {
  const needle = query.trim().toLowerCase();
  return models.filter((model) => {
    if (category !== "all" && model.category !== category) return false;
    if (!needle) return true;
    return (
      model.name.toLowerCase().includes(needle) ||
      model.publisher.toLowerCase().includes(needle) ||
      model.category.toLowerCase().includes(needle)
    );
  });
}
