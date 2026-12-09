import {
  Bank,
  BookOpen,
  Briefcase,
  Broadcast,
  Buildings,
  ChartLineUp,
  CheckCircle,
  Clock,
  Cube,
  Envelope,
  Globe,
  GraduationCap,
  Handshake,
  Heartbeat,
  Lightbulb,
  Lightning,
  LockKey,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingCart,
  Target,
  Truck,
  Users,
} from "@phosphor-icons/react/dist/ssr";
import type { IconName } from "@/types/content";

const map = {
  briefcase: Briefcase,
  bank: Bank,
  shield: ShieldCheck,
  truck: Truck,
  graduation: GraduationCap,
  cube: Cube,
  buildings: Buildings,
  book: BookOpen,
  handshake: Handshake,
  target: Target,
  lightbulb: Lightbulb,
  check: CheckCircle,
  users: Users,
  globe: Globe,
  lock: LockKey,
  chart: ChartLineUp,
  clock: Clock,
  map: MapPin,
  phone: Phone,
  envelope: Envelope,
  heartbeat: Heartbeat,
  lightning: Lightning,
  shopping: ShoppingCart,
  broadcast: Broadcast,
} satisfies Record<IconName, unknown>;

/**
 * Feature icon (Phosphor Duotone, Build Prompt §7). Decorative by default —
 * icons always sit next to a visible text label.
 */
export function FeatureIcon({
  name,
  size = 40,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const Cmp = map[name];
  return <Cmp size={size} weight="duotone" aria-hidden="true" className={className} />;
}
