import type { ReactNode, SVGProps } from "react";

export type IconName =
  | "angel"
  | "star"
  | "dove"
  | "scroll"
  | "boat"
  | "heart"
  | "lamb"
  | "wheat"
  | "cross"
  | "lantern"
  | "crown"
  | "door"
  | "bread"
  | "coin"
  | "candle"
  | "tree"
  | "chalice"
  | "sunrise"
  | "gift";

const shapes: Record<IconName, ReactNode> = {
  angel: (
    <>
      <ellipse cx="12" cy="4.2" rx="3.2" ry="1.1" />
      <circle cx="12" cy="7.4" r="2.1" />
      <path d="M12 9.5v6" />
      <path d="M8.2 20.5c0-3.2 1.7-5 3.8-5s3.8 1.8 3.8 5" />
      <path d="M12 10.5c-2.6-2.1-5.6-2.4-7.2-.9 1.5 2.6 4.1 4.1 7.2 4.1" />
      <path d="M12 10.5c2.6-2.1 5.6-2.4 7.2-.9-1.5 2.6-4.1 4.1-7.2 4.1" />
    </>
  ),
  star: (
    <>
      <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9z" />
    </>
  ),
  dove: (
    <>
      <path d="M20.5 8.5c-2.8-1.8-6.6-1-8.6 1.7-1.6 2.2-4 3.3-6.9 3.3 1.9 3.1 4.9 4.9 8.4 4.9 4.6 0 7.6-3.5 7.6-8" />
      <path d="M5 13.5c-1.2.9-1.8 2-2 3.5 1.5-.2 2.7-.7 3.6-1.6" />
      <circle cx="15.6" cy="11.2" r=".4" fill="currentColor" stroke="none" />
      <path d="M18.5 9.5l3-.8-2.2 2.6" />
    </>
  ),
  scroll: (
    <>
      <path d="M7.5 4.5h9c.6 0 1 .4 1 1v13c0 .6-.4 1-1 1h-9c-.6 0-1-.4-1-1v-13c0-.6.4-1 1-1z" />
      <path d="M9.5 9h5" />
      <path d="M9.5 12.5h5" />
      <path d="M9.5 16h3" />
    </>
  ),
  boat: (
    <>
      <path d="M4 15.5l1.6 4h12.8l1.6-4z" />
      <path d="M12 15.5V5" />
      <path d="M12 5.5c3.5 1.5 5 4 5 6.5h-5" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20s-7.2-4.3-9.2-8.8C1.6 8 3.4 5 6.4 5c2 0 3.7 1.1 5.6 3.4C13.9 6.1 15.6 5 17.6 5c3 0 4.8 3 3.6 6.2C19.2 15.7 12 20 12 20z" />
    </>
  ),
  lamb: (
    <>
      <path d="M8.3 13.8a3.8 3.8 0 1 1 .9-7.4 4.4 4.4 0 0 1 5.6 0 3.8 3.8 0 1 1 .9 7.4z" />
      <circle cx="6" cy="14.5" r="1.8" />
      <path d="M8 17.8V21" />
      <path d="M12 17.8V21" />
      <path d="M16 17.8V21" />
    </>
  ),
  wheat: (
    <>
      <path d="M12 21V9" />
      <path d="M12 9c-2.2-.9-3.4-2.9-3.4-5.4 2.3.2 3.4 2.1 3.4 5.4z" />
      <path d="M12 9c2.2-.9 3.4-2.9 3.4-5.4-2.3.2-3.4 2.1-3.4 5.4z" />
      <path d="M12 14.5c-2.2-.9-3.4-2.9-3.4-5.4 2.3.2 3.4 2.1 3.4 5.4z" />
      <path d="M12 14.5c2.2-.9 3.4-2.9 3.4-5.4-2.3.2-3.4 2.1-3.4 5.4z" />
    </>
  ),
  cross: (
    <>
      <path d="M12 3.5v17" />
      <path d="M7 8.5h10" />
    </>
  ),
  lantern: (
    <>
      <path d="M12 3.5v1.5" />
      <path d="M9 6.5h6v9.2a3 3 0 0 1-6 0z" />
      <path d="M8 20h8" />
      <path d="M12 10.2c1.2 1.1 1.2 2.4 0 3.6-1.2-1.2-1.2-2.5 0-3.6z" />
    </>
  ),
  crown: (
    <>
      <path d="M4 17.5h16" />
      <path d="M4.5 14l-1-8.5 5 3.2L12 3l3.5 5.7 5-3.2-1 8.5z" />
    </>
  ),
  door: (
    <>
      <path d="M5 21V5.2A2.2 2.2 0 0 1 7.2 3h9.6A2.2 2.2 0 0 1 19 5.2V21" />
      <circle cx="15.2" cy="12.5" r=".9" />
      <path d="M3 21h18" />
    </>
  ),
  bread: (
    <>
      <path d="M5 13.5c0-3.1 3.1-5.2 7-5.2s7 2.1 7 5.2c0 2.1-3.1 3.2-7 3.2s-7-1.1-7-3.2z" />
      <path d="M9.8 12.2l1.2 1.8" />
      <path d="M14.2 12.2l-1.2 1.8" />
      <path d="M6 20.5h12" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 3.5v2" />
      <path d="M12 18.5v2" />
    </>
  ),
  candle: (
    <>
      <path d="M10 20.5V10h4v10.5" />
      <path d="M8.5 20.5h7" />
      <path d="M12 6.8c1.4-1.6 1.4-3.1 0-4.6-1.4 1.5-1.4 3 0 4.6z" />
      <path d="M12 6.8V10" />
    </>
  ),
  tree: (
    <>
      <path d="M12 21v-3.5" />
      <path d="M12 4a7 7 0 0 1 7 7c0 4-3.1 6.6-7 7.5-3.9-.9-7-3.5-7-7.5a7 7 0 0 1 7-7z" />
      <path d="M12 8.5v6" />
      <path d="M9.4 11.2l2.6 2.6 2.6-2.6" />
    </>
  ),
  chalice: (
    <>
      <path d="M7 3h10l-1 6.2a4 4 0 0 1-8 0z" />
      <path d="M12 13.2V19" />
      <path d="M8.5 21h7" />
    </>
  ),
  sunrise: (
    <>
      <path d="M3 17.5h18" />
      <path d="M6.5 17.5a5.5 5.5 0 0 1 11 0" />
      <path d="M12 4v2.5" />
      <path d="M5.6 8.1l1.7 1.7" />
      <path d="M18.4 8.1l-1.7 1.7" />
    </>
  ),
  gift: (
    <>
      <path d="M4.5 13h15v7.5h-15z" />
      <path d="M3 9.5h18V13H3z" />
      <path d="M12 9.5v11" />
      <path d="M12 9.5C10 5.5 7.2 5.4 7.2 7s2.1 2.5 4.8 2.5c2.7 0 4.8-.9 4.8-2.5s-2.8-1.5-4.8 2.5z" />
    </>
  ),
};

type IconProps = { name: IconName } & SVGProps<SVGSVGElement>;

export function Icon({ name, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {shapes[name]}
    </svg>
  );
}
