import get from '../src/get.js';

//Luodaan testidata testausta varten

const products = [
  {
    id: 1,
    name: 'Porkkana',
    price: 1,
    category: 'Vihannekset',
    producer: 'Pentin porkkana',
  },
  {
    id: 2,
    name: 'Peruna',
    price: 1.2,
    // category puuttuu kokonaan (skenaario 4: tuottaja jätti kategorian tyhjäksi)
    producer: 'Martin peruna', 
  },
  {
    id: 3,
    name: 'Omena',
    price: 0.5,
    category: null,                        // kategoria asetettu tyhjäksi null-arvolla
    producer: 'Onnin omena',
  },
  {
    id: 4,
    name: 'Mansikka',
    price: 5,
    category: 'Marjat',
    producer: 'Martin mansikka',
  },
  {
    id: 5,
    name: 'Kirjolohi',
    price: 12,
    category: 'Kala',
    producer: 'Kallen kala',
  },
    {
    id: 6,
    name: 'Sei',
    price: 8,
    category: 'Kala',
    producer: 'Kallen kala',
  },
];

// Ostoskori (skenaariot 1 ja 2)
const cart = {
  items: [
    { product: products[0], quantity: 2 },
    { product: products[5], quantity: 2 },
  ],
};

//testit get-funktiolle
describe('get – Part 1 plan tests', () => {
    test('returns product name', () => {
        expect(get(products[0], 'name')).toBe('Porkkana');
    });

     test('returns product price', () => {
        expect(get(products[0], 'price')).toBe(1);
    });

    test('returns product category', () => {
        expect(get(products[0], 'category')).toBe('Vihannekset');
    });

    test('returns product producer', () => {
        expect(get(products[0], 'producer')).toBe('Pentin porkkana');
    });

    test('returns undefined for non-existing property', () => {
        expect(get(products[0], 'nonExistingProperty')).toBeUndefined();
    });

    test('returns undefined for non-existing product', () => {
        expect(get(undefined, 'name')).toBeUndefined();
    });

    test('returns undefined for null product', () => {
        expect(get(null, 'name')).toBeUndefined();
    });
    
    test('returns undefined for non-existing product in cart', () => {
        expect(get(cart.items[2], 'product')).toBeUndefined();
    });

    test('returns correct product name from cart', () => {
        expect(get(cart.items[0].product, 'name')).toBe('Porkkana');
    });

    test('returns correct product price from cart', () => {
        expect(get(cart.items[1].product, 'price')).toBe(8);
    }); 

});
