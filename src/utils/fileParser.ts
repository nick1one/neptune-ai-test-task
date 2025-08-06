import Papa from 'papaparse';
import JSZip from 'jszip';
import type { DataPoint } from '../types';

/**
 * Parses CSV text using Papa.parse and passes the result to the callback.
 */
export function parseCSVText(
  text: string,
  onDataParsed: (data: DataPoint[]) => void,
): void {
  Papa.parse(text, {
    complete: (result) => {
      const parsedData: DataPoint[] = result.data.map((row: any) => [
        parseFloat(row[0]),
        parseFloat(row[1]),
      ]);
      onDataParsed(parsedData.filter((d) => !isNaN(d[0]) && !isNaN(d[1])));
    },
  });
}

/**
 * Reads the CSV file as text and parses it.
 */
export async function parseCSVFile(
  file: File,
  onDataParsed: (data: DataPoint[]) => void,
): Promise<void> {
  const text = await file.text();
  parseCSVText(text, onDataParsed);
}

/**
 * Handles a ZIP file by loading it with JSZip, extracting the first CSV file found,
 * and parsing its content.
 */
export async function handleZipFile(
  file: File,
  onDataParsed: (data: DataPoint[]) => void,
): Promise<void> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);
    const csvFileName = Object.keys(zip.files).find((name) =>
      name.toLowerCase().endsWith('.csv'),
    );
    if (!csvFileName) {
      console.error('No CSV file found in ZIP archive.');
      return;
    }
    const csvText = await zip.files[csvFileName].async('text');
    parseCSVText(csvText, onDataParsed);
  } catch (error) {
    console.error('Error reading ZIP file:', error);
  }
}
