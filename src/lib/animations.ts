import type { ContainerVariant } from "@/components/reveal";

export function containerVariantForIndex(index: number): ContainerVariant {
  const variants: ContainerVariant[] = ["rise", "left", "right", "pop"];
  return variants[index % variants.length] ?? "rise";
}
