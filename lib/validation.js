const ALLOWED_REPORT_TYPES = ['lost', 'found'];

function isValidDateString(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function cleanText(value) {
    return typeof value === 'string' ? value.trim() : '';
}

function validateReportInput(input = {}) {
    const errors = [];

    const report_type = cleanText(input.report_type).toLowerCase();
    const item_name = cleanText(input.item_name);
    const category = cleanText(input.category);
    const description = cleanText(input.description);
    const color = cleanText(input.color);
    const brand = cleanText(input.brand);
    const location = cleanText(input.location);
    const event_date = cleanText(input.event_date);

    if (!ALLOWED_REPORT_TYPES.includes(report_type)) {
        errors.push('Choose lost or found.');
    }

    if (!item_name) {
        errors.push('Item name is required.');
    } else if (item_name.length > 150) {
        errors.push('Item name must be 150 characters or fewer.');
    }

    if (!category) {
        errors.push('Category is required.');
    } else if (category.length > 100) {
        errors.push('Category must be 100 characters or fewer.');
    }

    if (!description) {
        errors.push('Description is required.');
    } else if (description.length > 2000) {
        errors.push('Description must be 2000 characters or fewer.');
    }

    if (color.length > 50) {
        errors.push('Color must be 50 characters or fewer.');
    }

    if (brand.length > 100) {
        errors.push('Brand must be 100 characters or fewer.');
    }

    if (!location) {
        errors.push('Location is required.');
    } else if (location.length > 150) {
        errors.push('Location must be 150 characters or fewer.');
    }

    if (!isValidDateString(event_date)) {
        errors.push('Please enter a valid date.');
    }

    return {
        valid: errors.length === 0,
        errors,
        value: {
            report_type,
            item_name,
            category,
            description,
            color: color || null,
            brand: brand || null,
            location,
            event_date
        }
    };
}

module.exports = {
    ALLOWED_REPORT_TYPES,
    isValidDateString,
    validateReportInput
};