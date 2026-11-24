import cx from "./cx";

const SIZES = {
  md: "h-16 w-16 rounded-[18px]", // 64px – karty usług i kroków
  lg: "aspect-[1.15] w-full rounded-[24px]", // duży kafelek w „Jak pracujemy” (strona główna)
  wide: "aspect-[1.4] w-full rounded-[24px]", // szeroki kafelek w „Jak pracujemy” (O nas)
};

// framed – ikona na białym kwadracie z cieniem, wewnątrz morelowego kafelka (jak w makiecie)
const FRAMES = {
  md: "h-[46px] w-[46px] rounded-xl shadow-[0_3px_8px_rgba(120,60,20,.12)]",
  lg: "aspect-square w-[46%] rounded-[22px] shadow-[0_6px_16px_rgba(120,60,20,.14)]",
  wide: "aspect-square w-[38%] rounded-[22px] shadow-[0_6px_16px_rgba(120,60,20,.14)]",
};

// Kafelek z ikoną na tle #FFCEA0. Ikona jest dekoracyjna (aria-hidden).
// Przykład: <IconTile icon={IconBabyCarriage} framed />
export default function IconTile({
  icon: Icon,
  size = "md",
  framed = false,
  iconSize,
  iconClassName,
  stroke = 1.5,
  className,
}) {
  const defaultIconSize = size === "md" ? (framed ? 28 : 32) : 64;
  const icon = Icon && (
    <Icon
      size={iconSize ?? defaultIconSize}
      stroke={stroke}
      aria-hidden="true"
      className={iconClassName}
    />
  );

  return (
    <span
      className={cx(
        "flex shrink-0 items-center justify-center bg-apricot text-ink",
        SIZES[size],
        className,
      )}
      aria-hidden="true"
    >
      {framed ? (
        <span className={cx("flex items-center justify-center bg-white text-[#4A4540]", FRAMES[size])}>
          {icon}
        </span>
      ) : (
        icon
      )}
    </span>
  );
}
