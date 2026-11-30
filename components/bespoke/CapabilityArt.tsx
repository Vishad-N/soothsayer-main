import { OnScreen } from "@/components/OnScreen";
import { capabilityMarkup } from "@/lib/art/capabilities";
import "./capability-art.css";

/** The drawing for a capability, on its own lit stage. Used on /bespoke-ai and atop each capability page. */
export function CapabilityArt({ id }: { id: string }) {
  return <div className="cv-stage"><OnScreen className="cv" markup={capabilityMarkup(id)} /></div>;
}
