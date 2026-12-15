<script setup>
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Castle,
  Check,
  ChevronDown,
  Clock,
  CloudRain,
  Compass,
  ExternalLink,
  Footprints,
  Heart,
  Info,
  MapPin,
  Menu,
  Mountain,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Trash2,
  TreePine,
  Waves,
  X,
} from '@lucide/vue'

defineProps({ name: { type: String, required: true }, size: { type: Number, default: 20 } })
const icons = {
  'arrow-down': ArrowDown,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  calendar: CalendarDays,
  castle: Castle,
  check: Check,
  'chevron-down': ChevronDown,
  clock: Clock,
  'cloud-rain': CloudRain,
  compass: Compass,
  external: ExternalLink,
  footprints: Footprints,
  heart: Heart,
  info: Info,
  pin: MapPin,
  menu: Menu,
  mountain: Mountain,
  plus: Plus,
  search: Search,
  filters: SlidersHorizontal,
  shield: ShieldCheck,
  sun: Sun,
  trash: Trash2,
  tree: TreePine,
  waves: Waves,
  x: X,
}
</script>

<template>
  <component
    :is="icons[name] || icons.compass"
    :size="size"
    :stroke-width="1.7"
    aria-hidden="true"
  />
</template>
