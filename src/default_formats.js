/**
 * Default format definitions using native Intl APIs
 */

const localeConfig = {
  en: {
    numberFormat: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
    dateFormat: { year: 'numeric', month: '2-digit', day: '2-digit' },
    currency: 'USD',
    currencySymbol: '$'
  },
  de: {
    numberFormat: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
    dateFormat: { year: 'numeric', month: '2-digit', day: '2-digit' },
    currency: 'EUR',
    currencySymbol: '€'
  }
};

function getLocaleCode(loc) {
  return loc === 'de' ? 'de-DE' : 'en-US';
}

function formatNumber(value, locale, options = {}) {
  const num = Number(value);
  if (isNaN(num)) return formatNumber(0, locale, options);
  return new Intl.NumberFormat(getLocaleCode(locale), options).format(num);
}

function formatTime(seconds) {
  const totalSeconds = Math.floor(Number(seconds));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hours, minutes, secs]
    .map(n => String(n).padStart(2, '0'))
    .join(':');
}

function formatDate(value, locale) {
  if (value == null) return '';

  const date = value instanceof Date ? value : new Date(value);
  if (isNaN(date.getTime())) return '';

  if (locale === 'de') {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const defaultFormats = [
  {
    key: 'float',
    processor: (v, loc) => formatNumber(v, loc, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  },

  {
    key: 'float-1',
    processor: (v, loc) => formatNumber(v, loc, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    })
  },

  {
    key: 'int',
    processor: (v, loc) => formatNumber(v, loc, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })
  },

  {
    key: 'percent',
    processor: (v, loc) => {
      const num = Number(v);
      if (isNaN(num)) return formatNumber(0, loc, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %';
      const formatted = formatNumber(num, loc, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      });
      return `${formatted} %`;
    }
  },

  {
    key: 'percent-ceil',
    processor: (v, loc) => {
      const num = Number(v);
      if (isNaN(num)) return '0 %';
      const formatted = formatNumber(Math.round(num), loc, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
      return `${formatted} %`;
    }
  },

  {
    key: 'time',
    processor: (v) => formatTime(v)
  },

  {
    key: 'date',
    processor: (v, loc) => formatDate(v, loc)
  },

  {
    key: 'currency',
    processor: (v, loc) => {
      const config = localeConfig[loc] || localeConfig.en;
      const num = Number(v);
      if (isNaN(num)) return `${config.currencySymbol} 0.00`;

      const formatted = formatNumber(num, loc, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
      return `${config.currencySymbol} ${formatted}`;
    }
  }
];

export default defaultFormats;
