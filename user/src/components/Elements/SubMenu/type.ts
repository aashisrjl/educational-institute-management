export type SubMenuProps = {
  tabs: string[];
  menuData: string[];
  onchangeFunction: (index: number) => void;
};

export type SubMenuItemProps = {
  menuData: string[];
  width: string | object | number;
  scrollable: boolean;
  background: string;
  color: string;
};
