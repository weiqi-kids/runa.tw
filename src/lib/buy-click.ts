// 點購買按鈕送 GA 事件 buy_click（產品、品牌、位置、是否聯盟連結）。選品 SOP 用它判斷哪些產品真的有人想買。
// 開發建置沒有載入 GA，gtag 不存在時什麼都不做。
for (const a of document.querySelectorAll<HTMLAnchorElement>('[data-out]')) {
  a.addEventListener('click', () => {
    const g = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    g?.('event', 'buy_click', {
      product_id: a.dataset.out, brand_id: a.dataset.brand, placement: a.dataset.place,
      affiliate: a.rel.includes('sponsored') ? 'yes' : 'no',
      transport_type: 'beacon',
    });
  });
}
export {};
