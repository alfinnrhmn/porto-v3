import type { ImageMetadata } from 'astro';
import type { screenKeys } from './schema';

import posCatalog from '../../../assets/projects/stokpa/pos-catalog.jpg';
import posOrder from '../../../assets/projects/stokpa/pos-order.jpg';
import posPayment from '../../../assets/projects/stokpa/pos-payment.jpg';
import erpRecipe from '../../../assets/projects/stokpa/erp-recipe.jpg';
import erpMovements from '../../../assets/projects/stokpa/erp-stock-movements.jpg';
import erpSaleDetail from '../../../assets/projects/stokpa/erp-sale-detail.jpg';
import erpStockBalance from '../../../assets/projects/stokpa/erp-stock-balance.jpg';

import dPosCatalogTop from '../../../assets/projects/stokpa/detail-pos-catalog-top.webp';
import dPosOrderCards from '../../../assets/projects/stokpa/detail-pos-order-cards.webp';
import dPosOrderPanel from '../../../assets/projects/stokpa/detail-pos-order-panel.webp';
import dErpRecipeForm from '../../../assets/projects/stokpa/detail-erp-recipe-form.webp';
import dErpRecipeCost from '../../../assets/projects/stokpa/detail-erp-recipe-cost.webp';
import dPosPaymentSummary from '../../../assets/projects/stokpa/detail-pos-payment-summary.webp';
import dPosPaymentKeypad from '../../../assets/projects/stokpa/detail-pos-payment-keypad.webp';
import dErpMovementsColumns from '../../../assets/projects/stokpa/detail-erp-movements-columns.webp';
import dErpSaleReceipt from '../../../assets/projects/stokpa/detail-erp-sale-receipt.webp';
import dErpBalanceCardsLeft from '../../../assets/projects/stokpa/detail-erp-balance-cards-left.webp';
import dErpBalanceCardsRight from '../../../assets/projects/stokpa/detail-erp-balance-cards-right.webp';
import dErpBalanceRows from '../../../assets/projects/stokpa/detail-erp-balance-rows.webp';

export const screens: Record<(typeof screenKeys)[number], ImageMetadata> = {
  posCatalog,
  posOrder,
  posPayment,
  erpRecipe,
  erpMovements,
  erpSaleDetail,
  erpStockBalance,
};

export interface DetailWindow {
  src: ImageMetadata;
  alt: string;
  /** Height of the 350 px wide window in the mobile design; the window keeps this aspect ratio. */
  height: number;
}
export interface DetailGroup {
  label: string;
  windows: DetailWindow[];
}

/**
 * Zoomed crops of the screens, shown only on mobile (the whole screen is too small to read at
 * 350 px). Each crop was cut from the same capture with the offsets of the mobile design.
 */
export const details: Record<(typeof screenKeys)[number], DetailGroup[]> = {
  posCatalog: [
    {
      label: 'Detail · 2× · top of the screen',
      windows: [
        {
          src: dPosCatalogTop,
          alt: 'Zoomed top of the Stokpa cashier screen: shift, connection, search and categories',
          height: 190,
        },
      ],
    },
  ],
  posOrder: [
    {
      label: 'Detail 1 · 2× · catalog cards',
      windows: [
        {
          src: dPosOrderCards,
          alt: 'Zoomed catalog cards: Cafe Latte about 9 left, Cappuccino, Chocolate Latte sold out',
          height: 110,
        },
      ],
    },
    {
      label: 'Detail 2 · 2× · order panel',
      windows: [
        {
          src: dPosOrderPanel,
          alt: 'Zoomed order panel with dine in, take away or delivery, customer name and item notes',
          height: 285,
        },
      ],
    },
  ],
  erpRecipe: [
    {
      label: 'Detail 1 · 1.9× · the drink and its ingredients',
      windows: [
        {
          src: dErpRecipeForm,
          alt: 'Zoomed recipe form: product Cafe Latte and the three ingredients',
          height: 340,
        },
      ],
    },
    {
      label: 'Detail 2 · 3× · cost and margin',
      windows: [
        {
          src: dErpRecipeCost,
          alt: 'Zoomed estimate card with selling price, ingredient cost, gross profit and margin',
          height: 410,
        },
      ],
    },
  ],
  posPayment: [
    {
      label: 'Detail 1 · 2× · the order read back',
      windows: [
        {
          src: dPosPaymentSummary,
          alt: 'Zoomed order summary with three items, subtotal and total Rp 87.000',
          height: 395,
        },
      ],
    },
    {
      label: 'Detail 2 · 1.6× · payment methods and keypad',
      windows: [
        {
          src: dPosPaymentKeypad,
          alt: 'Zoomed payment methods cash, QRIS and transfer, quick amounts and keypad',
          height: 255,
        },
      ],
    },
  ],
  erpMovements: [
    {
      label: 'Detail · 2× · the key columns',
      windows: [
        {
          src: dErpMovementsColumns,
          alt: 'Zoomed stock movement table columns: movement type, outlet, item, change, balance and staff',
          height: 250,
        },
      ],
    },
  ],
  erpSaleDetail: [
    {
      label: 'Detail · 1.9× · the sale receipt',
      windows: [
        {
          src: dErpSaleReceipt,
          alt: 'Zoomed sale receipt with time, cashier, items, total and cash payment',
          height: 390,
        },
      ],
    },
  ],
  erpStockBalance: [
    {
      label: 'Detail 1 · 2× · the four cards',
      windows: [
        {
          src: dErpBalanceCardsLeft,
          alt: 'Zoomed summary cards: total items 8 and safe stock 7',
          height: 76,
        },
        {
          src: dErpBalanceCardsRight,
          alt: 'Zoomed summary cards: low stock 0 and critical or out 1',
          height: 76,
        },
      ],
    },
    {
      label: 'Detail 2 · 1.9× · from the milk to the empty row',
      windows: [
        {
          src: dErpBalanceRows,
          alt: 'Zoomed stock rows from Susu Segar 1.620 ml to Bubuk Cokelat 0 g against a minimum of 100 g',
          height: 155,
        },
      ],
    },
  ],
};
