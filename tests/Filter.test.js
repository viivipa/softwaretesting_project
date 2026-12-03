import Filter from '../src/Filter.js';

describe('filter', () => {
  const producers = [
    { user: 'Pentin porkkana', active: true },
    { user: 'Onnin omena', active: false },
    { user: 'Kallen kala', active: true },
    { user: 'Martin mansikka', active: false},
    {user: 'Martin peruna', active: true }
    ];

    const producers2 = [
    { user: 'Pentin porkkana', active: true },
    { user: 'Onnin omena', active: true },
    { user: 'Kallen kala', active: true },
    { user: 'Martin mansikka', active: true},
    {user: 'Martin peruna', active: true }
    ];

    const products = [
        {name: 'Porkkana', active: ''},
        {name: 'Omena', active: ''},
        {name: 'Kala', active: ''},
        {name: 'Mansikka', active: ''},
        {name: 'Peruna', active: ''}
    ];

    it('should filter an array of producers by their active status', () => {
        const result = Filter(producers, (producer) => producer.active);

        expect(result).toEqual([
            { user: 'Pentin porkkana', active: true },
            { user: 'Kallen kala', active: true },
            { user: 'Martin peruna', active: true }
        ]);
    });

    it('should return an array of inactive producers', () => {
        const result = Filter(producers, (producer) => producer.active === false);

        expect(result).toEqual([
            { user: 'Onnin omena', active: false },
            { user: 'Martin mansikka', active: false }
        ]);
    });

    it('should return an empty array when no producers match the filter criteria', () => {
        const result = Filter(producers, (producer) => producer.active === null);
        
        expect(result).toEqual([]);
    });

    it('should throw an error when the filter function is not provided', () => {
        expect(() => {
            Filter(producers);
        }).toThrow();
    });

    it('should return an empty array when active is empty', () => {
        const result = Filter(products, (product) => product.active);

        expect(result).toEqual([]);
    });

    it('should return an empty array when no products match the filter criteria', () => {
        const result = Filter(products, (product) => product.name === "Avokado");
        
        expect(result).toEqual([]);
    });

    it('should handle null values in the array', () => {
        const result = Filter(null, (producer) => producer.active);
        
        expect(result).toEqual([]);
    });

    it('should return all producers when all are active', () => {
        const result = Filter(producers2, (producer) => producer.active);

        expect(result).toEqual([
            { user: 'Pentin porkkana', active: true },
            { user: 'Onnin omena', active: true },
            { user: 'Kallen kala', active: true },
            { user: 'Martin mansikka', active: true },
            { user: 'Martin peruna', active: true }
        ]);
    });
})
