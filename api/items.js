// สินค้าที่ร้านเบิกได้ — ทะเบียนเดียวกับหน้านับสต๊อกของ narai-branch (InventoryNarai.dbo.stock_item)
// office-server ตั้ง ORDER_ITEMS_BRANCH (ค่าเริ่มต้น UHC) = ทุกร้านเบิกได้ตามรายการของสาขานั้นในชีท item
// ไม่ตั้ง = เฉพาะสินค้าที่ผู้ดูแลตั้งให้ร้านนี้เบิกได้ (dbo.order_shop_item) — ร้านเอามาจาก token เสมอ ไม่รับจาก query

import { office } from '../lib/office.js';
import { ok, requireShop, replyError } from '../lib/http.js';

export default async function handler(req, res) {
  const session = requireShop(req, res);
  if (!session) return;
  try {
    const { items, configured, itemsBranch } = await office('orderShopItems', { shopNo: session.shopNo });
    return ok(res, { items, configured, itemsBranch: itemsBranch || null });
  } catch (e) {
    return replyError(res, e, 'items');
  }
}
