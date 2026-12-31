import Image from "next/image";

const LOGO_WIDTH = 572;
const LOGO_HEIGHT = 528;

export function Logo({
  height = 48,
  priority = false,
}: {
  height?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/lucid-elegance-logo.png"
      alt="Lucid Elegance — Private Brand & Experience Consultancy"
      width={Math.round((height * LOGO_WIDTH) / LOGO_HEIGHT)}
      height={height}
      priority={priority}
      quality={90}
      className="block shrink-0"
      style={{ height, width: "auto" }}
    />
  );
}
