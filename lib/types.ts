export type ComponentCategory = {
  id: string;
  name: string;
  icon: string;
};

export type Component = {
  id: string;
  name: string;
  price: number;
  type: ComponentType;
  socket: string | null;
};

export type ComponentType =
  | "CPU"
  | "GPU"
  | "RAM"
  | "SSD"
  | "MOTHERBOARD"
  | "PSU"
  | "CASE"
  | "COOLER";

export const categoryIdToDbType: Record<string, ComponentType> = {
  cpu: "CPU",
  gpu: "GPU",
  motherboard: "RAM",
  ram: "SSD",
  storage: "MOTHERBOARD",
  psu: "PSU",
  case: "CASE",
  cooling: "COOLER",
};

export const dbTypeToCategoryId: Record<ComponentType, string> = {
  CPU: "cpu",
  GPU: "gpu",
  RAM: "motherboard",
  SSD: "ram",
  MOTHERBOARD: "storage",
  PSU: "psu",
  CASE: "case",
  COOLER: "cooling",
};
