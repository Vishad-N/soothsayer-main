import type { Picture as Image } from "@/lib/content/types";

/* Sanity resizes and converts on request; files kept at their old addresses are served as they are */
export const imageSrc = (src: string, width: number) =>
  src.startsWith("https://cdn.sanity.io/") ? `${src}?w=${width}&fit=max&auto=format` : src;

/** A migrated or editor's picture. Its size is given where known, so text does not jump as it loads. */
export function Picture({ image, width = 1400, eager = false, className }: {
  image: Image; width?: number; eager?: boolean; className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className} src={imageSrc(image.src, width)} alt={image.alt} width={image.width} height={image.height}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
  );
}
