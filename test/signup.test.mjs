import assert from 'node:assert/strict';
import { validateEmail } from '../src/signup/validateEmail.mjs';

assert.equal(validateEmail('person@example.com'), true);
assert.equal(validateEmail(' person@example.com '), true);
assert.equal(validateEmail('not-an-email'), false);
assert.equal(validateEmail('missing-domain@'), false);
assert.equal(validateEmail(`${'a'.repeat(245)}@example.com`), false);
assert.equal(validateEmail(null), false);
console.log('signup tests passed');
