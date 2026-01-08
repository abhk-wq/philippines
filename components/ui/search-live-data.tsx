"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Search, Filter,
  Upload, Download as ImportIcon
} from 'lucide-react';

type Direction = 'Any' | 'Import' | 'Export';   

type Result = {
  id: string;
  date: string;
  importer: string;
  exporter: string;
  hsCode: string;
  product: string;
  description: string;
  qty: number;
  unit: string;
  country: string;
  port: string;
  direction: Direction;
};

// Mock dataset + simple client-side filtering to emulate “live” search
const mockFetch = async (params: Record<string, string | Direction | undefined>): Promise<Result[]> => {
  await new Promise((r) => setTimeout(r, 500));
  const base: Result[] = Array.from({ length: 28 }).map((_, i) => ({
    id: String(i + 1),
    date: `2025-11-${(28 - i).toString().padStart(2, '0')}`,
    importer: i % 3 === 0 ? 'AgroMex SA de CV' : i % 3 === 1 ? 'Grupo Logístico MX' : 'TecnoParts Mexico',
    exporter: i % 2 === 0 ? 'Global Traders Ltd.' : 'Andes Export SpA',
    hsCode: i % 2 === 0 ? '870829' : '070320',
    product: i % 2 === 0 ? 'Auto parts and accessories' : 'Garlic, fresh or chilled',
    description: i % 2 === 0 ? 'Automotive components and accessories for assembly (HS 870829)'
                  : 'Fresh garlic shipments in bulk (HS 070320)',
    qty: 5000 + (i * 230),
    unit: 'KG',
    country: i % 2 === 0 ? 'USA' : 'Chile',
    port: i % 2 === 0 ? 'Veracruz' : 'Manzanillo',
    direction: i % 2 === 0 ? 'Import' : 'Export',
  }));

  const product = String(params.product ?? '').toLowerCase();
  const productType = String(params.productType ?? 'Product');
  const dir = (params.direction as Direction) ?? 'Import';

  return base.filter(r => {
    if (product) {
      if (productType === 'HS Code') {
        if (!r.hsCode.toLowerCase().startsWith(product)) return false;
      } else {
        if (!r.product.toLowerCase().includes(product)) return false;
      }
    }
    if (dir && r.direction !== dir) return false;
    return true;
  });
};

export default function SearchLiveData({ className }: { className?: string }) {
  const [product, setProduct] = React.useState('');
  const [direction, setDirection] = React.useState<Direction>('Import');
  const [productType, setProductType] = React.useState<'Product' | 'HS Code'>('Product');
  const [loading, setLoading] = React.useState(false);
  const [results, setResults] = React.useState<Result[]>([]);

  const params = React.useMemo(
    () => ({ product, direction, productType }),
    [product, direction, productType]
  );

  React.useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true);
      const data = await mockFetch(params);
      setResults(data);
      setLoading(false);
    }, 350);
    return () => clearTimeout(t);
  }, [params]);

  // reset and export removed per request

  // (Stats removed) If needed later, compute unique companies/countries from results

  return (
    <section className={cn('w-full py-12 sm:py-16 bg-[#fff]', className)}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-blue-700" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Search Live Trade Data</h2>
          </div>
          <p className="mt-2 text-sm text-gray-600">Filter by Import/Export and Product with live updates.</p>
          {/* Creative Form */}
          <div className="mt-5 rounded-2xl border border-blue-200/60 bg-white/80 backdrop-blur p-4 sm:p-5 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Import / Export */}
              <div className="md:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">Import / Export</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDirection('Import')}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition',
                      direction === 'Import' ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    <ImportIcon className="h-4 w-4" /> Import
                  </button>
                  <button
                    type="button"
                    onClick={() => setDirection('Export')}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition',
                      direction === 'Export' ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                    )}
                  >
                    <Upload className="h-4 w-4" /> Export
                  </button>
                </div>
              </div>

              {/* Product */}
              <div className="md:col-span-8">
                <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
                <div className="grid grid-cols-3 gap-2">
                  <select
                    value={productType}
                    onChange={(e) => setProductType(e.target.value as 'Product' | 'HS Code')}
                    className="col-span-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                  >
                    <option value="Product">Product</option>
                    <option value="HS Code">HS Code</option>
                  </select>
                  <div className="relative col-span-2">
                    <input
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      placeholder={productType === 'HS Code' ? 'e.g. 870829' : 'e.g. Auto parts, Garlic'}
                      className="w-full rounded-xl border border-gray-300 pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.02)]"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                  </div>
                </div>
              </div>

              {/* Search button */}
              <div className="md:col-span-1 flex items-end">
                <Button onClick={() => { /* debounced effect already triggers */ }} className="w-full gap-2" disabled={loading}>
                  <Search className="h-4 w-4" /> {loading ? 'Searching…' : 'Search'}
                </Button>
              </div>
            </div>

            {/* Actions removed: Reset and Download CSV */}
          </div>
        </div>

       
      </div>
    </section>
  );
}
