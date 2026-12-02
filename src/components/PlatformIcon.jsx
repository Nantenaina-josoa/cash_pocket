import { Monitor, Laptop, Terminal, Smartphone } from "lucide-react";
const icons = {
  windows: Monitor,
  macos: Laptop,
  linux: Terminal,
  android: Smartphone,
};
export default function PlatformIcon({ id, size = 25 }) {
  const Icon = icons[id] || Monitor;
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}
