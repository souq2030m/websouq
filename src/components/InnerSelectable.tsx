"use client";

import {
  createElement,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  useStoreCustomizer,
  type SectionId,
} from "@/lib/storeCustomizer";
import { innerElToReactStyle } from "@/lib/innerElementStyles";

type Props = {
  sectionId: SectionId;
  elId: string;
  as?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  href?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  [key: string]: unknown;
};

/**
 * Click-to-select inner element for SuperAdmin customizer.
 * Applies per-element styles from section.innerStyles[elId].
 */
export function InnerSelectable({
  sectionId,
  elId,
  as = "div",
  className = "",
  style,
  children,
  onClick,
  ...rest
}: Props) {
  const {
    adminMode,
    editOverlay,
    drawerOpen,
    selectedSection,
    selectedInnerElId,
    selectInnerEl,
    config,
  } = useStoreCustomizer();

  const elStyle = config.sections[sectionId]?.innerStyles?.[elId];
  const fromConfig = innerElToReactStyle(elStyle);
  const isSelected =
    adminMode &&
    selectedSection === sectionId &&
    selectedInnerElId === elId &&
    (editOverlay || drawerOpen);

  return createElement(
    as,
    {
      ...rest,
      "data-inner-el": elId,
      className: `${className} ${isSelected ? "is-inner-selected" : ""}`.trim(),
      style: { ...fromConfig, ...style },
      onClick: (e: MouseEvent<HTMLElement>) => {
        if (adminMode && (editOverlay || drawerOpen)) {
          const t = e.target as HTMLElement | null;
          if (!t?.closest("input, textarea, select")) {
            e.preventDefault();
            e.stopPropagation();
            selectInnerEl(sectionId, elId);
          }
        }
        onClick?.(e);
      },
    },
    children,
  );
}
