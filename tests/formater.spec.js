import { describe, it, expect, beforeEach } from 'vitest';
import Formater from '../src/formater.js';

describe('Formater', () => {
  beforeEach(() => {
    Formater.setLocale('en');
  });

  describe('locale', () => {
    it('should be possible to set the locale', () => {
      Formater.setLocale('de');
      expect(Formater.getLocale()).toBe('de');
    });
  });

  describe('float formatting', () => {
    it('should format values to float', () => {
      const f = Formater.formatValueToType(1000, 'float');
      expect(f).toBe('1,000.00');
    });

    it('should format non numeric values to float as 0.00', () => {
      const f = Formater.formatValueToType('abc', 'float');
      expect(f).toBe('0.00');
    });

    it('should format values to float with a locale set', () => {
      Formater.setLocale('de');
      const f = Formater.formatValueToType(1000, 'float');
      expect(f).toBe('1.000,00');
    });

    it('should format values to float with precision 1', () => {
      const f = Formater.formatValueToType(1000, 'float-1');
      expect(f).toBe('1,000.0');
    });
  });

  describe('int formatting', () => {
    it('should format to int', () => {
      const f = Formater.formatValueToType(123.456, 'int');
      expect(f).toBe('123');
    });
  });

  describe('percent formatting', () => {
    it('should format percent', () => {
      const f = Formater.formatValueToType(12, 'percent');
      expect(f).toBe('12.0 %');
    });

    it('should format percent-ceil', () => {
      const f = Formater.formatValueToType(34, 'percent-ceil');
      expect(f).toBe('34 %');
    });
  });

  describe('time formatting', () => {
    it('should format time', () => {
      const f = Formater.formatValueToType('63846', 'time');
      expect(f).toBe('17:44:06');
    });
  });

  describe('date formatting', () => {
    it('should format date in en locale', () => {
      const f = Formater.formatValueToType('2015-01-01', 'date');
      expect(f).toBe('2015-01-01');
    });

    it('should format date in de locale', () => {
      Formater.setLocale('de');
      const f = Formater.formatValueToType('2015-10-05 12:00:00', 'date');
      expect(f).toBe('05.10.2015');
    });

    it('should format Date object', () => {
      Formater.setLocale('de');
      const f = Formater.formatValueToType(new Date('2015-09-14'), 'date');
      expect(f).toBe('14.09.2015');
    });

    it('should return empty string for null/undefined', () => {
      expect(Formater.formatValueToType(null, 'date')).toBe('');
      expect(Formater.formatValueToType(undefined, 'date')).toBe('');
    });

    it('should return empty string for invalid date', () => {
      expect(Formater.formatValueToType('invalid', 'date')).toBe('');
    });
  });

  describe('currency formatting', () => {
    it('should format currency in en locale', () => {
      const f = Formater.formatValueToType(1000, 'currency');
      expect(f).toBe('$ 1,000.00');
    });

    it('should format currency in de locale', () => {
      Formater.setLocale('de');
      const f = Formater.formatValueToType(1000, 'currency');
      expect(f).toBe('€ 1.000,00');
    });
  });

  describe('custom formats', () => {
    it('should be able to add custom format definitions', () => {
      Formater.addCustomFormat('xyz', (value) => 'xyz' + value);
      const f = Formater._getFormat('xyz');
      expect(f.key).toBe('xyz');
      Formater.removeCustomFormat('xyz');
    });

    it('should be able to remove custom format definitions', () => {
      Formater.addCustomFormat('xyz', (value) => 'xyz' + value);
      expect(Formater._getFormat('xyz').key).toBe('xyz');

      Formater.removeCustomFormat('xyz');
      expect(Formater._getFormat('xyz').key).toBe('null');
    });

    it('should apply custom format definitions', () => {
      Formater.addCustomFormat('xyz', (value) => 'xyz' + value);
      const f = Formater.formatValueToType(1000, 'xyz');
      expect(f).toBe('xyz1000');
      Formater.removeCustomFormat('xyz');
    });
  });

  describe('hasFormat', () => {
    it('should return true for existing formats', () => {
      expect(Formater.hasFormat('float')).toBe(true);
      expect(Formater.hasFormat('date')).toBe(true);
    });

    it('should return false for non-existing formats', () => {
      expect(Formater.hasFormat('nonexistent')).toBe(false);
    });
  });
});
