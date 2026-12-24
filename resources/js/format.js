export const number = value => value.toLocaleString('ro-RO');

export const amount = value => (parseFloat(value) || 0).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const price = value => `${amount(value)} lei`;

/** What the client price takes off the selling price (−) or adds to it (+), on the whole line. */
export const lineDiscount = ({ discount }) => `${discount < 0 ? '+' : ''}${amount(-discount)}`;

/** The discounts given on the lines. A higher client price is already in the subtotal, so it is not taken out of it. */
export const productsDiscount = items => Object.values(items || {}).reduce((sum, { discount }) => sum + Math.max(parseFloat(discount) || 0, 0), 0);

/** The price of a product: with SKUs at different prices, the lowest one, shown as „de la”. */
export function productPrice(item) {
    const prices = (item.variants || []).map(variant => parseFloat(variant.price_selling?.price)).filter(Boolean);
    const lowest = Math.min(...prices);

    return lowest < Math.max(...prices) ? { from: true, value: lowest } : { from: false, value: item.price };
}

export const local = texts => texts?.ro || Object.values(texts || {}).find(Boolean) || '';

export const title = item => local(item.title);

export const image = item => item.image_versions?.small || item.first_image;

/** In stock without a quantity = a product whose stock is not tracked. */
export function stock(available, quantity, unit, total = false) {
    if (! available) {
        return 'Fără stoc';
    }

    const label = total ? 'Stoc total' : 'În stoc';

    return quantity > 0 ? `${label}: ${quantityOf(quantity, unit)}` : label;
}

export const quantityOf = (quantity, unit) => `${number(quantity)} ${unit || 'buc'}`;

export const stockColor = available => available ? 'text-green-700 dark:text-green-400' : 'text-gray-500 dark:text-gray-400';

export const percent = value => value === null || value === undefined ? '–' : `${value.toLocaleString('ro-RO', { maximumFractionDigits: 1 })}%`;

export const profitColor = value => value < 0 ? 'text-red-700 dark:text-red-400' : 'text-green-700 dark:text-green-400';

export const purchaseHelp = 'Prețul fără TVA, completat în CMS pe fiecare variantă. Este o informație internă: nu apare în ofertă sau pe site.';

/** The markup: the margin compared with the cost, the way sellers often quote it. */
const markup = (profit, cost) => cost > 0 ? ` Raportată la achiziție (adaos comercial): ${percent(profit / cost * 100)}.` : '';

/** The calculation of the gross margin of a SKU, with its own figures; with a quantity, of a whole line, after the extra discount. */
export function marginHelp({ net, profit, purchase, vat_rate: rate }, quantity) {
    const vat = rate === undefined ? '' : ` (TVA ${number(rate)}%)`;
    const cost = purchase * (quantity || 1);

    return `${quantity ? 'Vânzarea liniei' : 'Prețul de vânzare'} fără TVA${vat}${quantity ? ', după discountul suplimentar,' : ''} minus ${quantity > 1 ? `achiziția a ${number(Number(quantity))} bucăți` : 'prețul de achiziție'}: `
        + `${price(net)} − ${price(cost)} = ${price(profit)}. Procentul este din vânzarea fără TVA.${markup(profit, cost)}`;
}

/** The same for the whole offer. Not the accounting gross profit, which also takes out the other expenses. */
export function offerMarginHelp({ net, cost, profit, missing }) {
    return `Vânzarea fără TVA, după discount, minus costul de achiziție${missing ? ' (doar liniile cu preț de achiziție)' : ''}: ${price(net)} − ${price(cost)} = ${price(profit)}. `
        + `Procentul este din vânzarea fără TVA.${markup(profit, cost)} Transportul, salariile și alte cheltuieli nu sunt scăzute. Este o informație internă: nu apare în documentul ofertei.`;
}

/** What the margin of the offer leaves out. */
export const missingCosts = count => count === 1
    ? '1 linie fără preț de achiziție nu e inclusă'
    : `${count}${count % 100 >= 20 || count % 100 === 0 ? ' de' : ''} linii fără preț de achiziție nu sunt incluse`;
