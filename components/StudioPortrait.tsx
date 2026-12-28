import Image from "next/image";

export function StudioPortrait({
  className = "",
  priority = false,
  shape = "tall",
}: {
  className?: string;
  priority?: boolean;
  shape?: "tall" | "square";
}) {
  const src =
    shape === "square" ? "/portraits/hawi-studio-square.webp" : "/portraits/hawi-studio-1280.webp";

  return (
    <figure
      className={`portrait-frame relative overflow-hidden border border-line-soft ${
        shape === "square" ? "aspect-square" : "aspect-[4/5]"
      } ${className}`}
    >
      <Image
        src={src}
        sizes="(min-width: 1024px) 38vw, 90vw"
        alt="Hawi Kumsa, founder of Lucid Elegance, in a studio portrait"
        fill
        priority={priority}
        className="object-cover"
      />
      <figcaption className="sr-only">
        Hawi Kumsa · Business Development and Marketing Research Professional
      </figcaption>
    </figure>
  );
}
