import * as XLSX from 'xlsx';
import { AssetData } from '../types';

const ORDERED_COLUMNS: (keyof AssetData)[] = [
  "Asset Tag",
  "Block",
  "Floor",
  "Dept",
  "Brand",
  "Service Tag",
  "Computer Name",
  "Processor Type",
  "Processor Generation",
  "Processor Speed (GHz)",
  "RAM (GB)",
  "Hard Drive Type",
  "Hard Drive Size",
  "Graphics Card",
  "Operating System OS",
  "Operating System Architecture",
  "Operating System Version",
  "Windows License Key",
  "MS Office Version",
  "MS Office License Key",
  "Installed Applications",
  "Antivirus",
  "IP Address",
  "Remarks"
];

export const exportToXLSX = (data: AssetData[], filename: string) => {
  const worksheet = XLSX.utils.json_to_sheet(data, { header: ORDERED_COLUMNS });
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Assets");
  XLSX.writeFile(workbook, `${filename}.xlsx`);
};

export const exportToCSV = (data: AssetData[], filename: string) => {
  const worksheet = XLSX.utils.json_to_sheet(data, { header: ORDERED_COLUMNS });
  const csvOutput = XLSX.utils.sheet_to_csv(worksheet);
  
  const blob = new Blob([csvOutput], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (data: AssetData[], filename: string) => {
  const jsonOutput = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonOutput], { type: 'application/json' });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};