import type { Metadata } from "next";
import { Aprender } from "@dulce/components/aprender/Aprender";

export const metadata: Metadata = { title: "Aprender" };

export default function PaginaAprender() {
  return <Aprender />;
}
