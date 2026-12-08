import add from '../src/add.js';

// Tämän funktion yksikkötestit suunniteltu part 1 vaiheessa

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
        expect(add(-3, -7)).toBe(0); //Odotus: verkkokaupassa summa ei saa olla negatiivinen
    });

    test('adds char and positive number', () => {
        expect(() => add('A', 2)).toThrow('Invalid input'); //Odotus: add('A',2) palauttaa invalid input
    });

    test('adds string and positive number', () => {
        expect(() => add('pöö', 3)).toThrow('Invalid input'); //Odotus: add('pöö',3) palauttaa invalid input
    });
});

// AI-generoidut testit (Claude Opus 5.5)
describe('add - Part 2 AI tests', () => {

    describe('basic arithmetic (oracle: documentation)', () => {
        test('AI-1: returns the documented example result add(6, 4) = 10', () => {
            expect(add(6, 4)).toBe(10);
        });

        test('AI-2: adding zero returns the other number', () => {
            expect(add(5, 0)).toBe(5);
            expect(add(0, 5)).toBe(5);
        });

        test('AI-3: addition is commutative', () => {
            expect(add(3, 7)).toBe(add(7, 3));
        });

        test('AI-4: adds two negative numbers mathematically', () => {
            expect(add(-3, -7)).toBe(-10);
        });

        test('AI-5: handles large numbers up to the safe integer limit', () => {
            expect(add(Number.MAX_SAFE_INTEGER - 1, 1)).toBe(Number.MAX_SAFE_INTEGER);
        });
    });

    describe('decimal prices (oracle: two decimal accuracy)', () => {
        test('AI-6: adds decimal prices with two decimal accuracy', () => {
            expect(add(19.99, 5.01)).toBeCloseTo(25.0, 2);
        });

        test('AI-7: floating point sum 0.1 + 0.2 is close to 0.3', () => {
            expect(add(0.1, 0.2)).toBeCloseTo(0.3, 2);
        });

        test('AI-8: floating point sum 0.1 + 0.2 is exactly 0.3 (can be shown to the user as is)', () => {
            expect(add(0.1, 0.2)).toBe(0.3);
        });
    });

    describe('missing arguments (oracle: source code defaults)', () => {
        test('AI-9: returns 0 when both arguments are missing', () => {
            expect(add()).toBe(0);
        });

        test('AI-10: returns the first number when the second is missing', () => {
            expect(add(5)).toBe(5);
        });

        test('AI-11: returns the second number when the first is undefined', () => {
            expect(add(undefined, 5)).toBe(5);
        });

        test('AI-12: treats null as 0', () => {
            expect(add(null, 5)).toBe(5);
        });
    });

    describe('e-commerce input validation (oracle: e-commerce requirements)', () => {
        test('AI-13: numeric strings from a form are added as numbers', () => {
            expect(add('1', 2)).toBe(3);
        });

        test('AI-14: a letter is not accepted as a number', () => {
            expect(() => add('A', 2)).toThrow(TypeError);
        });

        test('AI-15: the result is never a string', () => {
            expect(typeof add('pöö', 3)).toBe('number');
        });

        test('AI-16: NaN input does not produce a valid looking price', () => {
            expect(add(NaN, 1)).not.toBeNaN();
        });

        test('AI-17: a cart total never becomes negative', () => {
            expect(add(-3, -7)).toBeGreaterThanOrEqual(0);
        });
    });
});
