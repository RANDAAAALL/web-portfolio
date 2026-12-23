import CertificatesContainer from "@/components/ui/certificates-content/certificates-container";
import { pageMetadata } from "@/lib/values/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata.certificates;

export default function Certificates() {
  return <CertificatesContainer />;
}
