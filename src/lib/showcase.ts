// 首頁與產品頁共用的展示資料：產品（依價格排序）、「我適合哪一組」、社群帳號、活動折扣碼。
import { getEntry, getEntries } from 'astro:content';
import { all, listed, published } from './site';

export async function showcase() {
  const brands = new Map((await all('brands')).map((b) => [b.id, b.data.name]));
  const products = (await listed('products')).sort((a, b) => (a.data.price?.amount ?? 0) - (b.data.price?.amount ?? 0));
  // 首頁與產品頁的「我適合哪一組」固定用 KORENA 三組比較
  const cmp = (await all('comparisons')).find((c) => c.id === 'korena-5-vs-11-vs-17-piece-set');
  const pickIf = cmp ? await Promise.all(cmp.data.pickIf.filter((p) => p.product).map(async (p) => ({ ...p, entry: await getEntry(p.product!) }))) : [];
  const cmpProducts = cmp ? await getEntries(cmp.data.products) : [];
  const needs = await all('needs');
  const guides = await all('guides');
  return { brands, products, cmp, cmpProducts, pickIf, needs, guides, published };
}

// 社群帳號。填了才會顯示成可點的按鈕，沒填的顯示「待設定」。
export const SOCIAL: { label: string; url: string | null }[] = [
  { label: 'Instagram', url: null },
  { label: 'YouTube', url: null },
  { label: 'Threads', url: null },
  { label: 'LINE 官方帳號', url: null },
];

// 首頁與關於頁用的裁切版：從品牌官網圖裁出產品本身，並壓成 webp。沒有裁切版的就用原圖。
// 寬高要跟檔案一致（版面不跳動）。
const CUT: Record<string, { src: string; w: number; h: number }> = {
  '/images/bffect/tranexamic-serum.jpg': { src: '/images/home/bffect-serum.webp', w: 586, h: 586 },
};
const SIZE: Record<string, [number, number]> = {
  '/images/korena/set-5-items.webp': [440, 220],
  '/images/korena/set-11-items.webp': [544, 726],
  '/images/korena/mood-gold.jpg': [1001, 678],
  '/images/bffect/tranexamic-serum.jpg': [900, 900],
};
const FALLBACK = '/images/korena/mood-gold.jpg';
export const photo = (src = FALLBACK) => ({ src, w: SIZE[src]?.[0] ?? 900, h: SIZE[src]?.[1] ?? 900 });
export const cut = (src = FALLBACK) => CUT[src] ?? photo(src);

// 主題照片：情境照，不是站上產品
export const TOPIC_PHOTO: Record<string, string> = {
  spots: '/images/home/topic-spots.webp', whitening: '/images/home/topic-whitening.webp',
  clinic: '/images/home/topic-clinic.webp', sets: '/images/home/topic-sets.webp',
};
