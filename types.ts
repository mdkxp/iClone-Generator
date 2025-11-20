
export enum OSType {
  iOS = 'iOS',
  iPadOS = 'iPadOS',
  macOS = 'macOS',
  watchOS = 'watchOS',
  unknown = 'unknown'
}

export interface KeyValuePair {
  label: string;
  value: string;
}

export interface AnalyzedData {
  osType: OSType;
  title: string;
  originalImage?: string; // Kept optional for compatibility, though rarely used now
  fields: KeyValuePair[];
}

export interface DeviceTemplate extends AnalyzedData {
  id: string;
  description: string;
}

export const PRESETS: DeviceTemplate[] = [
  {
    id: 'iphone-15-pro',
    osType: OSType.iOS,
    title: "iPhone Barcodes",
    description: "EID/IMEI diagnostic barcode screen for scanner training.",
    fields: [
      { label: "EID", value: "89049032007008882600093475563802" },
      { label: "IMEI", value: "357846850771291" },
      { label: "IMEI2", value: "357846850885547" },
      { label: "MEID", value: "35784685077129" }
    ]
  },
  {
    id: 'ipad-pro-m4',
    osType: OSType.iPadOS,
    title: "iPad Pro (Landscape)",
    description: "iPadOS general settings layout in landscape mode.",
    fields: [
      { label: "Name", value: "Pro Studio iPad" },
      { label: "iPadOS Version", value: "18.1.1" },
      { label: "Model Name", value: "iPad Pro 13-inch (M4)" },
      { label: "Model Number", value: "MVX33LL/A" },
      { label: "Serial Number", value: "H4K5L6M7N8" },
      // Stats
      { label: "Songs", value: "0" },
      { label: "Videos", value: "124" },
      { label: "Photos", value: "3,240" },
      { label: "Applications", value: "64" },
      { label: "Capacity", value: "512 GB" },
      { label: "Available", value: "410.5 GB" },
      // Network
      { label: "Carrier", value: "Verizon 58.0" },
      { label: "Cellular Data Number", value: "Unknown" }
    ]
  },
  {
    id: 'macbook-pro-m3',
    osType: OSType.macOS,
    title: "MacBook Pro",
    description: "High-performance macOS Sonoma layout.",
    fields: [
      { label: "Chip", value: "Apple M3 Max" },
      { label: "Memory", value: "36 GB" },
      { label: "Startup Disk", value: "Macintosh HD" },
      { label: "Serial Number", value: "V7K9L2M4N5" },
      { label: "macOS", value: "Sonoma 14.4" }
    ]
  },
  {
    id: 'apple-watch-ultra',
    osType: OSType.watchOS,
    title: "Apple Watch",
    description: "Rugged watchOS interface data.",
    fields: [
      { label: "Name", value: "Ultra Watch" },
      { label: "Version", value: "10.3 (21S644)" },
      { label: "Model", value: "A2684" },
      { label: "Serial Number", value: "G6H7J8K9L0" },
      { label: "Capacity", value: "64 GB" }
    ]
  }
];