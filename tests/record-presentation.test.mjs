import assert from 'node:assert/strict';
import test from 'node:test';
import { formatCsvCell, getRecordFieldTitle } from '../lib/record-presentation.ts';

test('scenario and submission keys use readable report titles', () => {
  assert.equal(getRecordFieldTitle('s3_3_1'), '3.1 Was artemether-lumefantrine (Coartem) in stock?');
  assert.match(getRecordFieldTitle('s1_1_13_yes_specify'), /Antimalarial medicine specified/);
  assert.match(getRecordFieldTitle('s2_outcome_b'), /Primary outcome B/);
  assert.equal(getRecordFieldTitle('enteredByUserId'), 'Collector Clerk user ID');
  assert.equal(getRecordFieldTitle('facilityNameVisible'), 'Facility name visible');
  assert.equal(getRecordFieldTitle('s3_3_99'), 'Scenario 3 question 99');
});

test('CSV cells preserve readable titles and escape quoted or formula-like content', () => {
  assert.equal(formatCsvCell(getRecordFieldTitle('s3_3_7')), '"3.7 What action did the provider take if the requested quantity was not dispensed?"');
  assert.equal(formatCsvCell('Asked "client" to return'), '"Asked ""client"" to return"');
  assert.equal(formatCsvCell('=1+1'), '"\'=1+1"');
  assert.equal(formatCsvCell(null), '""');
});
