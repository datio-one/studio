import type { StudioIconName } from '@/types/icons'
import {
  Boxes,
  Building,
  Calendar,
  ChartLine,
  Database,
  Folder,
  Inbox,
  LayoutDashboard,
  Mail,
  Map,
  Network,
  PanelsTopLeft,
  Plus,
  Search,
  Waypoints,
  type LucideIcon,
} from 'lucide-react'

const icons: Record<StudioIconName, LucideIcon> = {
  'layout-dashboard': LayoutDashboard,
  'chart-line': ChartLine,
  building: Building,
  database: Database,
  boxes: Boxes,
  folder: Folder,
  map: Map,
  network: Network,
  waypoints: Waypoints,
  calendar: Calendar,
  plus: Plus,
  mail: Mail,
  'panels-top-left': PanelsTopLeft,
  search: Search,
  inbox: Inbox,
}

export function resolveIcon(name: StudioIconName): LucideIcon {
  return icons[name]
}
