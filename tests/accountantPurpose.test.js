import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeAccountantPurpose } from '../src/utils/accountantPurpose.js';

test('classifies accountant customer aliases, including branch prefixes', () => {
  for (const [customer, expected] of [
    ['UST - PROCESS PRODUCT', 'process products'],
    ['UST - BEVERAGE', 'beverages'],
    ['UST - PROCESS PRODUCTS', 'process products'],
    ['UST - BEVERAGES', 'beverages'],
    ['UST - BARISTA EQUIPMENT / UTENSILS', 'beverages'],
    ['AYALA - barista equipment/utensils - purchase', 'beverages'],
    ['UST - BARISTA   EQUIPMENT / UTENSILS', 'beverages'],
    ['UST - GROCERIES', 'ust - groceries'],
    ['UST - CLEANING MATERIALS', 'ust - cleaning materials'],
    [undefined, ''],
  ]) assert.equal(normalizeAccountantPurpose(customer), expected, customer);
});
