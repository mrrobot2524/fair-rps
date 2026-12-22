import {
  Bird,
  Bot,
  Cloud,
  Droplet,
  Flame,
  Gem,
  Ghost,
  Magnet,
  Moon,
  Mountain,
  Scissors,
  Scroll,
  Shield,
  Snowflake,
  Sun,
  Sword,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  камень: Mountain,
  бумага: Scroll,
  ножницы: Scissors,
  огонь: Flame,
  вода: Droplet,
  молния: Zap,
  луна: Moon,
  солнце: Sun,
  ветер: Wind,
  лёд: Snowflake,
  туман: Cloud,
  меч: Sword,
  щит: Shield,
  магнит: Magnet,
  призрак: Ghost,
  робот: Bot,
  орёл: Bird,
  кристалл: Gem,
};

export function MoveGlyph({
  name,
  size = 18,
}: {
  name: string;
  size?: number;
}) {
  const Icon = ICONS[name.trim().toLowerCase()];

  if (!Icon) {
    return null;
  }

  return <Icon size={size} strokeWidth={1.75} aria-hidden />;
}
