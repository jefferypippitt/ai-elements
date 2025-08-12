import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Experimental_GeneratedImage } from "ai";

export type ImageProps = Experimental_GeneratedImage & {
  className?: string;
  alt?: string;
};

export const GeneratedImage = ({ base64, mediaType, ...props }: ImageProps) => (
  <Image
    {...props}
    src={`data:${mediaType};base64,${base64}`}
    alt={props.alt || "Generated image"}
    width={512}
    height={512}
    className={cn(
      "max-w-full h-auto rounded-md overflow-hidden",
      props.className
    )}
  />
);
