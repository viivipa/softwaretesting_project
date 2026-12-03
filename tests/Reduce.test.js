import reduce from '../src/reduce.js';

// Testidatat:
const cart = [
  { name: 'Porkkana', price: 1, quantity: 2 },
  { name: 'Sei', price: 8, quantity: 2 },
];

const decimalCart = [
    { name: 'Omena', price: 0.1, quantity: 1 },
    { name: 'Porkkana', price: 0.2, quantity: 4 },
    { name: 'Mansikka', price: 0.3, quantity: 9 },
];

const fishProducts = [
            { name: 'Kirjolohi', price: 12, category: 'Kala' },
            { name: 'Sei', price: 8, category: 'Kala' },
            { name: 'Lohi', price: 15, category: 'Kala' },
        ];

// testit reduce-funktiolle
describe('reduce - Part 1 plan tests', () => {
    test('calculates shopping cart total', () => {
        const total = reduce(cart, (sum, item) => sum + item.price * item.quantity, 0);
        expect(total).toBe(18); // Odotus: 1 € × 2 + 8 € × 2 = 18 €
    });

    test('calculates shopping cart total with empty cart', () => {
        const emptyCart = [];
        const total = reduce(emptyCart, (sum, item) => sum + item.price * item.quantity, 0);
        expect(total).toBe(0); // Odotus: tyhjä ostoskori palauttaa 0 €
    });   

    test('calculates shopping cart total with single item', () => {
        const singleItemCart = [{ name: 'Omena', price: 0.5, quantity: 4 }];
        const total = reduce(singleItemCart, (sum, item) => sum + item.price * item.quantity, 0);
        expect(total).toBe(2); // Odotus: 0.5 € × 4 = 2 €
    });

    test('calculates shopping cart total with multiple items of same product', () => {
        const multipleSameItemsCart = [
            { name: 'Mansikka', price: 5, quantity: 1 },
            { name: 'Mansikka', price: 5, quantity: 3 },
        ];
        const total = reduce(multipleSameItemsCart, (sum, item) => sum + item.price * item.quantity, 0);
        expect(total).toBe(20); // Odotus: 5 € × (1 + 3) = 20 €
    });

    test('returns undefined for empty cart without initial value', () => {
        const total = reduce([], (sum, item) => sum + item.price * item.quantity);
        expect(total).toBeUndefined(); // Odotus: tyhjä ostoskori ilman alkusummaa palauttaa undefined
    });

    test('calculates shopping cart total with decimal prices', () => {
        const total = reduce(decimalCart, (sum, item) => sum + item.price * item.quantity, 0);
        expect(total).toBeCloseTo(3.6); // Odotus: 0.1 € × 1 + 0.2 € × 4 + 0.3 € × 9 = 3.6 €
    });

    test('finds the cheapest fish product', () => {
        const cheapest = reduce(fishProducts, (min, item) => (item.price < min.price ? item : min));
        expect(cheapest.name).toBe('Sei'); // Odotus: Sei on halvin (8 €)
    });

    test('finds the most expensive fish product', () => {
        const mostExpensive = reduce(fishProducts, (max, item) => (item.price > max.price ? item : max));
        expect(mostExpensive.name).toBe('Lohi'); // Odotus: Lohi on kallein (15 €)
    });

});
