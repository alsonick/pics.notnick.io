import Image from "next/image";

interface Props {
  description: string;
  path: string;
  title?: string;
  className?: string;
  fill?: boolean;
  eager?: boolean;
}

export const Picture = ({
  description,
  path,
  title,
  className,
  fill,
  eager,
}: Props) => {
  const alt = description || "Photo by Nicholas Njoki";
  const imageTitle =
    title ?? `${(description || "Photo").replace(".", "")} Picture`;

  if (fill) {
    return (
      <Image
        title={imageTitle}
        alt={alt}
        fill
        loading={eager ? "eager" : undefined}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className={className}
        src={path}
      />
    );
  }

  return (
    <Image
      // Enlarged view: as big as fits on screen, keeping the picture's shape.
      // The 8rem leaves room for the button underneath and the margins.
      className={`h-auto max-h-[calc(100dvh-8rem)] w-auto max-w-full shadow-2xl ${className ?? ""}`}
      alt={alt}
      loading="eager"
      height={1600}
      width={1200}
      sizes="(max-width: 1024px) 100vw, 1024px"
      src={path}
    />
  );
};
