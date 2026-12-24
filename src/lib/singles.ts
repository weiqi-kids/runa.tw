// 組合下架後，官網還有賣的單瓶。不另建產品頁（網址不增加），只在提到已下架組合的地方並列。
// 只寫官網商品頁查得到的事實；checkedAt 是打開官網查看的日期，改價格或庫存時一起改。
// 連結一律經 outbound() 轉換，rel 與聯盟規則跟產品頁的購買按鈕相同。
export interface Single {
  id: string; name: string; size: string; price: number; soldOut: boolean;
  url: string; image: string; facts: string[];
}
export const SINGLES: Record<string, { brand: string; checkedAt: Date; items: Single[] }> = {
  korena: {
    brand: 'KORENA',
    checkedAt: new Date('2026-12-24'),
    items: [
      {
        id: 'korena-single-essence', name: '璀璨時空魚子金萃精華', size: '50ml', price: 3980, soldOut: false,
        url: 'https://www.korena.tw/products/eclat-dor-truffle-gold-essence-1r', image: '/images/korena/essence.webp',
        facts: ['高濃縮精華型態，全膚質適用', '效期至 2027/10/30'],
      },
      {
        id: 'korena-single-cream', name: '璀璨時空小藍鑽晚霜', size: '50ml', price: 2980, soldOut: false,
        url: 'https://www.korena.tw/products/radiant-caviar-truffle-gold-eternal-creamr', image: '/images/korena/cream.webp',
        facts: ['固態質地，用手溫化開成乳霜', '效期至 2027/10/31'],
      },
      {
        id: 'korena-single-toner', name: '璀璨時空魚子金萃煥顏露', size: '120ml', price: 1980, soldOut: true,
        url: 'https://www.korena.tw/products/truffle-gold-tonerr', image: '/images/korena/toner.webp',
        facts: ['水乳比例 7:3，韓國原裝', '效期至 2027/10/23'],
      },
    ],
  },
};
/** 這幾個產品裡有哪些品牌的組合已下架、而且查得到單賣的 */
export const singlesFor = (products: { data: { brand: { id: string }; endedAt?: Date } }[]) =>
  [...new Set(products.filter((p) => p.data.endedAt).map((p) => p.data.brand.id))].filter((id) => SINGLES[id]);
