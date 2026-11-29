import test from 'node:test';
import assert from 'node:assert/strict';

import { createPitNavigation } from '../../js/modal/navigation.js';

const pits = [
  { id: 'R1-1' },
  { id: 'R1-2' },
  { id: 'R1-3' }
];

test('starts without a selected pit', () => {
  const navigation = createPitNavigation({ pits, onChange() {} });

  assert.equal(navigation.getIndex(), -1);
  assert.equal(navigation.getCurrentPit(), null);
});

test('selects a pit and notifies onChange with the pit and index', () => {
  const changes = [];
  const navigation = createPitNavigation({
    pits,
    onChange: (pit, index) => changes.push({ pit, index })
  });

  assert.equal(navigation.setIndex(1), true);
  assert.equal(navigation.getIndex(), 1);
  assert.equal(navigation.getCurrentPit(), pits[1]);
  assert.deepEqual(changes, [{ pit: pits[1], index: 1 }]);
});

test('moves to the previous and next pit', () => {
  const changes = [];
  const navigation = createPitNavigation({
    pits,
    onChange: (pit, index) => changes.push(index)
  });

  assert.equal(navigation.setIndex(1), true);
  assert.equal(navigation.previous(), true);
  assert.equal(navigation.getIndex(), 0);
  assert.equal(navigation.next(), true);
  assert.equal(navigation.getIndex(), 1);
  assert.deepEqual(changes, [1, 0, 1]);
});

test('does not move beyond either end of the pit list', () => {
  const navigation = createPitNavigation({ pits, onChange() {} });

  assert.equal(navigation.setIndex(0), true);
  assert.equal(navigation.previous(), false);
  assert.equal(navigation.getIndex(), 0);

  assert.equal(navigation.setIndex(pits.length - 1), true);
  assert.equal(navigation.next(), false);
  assert.equal(navigation.getIndex(), pits.length - 1);
});

test('rejects invalid indexes without changing the current selection', () => {
  const navigation = createPitNavigation({ pits, onChange() {} });

  assert.equal(navigation.setIndex(1), true);

  for (const invalidIndex of [-1, pits.length, 1.5, NaN, '1', null]) {
    assert.equal(navigation.setIndex(invalidIndex), false);
    assert.equal(navigation.getIndex(), 1);
    assert.equal(navigation.getCurrentPit(), pits[1]);
  }
});

test('handles an empty pit list', () => {
  const navigation = createPitNavigation({ pits: [], onChange() {} });

  assert.equal(navigation.setIndex(0), false);
  assert.equal(navigation.next(), false);
  assert.equal(navigation.previous(), false);
  assert.equal(navigation.getIndex(), -1);
  assert.equal(navigation.getCurrentPit(), null);
});
