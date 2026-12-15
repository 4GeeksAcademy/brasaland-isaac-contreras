const test = require('node:test');
const assert = require('node:assert/strict');
const validate = require('../validation.js');

const cases = [
  ['nombre', '', ['Ana', 'José María', "O’Neill", 'María-José'], [' ', '1', 'J', 'Juan2', 'a'.repeat(81)]],
  ['email', '', ['ana@example.com', 'ana+p@ejemplo.com.co'], ['', 'a@b', 'a..b@c.co', '@abc.com', 'abc@a..co', 'a@-abc.com', 'a b@abc.com']],
  ['mercado', '', ['CO', 'US-FL'], ['', 'US', 'MX']],
  ['preferencia', '', ['pollo', 'clasica', 'corte', 'costillas'], ['', 'otra']],
  ['telefono', 'CO', ['+57 300 555 0123', '6045550123'], ['', '300', '30055501234', '305abc0123', '+1 3055550123', '0000000000']],
  ['telefono', 'US-FL', ['+1 (305) 555-0123', '7865550123'], ['1234567890', '3050550123', '+57 3005550123', '305-55']],
  ['telefono', '', [], ['3005550123']]
];

for (const [field, market, valid, invalid] of cases) {
  test(field + ' ' + market, () => {
    for (const value of valid) assert.equal(validate(field, value, market), '', value);
    for (const value of invalid) assert.ok(validate(field, value, market), value);
  });
}
