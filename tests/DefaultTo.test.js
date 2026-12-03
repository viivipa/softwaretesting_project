import defaultTo from '../src/defaultTo.js';

// testit defaultTo-funktiolle
// defaultTo-funktiota käytetään valinnaisille kentille.
// jos arvo puuttuu (esim. tuottaja jätti kategorian tyhjäksi, skenaario 4),
// käytetään oletusarvoa. Oikeita arvoja (myös 0 ja '') ei saa korvata.

describe('defaultTo - unit tests', () => {

    describe('missing values (default value is returned)', () => {
        test('returns default value when value is undefined', () => {
            expect(defaultTo(undefined, 'Muut')).toBe('Muut'); // Odotus: kategoria puuttuu kokonaan -> 'Muut'
        });

        test('returns default value when value is null', () => {
            expect(defaultTo(null, 'Muut')).toBe('Muut'); // Odotus: kategoria tyhjennetty null-arvolla -> 'Muut'
        });

        test('returns default value when value is NaN', () => {
            // Dokumentaation mukaan NaN korvataan oletusarvolla.
            expect(defaultTo(NaN, 0)).toBe(0); // Odotus: NaN -> 0
        });
    });

    describe('real values (value is returned unchanged)', () => {
        test('returns given category instead of default value', () => {
            expect(defaultTo('Vihannekset', 'Muut')).toBe('Vihannekset'); // Odotus: kategoria annettu -> 'Vihannekset'
        });

        test('returns given price instead of default value', () => {
            expect(defaultTo(5, 1)).toBe(5); // Odotus: hinta annettu -> 5
        });

        test('returns 0 instead of default value', () => {
            expect(defaultTo(0, 1)).toBe(0); // Odotus: varastosaldo 0 on oikea arvo -> 0
        });

        test('returns empty string instead of default value', () => {
            expect(defaultTo('', 'Muut')).toBe(''); // Odotus: tyhjä merkkijono ei ole puuttuva arvo -> ''
        });

    });
});
