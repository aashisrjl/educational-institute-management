export type MegaMenuProps = {
  isDarkTheme: boolean;
  isVisible: boolean;
  isAuthenticated?: boolean;
};

export type ProfileIconProps = {
  isDarkTheme: boolean;
  isVisible: boolean;
};

export type MegaMenuItemType = {
  icon: React.ReactNode;
  path: string;
  title: string;
  state?: string;
  authRequired?: boolean;
};
