export interface NavItem {
  name: string;
  link: string | null;
  items: NavItem[] | null;
}
