import type { IconName } from "@/components/ui/icon";

/**
 * The line icon beside each task in the compact task lists (Framer's S26, section map › "Compact
 * list"): presentation only, keyed by the task's slug, so the content library stays words and facts.
 * A task missing here is listed without an icon.
 */
export const TASK_ICONS: Record<string, IconName> = {
  "get-rssb-number": "personalcard",
  "check-contributions": "receipt-text",
  "report-missing-contributions": "message-question",
  "download-contribution-record": "document-download",
  "estimate-pension": "calculator",
  "apply-old-age-pension": "wallet-money",
  "apply-survivors-pension": "people",
  "apply-invalidity-pension": "health",
  "keep-medical-cover-after-retiring": "shield-tick",
  "life-certificate": "user-tick",
  "join-voluntary-pension": "wallet-add",
  "declare-a-work-accident": "status-warning",
  "update-details": "user-edit",
  "share-data-with-bank": "bank",
  "join-and-pay-mutuelle": "heart",
  "use-cover-at-a-facility": "hospital",
  "medicines-at-home": "home",
  "save-with-ejoheza": "save-2",
  "claim-ejoheza-benefits": "money-tick",
  "register-your-business": "building",
  "create-rssb-numbers": "user-add",
  "declare-contributions": "document-upload",
  "pay-contributions": "card-send",
  "contribution-rates": "percentage-square",
  "compliance-status": "verify",
  "clearance-certificate": "clipboard-tick",
  "claim-maternity-leave": "calendar-tick",
  "join-medical-scheme": "health",
  "manage-users": "profile-2user",
  "public-employers": "buildings",
  audits: "task-square",
  "arrears-and-penalties": "receipt",
  "become-a-partner": "hospital",
  "check-eligibility": "scan-barcode",
  "visits-and-vouchers": "receipt-add",
  eprescription: "document-text",
  "dispense-medicines": "health",
  "invoice-rssb": "receipt-edit",
  "add-practitioners": "user-add",
  "get-support": "messages-3",
};

/** The icon for a task's path ("/services/employers/pay-contributions"). */
export function taskIcon(path: string): IconName | undefined {
  return TASK_ICONS[path.split("/").filter(Boolean).pop() ?? ""];
}
