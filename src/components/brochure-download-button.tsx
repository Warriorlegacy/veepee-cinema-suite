import { FileDown } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const BROCHURE = "/VEEPEE_Engineers_Capability_Statement.pdf";

/**
 * Direct download of the capability statement. A plain anchor means the
 * browser handles the file; no fetch, no spinner, no failed API route.
 */
export function BrochureDownloadButton({
  className,
  label = "Download brochure (PDF)",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={BROCHURE}
      download="VEEPEE-Engineers-Capability-Statement.pdf"
      onClick={() => trackEvent("brochure_download")}
      className={className ?? "btn btn-secondary"}
      aria-label="Download the VEEPEE Engineers capability statement as a PDF"
    >
      <FileDown className="h-4 w-4" aria-hidden />
      {label}
    </a>
  );
}
