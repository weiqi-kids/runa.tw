import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE_NAME = '月奈創角｜AI產品嚴選';
export const SITE_SHORT = '月奈創角';
export const TAGLINE = 'AI 幫忙把商品找出來，月奈讀官網、算價格、記筆記，寫清楚適合誰和缺點。';

// 本機與預覽建置：全站 noindex＋robots 全擋。GitHub Actions 部署到 runa.tw 時設 PUBLIC_SITE_STAGE=production。
export const IS_PRODUCTION = import.meta.env.PUBLIC_SITE_STAGE === 'production';

// GA4 與 Search Console 驗證碼放 GitHub repository variables（RUNA_GA_ID、RUNA_GSC_TOKEN），
// 不是 secrets——它們本來就會出現在每一頁的原始碼裡。沒設就不輸出。
// 用 `||` 不用 `??`：workflow 寫 `${{ vars.X }}` 時，變數沒設會得到空字串而不是 undefined。
export const GA_ID = process.env.RUNA_GA_ID || '';
export const GSC_TOKEN = process.env.RUNA_GSC_TOKEN || '';

export const NAV = [
  { href: '/lab/', label: '研究筆記' },
  { href: '/picks/', label: 'AI產品嚴選' },
  { href: '/categories/', label: '找產品' },
  { href: '/needs/', label: '找需求' },
  { href: '/comparisons/', label: '產品比較' },
  { href: '/guides/', label: '指南' },
  { href: '/media/', label: '影音' },
  { href: '/about/', label: '關於' },
];

// 指南的主題與閱讀順序：首頁「從問題找答案」和 /guides/ 依這裡分組。
// 每篇 published 的指南都要掛在一個主題底下（test/dist.test.mjs 擋著），新寫的指南記得加進來。
// comparisons 是同主題的比較頁，跟在指南後面。
export const TOPICS = [
  {
    id: 'spots', name: '臉上的斑', intro: '先分清楚是哪一種斑，再決定擦什麼、要不要看醫生。',
    guides: ['fade-dark-spots-with-skincare', 'melasma-guide', 'sun-spots-age-spots', 'acne-marks-fading', 'acne-scar-pits'],
    comparisons: [] as string[],
  },
  {
    id: 'whitening', name: '美白淡斑成分與產品', intro: '傳明酸、熊果素、維他命 C、淡斑藥膏差在哪，淡斑精華怎麼挑、怎麼擦。',
    guides: ['how-to-use-dark-spot-serum', 'tranexamic-arbutin-vitamin-c', 'tranexamic-acid-guide', 'arbutin-guide', 'whitening-cream-hydroquinone'],
    comparisons: ['dark-spot-serums-tranexamic-niacinamide'],
  },
  {
    id: 'clinic', name: '雷射與醫美', intro: '皮秒、電波、美白針的原理、價格、恢復期，打完怎麼保養。',
    guides: ['pico-laser-guide', 'post-laser-skincare', 'radiofrequency-guide', 'whitening-injection'],
    comparisons: [] as string[],
  },
  {
    id: 'sets', name: '保養組合怎麼挑', intro: '組合怎麼算才划算，抗老精華組合怎麼比。',
    guides: ['how-to-read-skincare-bundle'],
    comparisons: ['anti-aging-serum-sets-5-brands', 'korena-5-vs-11-vs-17-piece-set'],
  },
] as const;

// 找產品的大分類與排列順序。沒有品類的組別不顯示（「整理中」看起來像沒做完的網站），
// 也不產生頁面（空頁就是薄頁）。
export const CATEGORY_GROUPS = ['3C科技', 'AI工具', '居家生活', '親子育兒', '美妝保養', '健康生活', '戶外旅行'];

export const isTesting = (p: { data: { stage?: string } }) => p.data.stage === 'testing';
/** 實驗筆記最新的一筆（沒有就 undefined） */
export const latestLog = <T extends { date: Date }>(log: T[]) => [...log].sort((a, b) => +b.date - +a.date)[0];

export const isDraft = (e: { data: { status?: string } }) => e.data.status !== 'published';

type Name = 'brands' | 'categories' | 'needs' | 'products' | 'comparisons' | 'guides';
/** 每個頁面都會產生（含草稿，草稿會掛橫幅、noindex）；列表頁用 listed()，sitemap、llms.txt 只取 published。 */
export async function all<N extends Name>(name: N): Promise<CollectionEntry<N>[]> {
  return getCollection(name);
}
export async function published<N extends Name>(name: N): Promise<CollectionEntry<N>[]> {
  return (await getCollection(name)).filter((e) => !isDraft(e as never));
}
/** 列表頁用：正式站只列 published（草稿只能用直接網址打開，給站主審閱）；本機開發建置全部列出。 */
export async function listed<N extends Name>(name: N): Promise<CollectionEntry<N>[]> {
  return IS_PRODUCTION ? published(name) : all(name);
}

export const path = {
  product: (id: string) => `/products/${id}/`,
  category: (id: string) => `/categories/${id}/`,
  need: (id: string) => `/needs/${id}/`,
  comparison: (id: string) => `/comparisons/${id}/`,
  guide: (id: string) => `/guides/${id}/`,
  brand: (id: string) => `/brands/${id}/`,
  lab: '/lab/',
};

export const ymd = (d: Date) => d.toISOString().slice(0, 10);

// JSON-LD 的 citation：頁尾「資料來源」原樣輸出，順序與內文〔n〕一致。AI 引用時才找得到出處。
export const citationLd = (sources: { title: string; url: string; publisher?: string }[]) =>
  sources.length ? {
    citation: sources.map((s) => ({
      '@type': 'CreativeWork', name: s.title, url: s.url,
      ...(s.publisher ? { publisher: { '@type': 'Organization', name: s.publisher } } : {}),
    })),
  } : {};
export const twd = (n: number) => `NT$${n.toLocaleString('en-US')}`;

export const MEDIA_LABEL = { youtube: 'YouTube', shorts: 'Shorts', instagram: 'Instagram', reels: 'Reels' } as const;
