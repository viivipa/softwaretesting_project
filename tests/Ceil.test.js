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
