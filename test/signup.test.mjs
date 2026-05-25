import assert from 'node:assert/strict';
import { validateEmail } from '../src/signup/validateEmail.mjs';

assert.equal(validateEmail('person@example.com'), true);
assert.equal(validateEmail('not-an-email'), false);
assert.equal(validateEmail('person@example'), false);
assert.equal(validateEmail('person @example.com'), false);
console.log('signup tests passed');
