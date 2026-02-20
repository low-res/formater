# Formater

A lightweight, zero-dependency formatter for numbers, dates, currencies and more with i18n support.

## Installation

```bash
npm install formater
```

## Usage

```javascript
import Formater from 'formater';

// Format a number
Formater.formatValueToType(1000, 'float');     // "1,000.00"
Formater.formatValueToType(1000, 'int');       // "1,000"
Formater.formatValueToType(1000, 'currency');  // "$ 1,000.00"

// Format a date
Formater.formatValueToType('2024-03-15', 'date');  // "2024-03-15"

// Format with German locale
Formater.setLocale('de');
Formater.formatValueToType(1000, 'float');     // "1.000,00"
Formater.formatValueToType(1000, 'currency');  // "€ 1.000,00"
Formater.formatValueToType('2024-03-15', 'date');  // "15.03.2024"
```

## Built-in Formats

| Format | Description | Example (en) | Example (de) |
|--------|-------------|--------------|--------------|
| `float` | Number with 2 decimals | `1,000.00` | `1.000,00` |
| `float-1` | Number with 1 decimal | `1,000.0` | `1.000,0` |
| `int` | Integer with thousand separators | `1,000` | `1.000` |
| `percent` | Percentage with 1 decimal | `12.0 %` | `12,0 %` |
| `percent-ceil` | Rounded percentage | `34 %` | `34 %` |
| `time` | Seconds to HH:MM:SS | `17:44:06` | `17:44:06` |
| `date` | Date formatting | `2024-03-15` | `15.03.2024` |
| `currency` | Currency formatting | `$ 1,000.00` | `€ 1.000,00` |

## Localization

Currently supported locales: `en` (default), `de`

```javascript
// Set locale
Formater.setLocale('de');

// Get current locale
Formater.getLocale();  // "de"
```

## Custom Formats

Define your own format processors:

```javascript
// Add a custom format
Formater.addCustomFormat('uppercase', (value, locale) => {
  return String(value).toUpperCase();
});

// Use it
Formater.formatValueToType('hello', 'uppercase');  // "HELLO"

// Remove it
Formater.removeCustomFormat('uppercase');
```

The processor function receives:
- `value` - The value to format
- `locale` - The current locale string
- `context` - Optional context passed to `formatValueToType`

## API

### `formatValueToType(value, formatId, [context])`
Format a value using the specified format.

### `setLocale(locale)`
Set the locale for formatting (e.g., `'en'`, `'de'`).

### `getLocale()`
Get the current locale.

### `addCustomFormat(formatId, processorFunction)`
Add a custom format definition.

### `removeCustomFormat(formatId)`
Remove a custom format definition.

### `hasFormat(formatId)`
Check if a format exists.

## Features

- Zero runtime dependencies
- Uses native `Intl.NumberFormat` for number formatting
- ES6 module syntax
- Singleton pattern for consistent state
- Extensible with custom formats

## Requirements

- Node.js >= 18.0.0
- Modern browser with `Intl` support

## License

MIT
