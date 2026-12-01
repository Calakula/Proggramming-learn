// Статический экспорт для GitHub Pages.
// NEXT_PUBLIC_BASE_PATH задаётся в GitHub Actions (имя репозитория), локально пустой.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};
