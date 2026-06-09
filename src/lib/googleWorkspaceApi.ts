export interface KnowledgeChunk {
  id: string;
  fileId: string;
  fileName: string;
  mimeType: string;
  content: string;
  locationLabel: string;
  sourceType: 'doc' | 'sheet' | 'text';
}

/**
 * Downloads a Google Doc and splits it into logical paragraph-based text chunks.
 */
export async function docsToChunks(
  accessToken: string,
  fileId: string,
  fileName: string
): Promise<KnowledgeChunk[]> {
  const url = `https://www.googleapis.com/drive/v3/files/${fileId}/export?mimeType=text/plain`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw new Error(`Failed to extract Google Doc "${fileName}": ${res.statusText}`);
  }

  const text = await res.text();
  // Split into paragraphs, discard empty ones
  const paragraphs = text.split(/\r?\n\r?\n/).map(p => p.trim()).filter(Boolean);
  
  return paragraphs.map((para, index) => ({
    id: `${fileId}_p_${index}`,
    fileId,
    fileName,
    mimeType: 'application/vnd.google-apps.document',
    content: para,
    locationLabel: `Paragraph ${index + 1}`,
    sourceType: 'doc',
  }));
}

/**
 * Downloads a Google Sheet as CSV and parses rows into discrete fact chunks.
 */
export async function sheetsToChunks(
  accessToken: string,
  fileId: string,
  fileName: string
): Promise<KnowledgeChunk[]> {
  const url = `https://www.googleapis.com/drive/v3/files/${fileId}/export?mimeType=text/csv`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!res.ok) {
    throw new Error(`Failed to extract Google Sheet "${fileName}": ${res.statusText}`);
  }

  const csvText = await res.text();
  const rows = csvText.split(/\r?\n/).map(r => r.trim()).filter(Boolean);
  
  if (rows.length === 0) return [];

  // Parse headers
  const headers = parseCSVRow(rows[0]);
  const chunks: KnowledgeChunk[] = [];

  for (let s = 1; s < rows.length; s++) {
    const values = parseCSVRow(rows[s]);
    if (values.length === 0 || values.every(v => !v)) continue;

    // Build a structured context block for each row
    const entries = headers.map((h, i) => `${h || `Col ${i+1}`}: ${values[i] || 'N/A'}`).join('; ');
    chunks.push({
      id: `${fileId}_row_${s}`,
      fileId,
      fileName,
      mimeType: 'application/vnd.google-apps.spreadsheet',
      content: entries,
      locationLabel: `Row ${s + 1}`,
      sourceType: 'sheet',
    });
  }

  return chunks;
}

/**
 * Parses a standard CSV row handling embedded commas and quotations.
 */
function parseCSVRow(rowText: string): string[] {
  const result: string[] = [];
  let currentVal = '';
  let inQuotes = false;

  for (let i = 0; i < rowText.length; i++) {
    const char = rowText[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(currentVal.trim());
      currentVal = '';
    } else {
      currentVal += char;
    }
  }
  result.push(currentVal.trim());
  return result;
}

/**
 * Appends a log or fact row directly to a Google Sheet via Sheets API v4.
 */
export async function appendRowToSheet(
  accessToken: string,
  spreadsheetId: string,
  values: string[],
  range: string = 'A1:Z1'
): Promise<any> {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(range)}:append?valueInputOption=USER_ENTERED`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      values: [values],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Sheets API error: ${response.statusText} (${errText})`);
  }

  return await response.json();
}

/**
 * Appends standard plaintext note or paragraph to a Google Doc via Google Docs API.
 */
export async function appendTextToDoc(
  accessToken: string,
  documentId: string,
  text: string
): Promise<any> {
  const url = `https://docs.googleapis.com/v1/documents/${documentId}:batchUpdate`;
  
  const body = {
    requests: [
      {
        insertText: {
          endOfSegmentLocation: {}, // Appends directly at the bottom
          text: `\n\n=== LEX OMNIS LIVE UPDATES (${new Date().toLocaleString()}) ===\n${text}\n`
        }
      }
    ]
  };

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Google Docs API error: ${response.statusText} (${errText})`);
  }

  return await response.json();
}

/**
 * Simple, performant local keyword RAG retriever.
 * Computes scores based on terms density, matching precision, and presence indicators.
 */
export function queryKnowledgeBase(
  chunks: KnowledgeChunk[],
  query: string
): { chunk: KnowledgeChunk; score: number }[] {
  const queryTerms = query.toLowerCase()
    .split(/[\s,.;:!?\-()]/)
    .map(t => t.trim())
    .filter(t => t.length > 2); // Exclude small words

  if (queryTerms.length === 0) {
    // Fallback to literal contains search
    return chunks.map(chunk => {
      const lowerText = chunk.content.toLowerCase();
      const score = lowerText.includes(query.toLowerCase()) ? 1 : 0;
      return { chunk, score };
    }).filter(res => res.score > 0);
  }

  const results = chunks.map(chunk => {
    const contentLower = chunk.content.toLowerCase();
    let score = 0;

    queryTerms.forEach(term => {
      // Find matches count
      const regex = new RegExp(`\\b${term}\\b`, 'gi');
      const matches = contentLower.match(regex);
      if (matches) {
        score += matches.length * 2; // Match on full boundary is higher
      } else if (contentLower.includes(term)) {
        score += 0.5; // Soft match
      }
    });

    return { chunk, score };
  });

  // Sort descending and keep score > 0
  return results
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score);
}
