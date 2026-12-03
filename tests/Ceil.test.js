import ceil from '../src/ceil.js';

// testit ceil-funktiolle
// testataan positiivisten lukujen pyöristämistä ylöspäin
// kahden desimaalin tarkkuudella.
// verkkokaupassa negatiivisia lukuja ei sallita

describe('ceil - Part 1 plan tests', () => {
    test('rounds up a positive number with 2 decimal', () => {
        expect(ceil(4.006, 2)).toBe(4.01); //Odotus: ceil(4.006, 2) palauttaa 4.01
    });

    test('rounds up a positive number with 2 decimal', () => {
        expect(ceil(6.004, 2)).toBe(6.01); //Odotus: ceil(6.004, 2) palauttaa 6.01
    });

    test('rounds up zero with 2 decimal', () => {
        expect(ceil(0, 2)).toBe(0.00); //Odotus: ceil(0, 2) palauttaa 0.00
    });

    test('rounds up a negative number with 2 decimal', () => {
        expect(ceil(-0.0001, 2)).toBe(0.00); //Odotus: ceil(-0.0001, 2) palauttaa 0.00
    });

    test('rounds up a positive number with 2 decimal', () => {
        expect(ceil(0.002, 2)).toBe(0.01); //Odotus: ceil(0.001, 2) palauttaa 0.01
    });

    test('rounds up a positive number with 2 decimal', () => {
        expect(ceil(0.0001, 2)).toBe(0.01); //Odotus: ceil(0.0001, 2) palauttaa 0.01
    });

    test('rounds up a positive number with 2 decimal', () => {
        expect(ceil(0.00008, 2)).toBe(0.01); //Odotus: ceil(0.00008, 2) palauttaa 0.01
    });

     test('rounds up zero with 2 decimal', () => {
        expect(ceil(0.000000, 2)).toBe(0.00); //Odotus: ceil(0.000000, 2) palauttaa 0.00
    });

    test('rounds up a positive number with 2 decimal', () => {
        expect(ceil(153200.004, 2)).toBe(153200.01); //Odotus: ceil(153200.004, 2) palauttaa 153200.01
    });

    test('rounds up a positive number with 2 decimal', () => {
        expect(ceil(15.333, 2)).toBe(15.34); //Odotus: ceil(15.333, 2) palauttaa 15.34
    });

    test('rounds up a negative number with 2 decimal', () => {
        expect(ceil(-0.9988, 2)).toBe(0.00); //Odotus: ceil(-0.9988, 2) palauttaa 0.00
    });

    test('rounds up a negative number with 2 decimal', () => {
        expect(ceil(-0.099, 2)).toBe(0.00); //Odotus: ceil(-0.099, 2) palauttaa 0.00
    });
});

// AI-generoidut testit (Claude Opus 5.5)
describe('ceil - Part 2 AI tests', () => {

    describe('documented examples (oracle: documentation)', () => {
        test('AI-1: rounds up to an integer when precision is not given', () => {
            expect(ceil(4.006)).toBe(5);
        });

        test('AI-2: rounds up to two decimals', () => {
            expect(ceil(6.004, 2)).toBe(6.01);
        });

        test('AI-3: rounds up to hundreds with negative precision', () => {
            expect(ceil(6040, -2)).toBe(6100);
        });
    });

    describe('price rounding (oracle: two decimal accuracy)', () => {
        test('AI-4: keeps a whole price unchanged', () => {
            expect(ceil(5, 2)).toBe(5);
        });

        test('AI-5: keeps a price that already has two decimals unchanged', () => {
            expect(ceil(4.01, 2)).toBe(4.01);
        });

        test('AI-6: rounds up a half cent', () => {
            expect(ceil(1.005, 2)).toBe(1.01);
        });

        test('AI-7: rounds up to one decimal', () => {
            expect(ceil(4.01, 1)).toBe(4.1);
        });

        test('AI-8: rounds up a very small number written in exponent form', () => {
            expect(ceil(1e-7, 2)).toBe(0.01);
        });

        test('AI-9: returns a number', () => {
            expect(typeof ceil(4.006, 2)).toBe('number');
        });

        test('AI-10: price sum 0.1 + 0.2 is rounded to 0.30', () => {
            expect(ceil(0.1 + 0.2, 2)).toBe(0.3);
        });
    });

    describe('negative numbers (oracle: mathematics)', () => {
        test('AI-11: rounds a negative number up towards zero', () => {
            expect(ceil(-4.006, 2)).toBe(-4);
        });
    });

    describe('e-commerce input validation (oracle: e-commerce requirements)', () => {
        test('AI-12: a numeric price string from a form is rounded as a number', () => {
            expect(ceil('4.006', 2)).toBe(4.01);
        });

        test('AI-13: a rounded price is never negative', () => {
            expect(ceil(-0.99, 2)).toBeGreaterThanOrEqual(0);
        });

        test('AI-14: a text that is not a number is rejected', () => {
            expect(() => ceil('abc', 2)).toThrow();
        });

        test('AI-15: a missing price is rejected', () => {
            expect(() => ceil(undefined, 2)).toThrow();
        });
    });
});
