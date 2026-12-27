import {
  FALLBACK_OFFER,
  FALLBACK_SERVICES,
  OfferBanner,
  SALON_CONFIG,
  SalonService,
  ServiceCategory,
  ServiceIconKey,
} from '../config/salonConfig';

export interface SheetLoadResult {
  services: SalonService[];
  offer: OfferBanner;
  source: 'sheet' | 'fallback';
}

/**
 * Lightweight RFC-4180 CSV parser supporting quoted fields and commas.
 */
function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && next === '\n') {
        i++;
      }
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += ch;
    }
  }

  currentRow.push(currentField.trim());
  if (currentRow.some((cell) => cell.length > 0)) {
    rows.push(currentRow);
  }

  return rows;
}

function normalizeCategory(raw: string): ServiceCategory {
  const v = raw.trim().toLowerCase();
  if (v === 'men' || v === 'gents') return 'Men';
  if (v === 'women' || v === 'ladies' || v === 'bridal') return 'Women';
  return 'Unisex';
}

function inferIcon(name: string, category: ServiceCategory): ServiceIconKey {
  const lower = name.toLowerCase();
  if (lower.includes('colour') || lower.includes('color') || lower.includes('dye')) return 'brush';
  if (lower.includes('spa') || lower.includes('treatment') || lower.includes('keratin')) return 'comb';
  if (lower.includes('facial') || lower.includes('bridal') || lower.includes('makeup') || lower.includes('skin')) return 'mirror';
  if (lower.includes('beard') || lower.includes('shave') || category === 'Men') return 'razor';
  return 'scissors';
}

function parsePriceNumber(raw: string): number {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : 0;
}

/**
 * Fetches services and the optional offer banner from the owner's published
 * Google Sheet CSV URL. If the URL is blank, times out, or fails to parse,
 * gracefully returns FALLBACK_SERVICES and FALLBACK_OFFER.
 *
 * Expected CSV columns (case-insensitive header row):
 *   type, name, category, price, popular, note
 *   - For services: type = "service" (or blank)
 *   - For offer banner: type = "offer", name = banner title, note = banner text
 */
export async function loadSalonSheetData(): Promise<SheetLoadResult> {
  const url = SALON_CONFIG.googleSheetCsvUrl.trim();
  if (!url || !/^https?:\/\//i.test(url)) {
    return {
      services: FALLBACK_SERVICES,
      offer: FALLBACK_OFFER,
      source: 'fallback',
    };
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`Sheet responded with ${response.status}`);
    }
    const text = await response.text();
    const rows = parseCsvRows(text);
    if (rows.length < 2) {
      throw new Error('Sheet has no data rows');
    }

    const headers = rows[0].map((h) => h.toLowerCase());
    const idxType = headers.findIndex((h) => h.includes('type'));
    const idxName = headers.findIndex((h) => h.includes('name') || h.includes('service'));
    const idxCategory = headers.findIndex((h) => h.includes('category'));
    const idxPrice = headers.findIndex((h) => h.includes('price'));
    const idxPopular = headers.findIndex((h) => h.includes('popular'));
    const idxNote = headers.findIndex((h) => h.includes('note') || h.includes('detail') || h.includes('description'));

    if (idxName === -1 || idxPrice === -1) {
      throw new Error('Sheet missing required name/price columns');
    }

    const parsedServices: SalonService[] = [];
    let parsedOffer: OfferBanner | null = null;

    for (let r = 1; r < rows.length; r++) {
      const row = rows[r];
      const rowType = idxType !== -1 ? (row[idxType] ?? '').toLowerCase() : 'service';
      const name = (row[idxName] ?? '').trim();
      const note = idxNote !== -1 ? (row[idxNote] ?? '').trim() : '';

      if (rowType === 'offer') {
        if (name || note) {
          parsedOffer = {
            title: name || 'Current Offer',
            subtitle: note,
            active: true,
          };
        }
        continue;
      }

      if (!name) continue;
      const price = parsePriceNumber(row[idxPrice] ?? '');
      if (price <= 0) continue;

      const category = normalizeCategory(idxCategory !== -1 ? row[idxCategory] ?? '' : 'Unisex');
      const popularRaw = idxPopular !== -1 ? (row[idxPopular] ?? '').toLowerCase() : '';
      const popular = popularRaw === 'yes' || popularRaw === 'true' || popularRaw === '1';

      parsedServices.push({
        id: `sheet-${r}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        name,
        category,
        startingPrice: price,
        popular,
        icon: inferIcon(name, category),
        note: note || undefined,
      });
    }

    if (parsedServices.length === 0) {
      throw new Error('No valid services found in sheet');
    }

    return {
      services: parsedServices,
      offer: parsedOffer ?? FALLBACK_OFFER,
      source: 'sheet',
    };
  } catch {
    return {
      services: FALLBACK_SERVICES,
      offer: FALLBACK_OFFER,
      source: 'fallback',
    };
  } finally {
    window.clearTimeout(timer);
  }
}
