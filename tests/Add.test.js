import add from '../src/add.js';

describe('add', () => {
    test('adds two positive numbers', () => {
        expect(add(4, 5)).toBe(9); //Odotus: add(4,5) palauttaa 9
    });

    test('adds negative and positive numbers', () => {
        expect(add(-2, 3)).toBe(1); //Odotus: add(-2,3) palauttaa 1
    });

    test('adds two positive numbers with decimal', () => {
        expect(add(2.5, 3.5)).toBe(6); //Odotus: add(2.5,3.5) palauttaa 6
    });

    test('adds two zeros', () => {
        expect(add(0, 0)).toBe(0); //Odotus: add(0,0) palauttaa 0
    });

    test('adds two negative numbers', () => {
        expect(add(-3, -7)).toThrow(TypeError); //Odotus: add(-3,-7) palauttaa TypeError
    });

    test('adds char and positive number', () => {
        expect(add('A', 3)).toThrow('Invalid input'); //Odotus: add('a',5) palauttaa invalid input
    });

    test('adds string and positive number', () => {
        expect(add('pöö', 3)).toThrow('Invalid input'); //Odotus: add('pöö',5) palauttaa invalid input
    });
});
