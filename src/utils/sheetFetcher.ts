
import { Product } from "../types/Product";

// Google Sheets API configuration
export const SHEET_ID = "1hESNRi2TWo-nd0mJAj-EwSDMMM7fi4d9dkAJD3eqKYU" || ""; 
export const API_KEY = "AIzaSyCi_ZQB1ItRj9IP-AZjRAyz_IvT2afFKSo" || "";
export const SHEET_RANGE = "A2:F1000"; // Start from A2 to skip headers, adjust range as needed

export async function fetchProductsFromSheet(): Promise<Product[]> {
  try {
    if (!SHEET_ID || !API_KEY) {
      console.error("Missing Google Sheets API credentials");
      return [];
    }
    
    // Use the Google Sheets API v4 with API key authentication
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${SHEET_RANGE}?key=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch data: ${response.status}`);
    }
    
    const data = await response.json();
    return parseSheetDataToProducts(data.values || []);
  } catch (error) {
    console.error("Error fetching products from Google Sheet:", error);
    return []; // Return empty array on error
  }
}

function parseSheetDataToProducts(rows: any[]): Product[] {
  const products: Product[] = [];
  
  for (const row of rows) {
    // Skip empty rows
    if (!row || row.length < 6 || !row[0]) continue;
    
    try {
      products.push({
        id: parseInt(row[0], 10),
        name: row[1] || "",
        description: row[2] || "",
        image: row[3] || "",
        price: row[4] || "",
        category: row[5] || ""
      });
    } catch (error) {
      console.error("Error parsing product row:", error, row);
      // Continue processing other rows even if one fails
    }
  }
  
  return products;
}
