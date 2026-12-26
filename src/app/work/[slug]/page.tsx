import { CASE_STUDIES } from "@/data/portfolioData";
import { CaseStudyClient } from "@/components/CaseStudyClient";

const SLUG_ALIAS_KEYS = [
  "hql-quantum-algo",
  "fateh-daq",
  "custom-bms",
  "cost-manufacturing-fb26",
  "formula-bharat-bpp",
];

export function generateStaticParams() {
  const slugs = new Set([
    ...CASE_STUDIES.map((c) => c.slug),
    ...SLUG_ALIAS_KEYS,
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export default function CaseStudyPage() {
  return <CaseStudyClient />;
}
