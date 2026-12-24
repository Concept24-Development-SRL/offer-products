export const number = value => value.toLocaleString('ro-RO');

export const price = value => `${(parseFloat(value) || 0).toLocaleString('ro-RO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei`;

export const local = texts => texts?.ro || Object.values(texts || {}).find(Boolean) || '';

export const title = item => local(item.title);

export const image = item => item.image_versions?.small || item.first_image;

/** In stock without a quantity = a product whose stock is not tracked. */
export function stock(available, quantity, unit, total = false) {
    if (! available) {
        return 'Fără stoc';
    }

    const label = total ? 'Stoc total' : 'În stoc';

    return quantity > 0 ? `${label}: ${number(quantity)} ${unit || 'buc'}` : label;
}

export const stockColor = available => available ? 'text-green-700 dark:text-green-400' : 'text-gray-500 dark:text-gray-400';

export const percent = value => value === null || value === undefined ? '–' : `${value.toLocaleString('ro-RO', { maximumFractionDigits: 1 })}%`;

export const profitColor = value => value < 0 ? 'text-red-700 dark:text-red-400' : 'text-green-700 dark:text-green-400';

/** What the profit of the offer leaves out. */
export const missingCosts = count => count === 1
    ? '1 linie fără preț de achiziție nu e inclusă'
    : `${count}${count % 100 >= 20 || count % 100 === 0 ? ' de' : ''} linii fără preț de achiziție nu sunt incluse`;
