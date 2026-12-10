import {
  Monitor, Server, Smartphone, Code, Database, Cloud, Lock, Zap, Globe, Palette, Layout, Terminal, Cpu, Shield, Rocket, Users, Settings, Package, Layers, Box, Sparkles,
} from 'lucide-react';

// Map of available icons for services
export const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Monitor: Monitor,
  Server: Server,
  Smartphone: Smartphone,
  Code: Code,
  Database: Database,
  Cloud: Cloud,
  Lock: Lock,
  Zap: Zap,
  Globe: Globe,
  Palette: Palette,
  Layout: Layout,
  Terminal: Terminal,
  Cpu: Cpu,
  Shield: Shield,
  Rocket: Rocket,
  Users: Users,
  Settings: Settings,
  Package: Package,
  Layers: Layers,
  Box: Box,
};

// Get list of available icon names
export const availableIcons = Object.keys(iconMap);

// Get icon component by name
export function getIconComponent(iconName: string): React.ComponentType<{ className?: string; size?: number }> {
  return (iconMap[iconName] || Sparkles) as React.ComponentType<{ className?: string; size?: number }>;
}
