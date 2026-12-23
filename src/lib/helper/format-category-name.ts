export function formatCategoryName(category: string) {
  const formatted = category.replace(/_/g, " ").replace(/\s+/g, " ");

  let hasSeparator = false;

  return formatted
    .split(" ")
    .map((word) => {
      if (word.toLowerCase() === "ai") {
        return "AI";
      }
      const capitalized = word.charAt(0).toUpperCase() + word.slice(1);
      if (!hasSeparator && word.toLowerCase() === "trip") {
        hasSeparator = true;
        return capitalized + " –";
      }
      return capitalized;
    })
    .join(" ");
}
