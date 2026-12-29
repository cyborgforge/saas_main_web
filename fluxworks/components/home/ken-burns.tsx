import Image from "next/image";

export function KenBurns({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="animate-home-kenburns object-cover motion-reduce:animate-none"
    />
  );
}
