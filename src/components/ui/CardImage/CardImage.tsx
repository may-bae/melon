export interface CardImageProps {
  src: string;
  alt?: string;
  size?: "sm" | "md";
  className?: string;
  style?: React.CSSProperties;
}

const SIZES = {
  sm: { width: "156px", height: "156px" },
  md: { width: "223px", height: "148px" },
} as const;

export function CardImage({
  src,
  alt = "",
  size = "sm",
  className,
  style,
}: CardImageProps) {
  const { width, height } = SIZES[size];

  return (
    <div
      className={className}
      style={{
        width,
        height,
        overflow: "hidden",
        position: "relative",
        flexShrink: 0,
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </div>
  );
}
