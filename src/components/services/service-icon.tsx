import {
  Activity,
  Apple,
  CalendarCheck,
  ClipboardList,
  HeartHandshake,
  Home,
  Sliders,
  Stethoscope,
  UserCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";

const serviceIconMap = {
  activity: Activity,
  apple: Apple,
  "calendar-check": CalendarCheck,
  "clipboard-list": ClipboardList,
  "heart-handshake": HeartHandshake,
  home: Home,
  sliders: Sliders,
  stethoscope: Stethoscope,
  "user-check": UserCheck,
} as const;

type ServiceIconKey = keyof typeof serviceIconMap;

export function ServiceIcon({
  icon,
  className,
  strokeWidth = 1.7,
}: {
  icon: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Icon = serviceIconMap[icon as ServiceIconKey];
  if (!Icon) return null;
  return <Icon className={cn("h-5 w-5", className)} strokeWidth={strokeWidth} aria-hidden="true" />;
}
