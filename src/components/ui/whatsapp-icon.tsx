/**
 * Re-export the canonical bare-glyph WhatsApp icon.
 * All call sites that need a wrapper (circular bg, colored bg, etc.)
 * should compose it inline — each site's wrapper styling is different.
 */
export { WhatsAppIcon } from "@/components/ui/icons/whatsapp";
