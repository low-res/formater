import defaultFormats from './default_formats.js';

/**
 * Formats numbers, dates and other objects to nicely formatted strings
 */
class Formater {
  static #instance = null;

  constructor() {
    this.locale = 'en';
    this.defaultFormats = defaultFormats;
    this.customFormats = [];
    this.nullProcessor = (value) => value;
  }

  /**
   * Get the singleton instance
   * @returns {Formater}
   */
  static getInstance() {
    if (!Formater.#instance) {
      Formater.#instance = new Formater();
    }
    return Formater.#instance;
  }

  /**
   * Format a value using the specified format
   * @param {*} value - The value to format
   * @param {string} formatId - The format identifier
   * @param {*} [context] - Additional context passed to the processor
   * @returns {string} The formatted value
   */
  formatValueToType(value, formatId, context) {
    const format = this.#getFormat(formatId);
    return format.processor.call(this, value, this.locale, context);
  }

  /**
   * Add a custom format definition
   * @param {string} formatId - The format identifier
   * @param {Function} processorFunction - The formatting function
   */
  addCustomFormat(formatId, processorFunction) {
    this.customFormats.push({
      key: formatId,
      processor: processorFunction
    });
  }

  /**
   * Remove a custom format definition
   * @param {string} formatId - The format identifier to remove
   */
  removeCustomFormat(formatId) {
    this.customFormats = this.customFormats.filter(f => f.key !== formatId);
  }

  /**
   * Check if a format exists
   * @param {string} formatId - The format identifier
   * @returns {boolean}
   */
  hasFormat(formatId) {
    return !!this.#findFormat(formatId);
  }

  /**
   * Set the locale for formatting
   * @param {string} locale - The locale code (e.g., 'en', 'de')
   */
  setLocale(locale) {
    this.locale = locale;
  }

  /**
   * Get the current locale
   * @returns {string}
   */
  getLocale() {
    return this.locale;
  }

  /**
   * Get a format by ID (for internal/testing use)
   * @param {string} formatId
   * @returns {Object}
   * @private
   */
  _getFormat(formatId) {
    return this.#getFormat(formatId);
  }

  #getFormat(formatId) {
    let format = this.#findFormat(formatId);

    if (!format) {
      console.log(`No format definition found for: ${formatId}`);
      format = { key: 'null', processor: this.nullProcessor };
    }

    if (typeof format.processor !== 'function') {
      throw new Error('Format definition MUST have property "processor" of type function!');
    }

    return format;
  }

  #findFormat(formatId) {
    return (
      this.customFormats.find(f => f.key === formatId) ||
      this.defaultFormats.find(f => f.key === formatId) ||
      null
    );
  }
}

export default Formater.getInstance();
export { Formater };
