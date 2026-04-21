import type { MetaFunction } from "react-router";

import { HomePage } from "~/pages/home-page";

export const meta: MetaFunction = () => [
  { title: "SQL Bot" },
  { name: "description", content: "Generate database schemas, DDL, and SQL queries step by step." },
];

export default function Index() {
  return <HomePage />;
}
