import {
  faAppleWhole,
  faBasketShopping,
  faBuildingColumns,
  faBullseye,
  faCarSide,
  faCreditCard,
  faFilm,
  faMugHot,
  faStore,
  faWallet,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const iconMap: Record<string, IconDefinition> = {
  apple: faAppleWhole,
  cart: faBasketShopping,
  coffee: faMugHot,
  drive: faCarSide,
  entertainment: faFilm,
  payment: faBuildingColumns,
  shopping: faCreditCard,
  store: faStore,
  target: faBullseye,
};

type TransactionIconProps = {
  iconKey: string;
  iconColor: string;
  iconForegroundColor?: string | undefined;
  iconLabel?: string | undefined;
  className?: string;
};

export function TransactionIcon({
  iconKey,
  iconColor,
  iconForegroundColor = "#ffffff",
  iconLabel,
  className = "",
}: TransactionIconProps) {
  const icon = iconMap[iconKey] ?? faWallet;

  return (
    <span
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${className}`}
      style={{ background: iconColor }}
    >
      {iconLabel ? (
        <span
          className="text-[0.48rem] font-bold uppercase tracking-[0.1em]"
          style={{ color: iconForegroundColor }}
        >
          {iconLabel}
        </span>
      ) : (
        <FontAwesomeIcon
          icon={icon}
          className="text-lg"
          style={{ color: iconForegroundColor }}
        />
      )}
    </span>
  );
}
