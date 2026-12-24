import { describe, expect, it } from 'vitest';
import { DISTRICTS_BY_CITY, LOCALITIES_BY_CITY, PROPERTIES } from './properties';
import { cityOf } from '../lib/mortgageDash';

describe('Ahmedabad–Gandhinagar regional coverage', () => {
  it('exposes Gandhinagar as a district in the Ahmedabad regional search', () => {
    expect(DISTRICTS_BY_CITY.Ahmedabad).toContain('Gandhinagar');
    expect(PROPERTIES.filter(p => p.district === 'Gandhinagar').length).toBeGreaterThan(0);
  });
  it.each(["Chandkheda", "Motera", "Sabarmati", "Tragad", "Zundal", "Adalaj", "Koba", "Kudasan", "Sargasan", "Raysan", "Randesan", "PDPU Road", "GIFT City", "Gandhinagar Sectors"])('provides searchable sample listings for %s', locality => {
    expect(LOCALITIES_BY_CITY.Ahmedabad).toContain(locality);
    expect(PROPERTIES.some(p => p.city === 'Ahmedabad' && p.locality === locality)).toBe(true);
    expect(cityOf(locality)).toBe('Ahmedabad');
  });
  it('recognizes the requested Chandkeda spelling in imported profiles', () => {
    expect(cityOf('Chandkeda')).toBe('Ahmedabad');
  });
});
