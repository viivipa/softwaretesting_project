import baseOrderBy from '../src/.internal/baseOrderBy.js';

"taulukko testeja varten"
const products = [
    {
        name: "Porkkana",
        producer: "Pentin porkkana",
        price: 1
    },
    {
        name: "Omena",
        producer: "Onnin Omena",
        price: 0.5
    },
    {
        name: "Kala",
        producer: "Kallen kala",
        price: 12
    },
    {
        name: "Mansikka",
        producer: "Martin mansikka",
        price: 5
    },
    {
        name: "Peruna",
        producer: "Martin peruna",
        price: 1
    }
];

describe('baseOrderBy', () => {
    it('should sort an array of products by their name in descending order', () => {
        const result = baseOrderBy(products,[(product) => product.name],['desc']);

        expect(result.map(p => p.name)).toEqual([
            'Porkkana',
            'Peruna',
            'Omena',
            'Mansikka',
            'Kala'
        ]);
    }); 

    it('should sort an array of products by their price in ascending order', () => {
        const result = baseOrderBy(products, [(product) => product.price], ['asc']);

        expect(result.map(p => p.price)).toEqual([
            0.5,
            1,
            1,
            5,
            12
        ]);
    });
    
    it('should throw an error when sorting by a non-existing property', () => {
        expect(() => {
            baseOrderBy(products, ['koko'], ['asc']);
        }).toThrow();
    });
 
    it('should sort an array of products by their producer in ascending order', () => {
        const result = baseOrderBy(products, [(product) => product.producer], ['asc']);
        
        expect(result.map(p => p.producer)).toEqual([
            'Kallen kala',
            'Martin mansikka',
            'Martin peruna',
            'Onnin Omena',
            'Pentin porkkana'
        ]);
    });

    it('should return an empty array when sorting an empty array', () => {
        const result = baseOrderBy([], ['name'], ['asc']);

        expect(result).toEqual([]);
    });

    it('should sort products by price in descending order', () => {
        const result = baseOrderBy(products, [(product) => product.price], ['desc']);

        expect(result.map(p => p.price)).toEqual([
            12, 
            5, 
            1, 
            1, 
            0.5
        ]);
    });

    it('should throw an error when input is not an array', () => {
        expect(() => {
            baseOrderBy("not an array", ['price'], ['asc']);
        }).toThrow();
    });
});
