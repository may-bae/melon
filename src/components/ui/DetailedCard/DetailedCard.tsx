import { CardImage } from "../CardImage";

export interface DetailedCardProps {
  imageSrc: string;
  imageAlt?: string;
  title: string;
  artist: string;
  tag?: string;
  layout?: "vertical" | "horizontal";
  state?: "default" | "focus";
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

const titleStyle: React.CSSProperties = {
  fontFamily: "var(--font-family)",
  fontSize: "var(--text-b3-size)",
  fontWeight: "var(--text-b3-weight)",
  lineHeight: "var(--line-height-16)",
  color: "var(--color-text-grey)",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  margin: 0,
};

const artistStyle: React.CSSProperties = {
  fontFamily: "var(--font-family)",
  fontSize: "var(--text-b4-size)",
  fontWeight: "var(--text-b4-weight)",
  lineHeight: "var(--line-height-16)",
  color: "var(--color-text-light-grey)",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  margin: 0,
};

const tagStyle: React.CSSProperties = {
  fontFamily: "var(--font-family)",
  fontSize: "var(--text-c1-size)",
  fontWeight: "var(--text-c1-weight)",
  lineHeight: "var(--line-height-18)",
  color: "var(--color-text-secondary)",
  flexShrink: 0,
  margin: 0,
};

export function DetailedCard({
  imageSrc,
  imageAlt = "",
  title,
  artist,
  tag,
  layout = "vertical",
  state = "default",
  onClick,
  className,
  style,
}: DetailedCardProps) {
  const isFocus = state === "focus";
  const isHorizontal = layout === "horizontal";

  const focusTitleStyle: React.CSSProperties = isFocus
    ? {
        ...titleStyle,
        borderBottom: "1px solid var(--color-border-grey)",
        paddingBottom: "1px",
      }
    : titleStyle;

  if (isHorizontal) {
    return (
      <div
        className={className}
        onClick={onClick}
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "var(--spacing-sm)",
          paddingLeft: "var(--spacing-md)",
          paddingRight: "var(--spacing-md)",
          width: "340px",
          ...style,
        }}
      >
        <div
          style={{
            width: "110px",
            height: "73px",
            overflow: "hidden",
            position: "relative",
            flexShrink: 0,
          }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--spacing-sm)",
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              flex: 1,
              flexDirection: "column",
              gap: "var(--spacing-xxs)",
              minWidth: 0,
            }}
          >
            <p style={focusTitleStyle}>{title}</p>
            <p style={artistStyle}>{artist}</p>
          </div>
          {tag && <p style={tagStyle}>{tag}</p>}
        </div>
      </div>
    );
  }

  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "var(--spacing-xxs)",
        ...style,
      }}
    >
      <CardImage src={imageSrc} alt={imageAlt} size="md" />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-xxs)",
          width: "100%",
        }}
      >
        <p style={focusTitleStyle}>{title}</p>
        <p style={artistStyle}>{artist}</p>
        {tag && <p style={tagStyle}>{tag}</p>}
      </div>
    </div>
  );
}
