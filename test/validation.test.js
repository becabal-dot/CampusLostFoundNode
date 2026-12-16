const { validateReportInput } = require('../lib/validation');

const baseValidReport = {
    report_type: 'found',
    item_name: 'Blue Tumbler',
    category: 'Personal Belongings',
    description: 'Insulated navy bottle near the library entrance.',
    color: 'Navy Blue',
    brand: 'Hydro',
    location: 'Main Library',
    event_date: '2026-12-15'
};

describe('validateReportInput', () => {
    it('accepts a valid report input', () => {
        const result = validateReportInput(baseValidReport);
        expect(result.valid).toBe(true);
        expect(result.errors).toHaveLength(0);
    });

    it('rejects an invalid report type', () => {
        const result = validateReportInput({ ...baseValidReport, report_type: 'stolen' });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Choose lost or found.');
    });

    it('rejects an empty item name', () => {
        const result = validateReportInput({ ...baseValidReport, item_name: '' });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Item name is required.');
    });

    it('rejects a whitespace-only item name', () => {
        const result = validateReportInput({ ...baseValidReport, item_name: '    ' });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Item name is required.');
    });

    it.each([
        ['1 character (minimum non-empty)', true,  'A'],
        ['150 characters (exact maximum)',   true,  'x'.repeat(150)],
        ['151 characters (above maximum)',   false, 'x'.repeat(151)]
    ])('item_name at %s -> valid: %s', (_label, expected, itemName) => {
        const result = validateReportInput({ ...baseValidReport, item_name: itemName });
        expect(result.valid).toBe(expected);
    });

    it('trims leading and trailing spaces on text fields', () => {
        const result = validateReportInput({
            ...baseValidReport,
            report_type: '  LOST  ',
            item_name: '  Black Wallet  ',
            location: '  IT Building  '
        });
        expect(result.valid).toBe(true);
        expect(result.value.report_type).toBe('lost');
        expect(result.value.item_name).toBe('Black Wallet');
        expect(result.value.location).toBe('IT Building');
    });

    it('accepts ñ and apostrophes in item name and description', () => {
        const result = validateReportInput({
            ...baseValidReport,
            item_name: "Señor O'Brien's Notebook",
            description: 'Found near Peñafrancia hall.'
        });
        expect(result.valid).toBe(true);
        expect(result.value.item_name).toBe("Señor O'Brien's Notebook");
    });

    it('rejects empty description', () => {
        const result = validateReportInput({ ...baseValidReport, description: '   ' });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Description is required.');
    });

    it.each([
        ['2000 characters (exact maximum)', true,  'd'.repeat(2000)],
        ['2001 characters (above maximum)', false, 'd'.repeat(2001)]
    ])('description at %s -> valid: %s', (_label, expected, desc) => {
        const result = validateReportInput({ ...baseValidReport, description: desc });
        expect(result.valid).toBe(expected);
    });

    it('rejects an invalid date format', () => {
        const result = validateReportInput({ ...baseValidReport, event_date: '12-15-2026' });
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('Please enter a valid date.');
    });

    it('handles missing input safely without throwing', () => {
        const result = validateReportInput();
        expect(result.valid).toBe(false);
    });
});