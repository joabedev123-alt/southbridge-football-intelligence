export type InsightArticle = {
  id: "br" | "ar" | "mx" | "contracts";
  image: string;
  href?: string;
  date?: string;
  source?: string;
};

export const insightArticles: InsightArticle[] = [
  {
    id: "br",
    image: "/images/insight-brazil.jpg",
    date: "2026-11-15",
    source: "Southbridge Research",
  },
  {
    id: "ar",
    image: "/images/insight-argentina.jpg",
    date: "2026-11-20",
    source: "Southbridge Research",
  },
  {
    id: "mx",
    image: "/images/insight-mexico.jpg",
    date: "2026-11-28",
    source: "Southbridge Research",
  },
  {
    id: "contracts",
    image: "/images/insight-contracts.jpg",
    date: "2026-12-01",
    source: "Southbridge Research",
  },
];
