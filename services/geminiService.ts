
import { AnalyzedData } from "../types";

/**
 * LOCAL GENERATOR UTILITIES
 * Optimized for sub-millisecond execution to allow instant training data generation.
 */

const generateDigits = (length: number): string => {
  let result = '';
  // Generate in chunks for better performance on long strings
  while (result.length < length) {
    result += Math.random().toString().slice(2, 12);
  }
  return result.slice(0, length);
};

const generateSerial = (length: number = 10): string => {
  const chars = "CDFGHJKLMNPQRTVWXY0123456789"; // Apple-style serial charset (excluding easily confused chars)
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const pickRandom = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

/**
 * Generates clone data locally without API latency.
 * This ensures the "Generate New" button is instant for rapid training data creation.
 */
export const generateClones = async (originalData: AnalyzedData, count: number): Promise<AnalyzedData[]> => {
  const clones: AnalyzedData[] = [];

  for (let i = 0; i < count; i++) {
    const newFields = originalData.fields.map((field) => {
      const label = field.label.toLowerCase();
      let value = field.value;

      // --- iOS / Barcode Logic ---
      if (label === 'eid') {
        // EID is strictly 32 digits
        value = generateDigits(32);
      } 
      else if (label === 'imei' || label === 'imei2') {
        // IMEI is 15 digits
        value = generateDigits(15);
      } 
      else if (label === 'meid') {
        // MEID is 14 digits
        value = generateDigits(14);
      } 
      
      // --- General Logic ---
      else if (label.includes('serial') || label.includes('sn')) {
        // Randomize Serial Number
        value = generateSerial(10); // 10-12 chars standard
      } 
      else if (label.includes('model')) {
         // Keep model mostly static or slight variations if needed, 
         // but usually model # implies hardware. We keep it static to be safe, 
         // or we could toggle variants like A2890 -> A2891.
         // For now, keeping static ensures consistency with the device frame.
      } 
      
      // --- Mac/Watch Specs ---
      else if (label.includes('memory') || label.includes('capacity')) {
        const sizes = ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB', '36 GB', '18 GB'];
        value = pickRandom(sizes);
      } 
      else if (label.includes('chip')) {
         const chips = ['Apple M2', 'Apple M2 Pro', 'Apple M2 Max', 'Apple M3', 'Apple M3 Pro', 'Apple M3 Max'];
         value = pickRandom(chips);
      }
      else if (label.includes('version') && !label.includes('model')) {
         // Randomize minor versions
         const majors = ['17.2', '17.3', '17.4.1', '18.0'];
         value = pickRandom(majors);
      }

      return { label: field.label, value };
    });

    clones.push({
      ...originalData,
      fields: newFields
    });
  }

  // Return immediately - no network wait
  return clones;
};
