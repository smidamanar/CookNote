
import {
  AlertCircle,
  BookOpen,
  CakeSlice,
  Camera,
  ChefHat,
  Check,
  CheckCircle,
  Clock,
  Compass,
  Heart,
  Image,
  Leaf,
  NotebookPen,
  Pencil,
  Plus,
  QrCode,
  Salad,
  Save,
  ScanLine,
  Search,
  Settings,
  ShoppingBasket,
  Soup,
  Trash2,
  Utensils,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react-native';

const iconMap = {
  alert: AlertCircle,
  book: BookOpen,
  cake: CakeSlice,
  camera: Camera,
  chef: ChefHat,
  check: Check,
  'check-circle': CheckCircle,
  clock: Clock,
  compass: Compass,
  heart: Heart,
  image: Image,
  leaf: Leaf,
  notebook: NotebookPen,
  pencil: Pencil,
  plus: Plus,
  qr: QrCode,
  salad: Salad,
  save: Save,
  scan: ScanLine,
  search: Search,
  settings: Settings,
  shopping: ShoppingBasket,
  soup: Soup,
  trash: Trash2,
  utensils: Utensils,
  user: UserRound,
  close: X,
} satisfies Record<string, LucideIcon>;

export type AppIconName = keyof typeof iconMap;

type Props = {
  name: AppIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export function AppIcon({
  name,
  size = 22,
  color = 'currentColor',
  strokeWidth = 2,
}: Props) {
  const Icon = iconMap[name];

  return (
    <Icon
      size={size}
      color={color}
      strokeWidth={strokeWidth}
    />
  );
}
