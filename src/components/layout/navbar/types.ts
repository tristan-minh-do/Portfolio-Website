import type { NavMenu } from "./menus";

export type NavBarItemData = {
  link: string;
  title: string;
  target?: "_blank";
  menu?: NavMenu;
};

export type NavBarItems = NavBarItemData[];
