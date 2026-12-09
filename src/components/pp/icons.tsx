import {
  BarChart3, Bell, BookOpen, Building2, Calculator, Calendar, ChefHat, ClipboardList, Coins, FileText, HardHat,
  LayoutGrid, Milk, Package, Percent, Receipt, Scissors, Share2, Stethoscope, Store, Ticket, Tractor, Truck,
  Users, UtensilsCrossed, Wallet, Wrench, Boxes, type LucideIcon, type LucideProps,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  building: Building2, hardhat: HardHat, store: Store, milk: Milk, utensils: UtensilsCrossed, stethoscope: Stethoscope,
  scissors: Scissors, users: Users, calendar: Calendar, receipt: Receipt, share: Share2, wallet: Wallet, package: Package,
  truck: Truck, wrench: Wrench, book: BookOpen, coins: Coins, bell: Bell, chart: BarChart3, calculator: Calculator,
  tractor: Tractor, grid: LayoutGrid, clipboard: ClipboardList, chef: ChefHat, ticket: Ticket, file: FileText, percent: Percent,
};

export function PPIcon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = MAP[name] ?? Boxes;
  return <Cmp aria-hidden="true" {...props} />;
}
