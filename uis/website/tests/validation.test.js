const test = require('node:test');
const assert = require('node:assert/strict');
const { validate, cities, restaurants, isAdult } = require('../validation.js');

const cases = [
  ['nombre', '', ['Ana Pérez', 'José María Díaz', "Pat O’Neill", 'María-José Luz'],
    ['', 'Ana', 'Ana-María', 'A----B Pérez', 'Ana  Paz', 'Ana - Paz', 'Juan2 José', 'a'.repeat(81) + ' Luz']],
  ['email', '', ['ana@example.com', 'ana+p@ejemplo.com.co'],
    ['', 'a@b', 'a..b@c.co', '@abc.com', 'abc@a..co', 'a@-abc.com', 'a b@abc.com']],
  ['pais', '', ['CO', 'US'], ['', 'MX', 'US-FL']],
  ['ciudad', 'CO', ['Medellín', 'Bogotá', 'Cali'], ['', 'Miami', 'Orlando']],
  ['ciudad', 'US', ['Miami', 'Orlando'], ['', 'Cali', 'Bogotá']],
  ['telefono', 'CO', ['+57 300 123 4567', '+576045550123', '+57 300 555 01 23'],
    ['', '3005550123', '+57 300', '+57 30055501234', '+57 305abc0123', '+1 3055550123', '+57 0000000000']],
  ['telefono', 'US', ['+1 (305) 555-0123', '+17865550123', '+1 305 123 4567', '+1 305.555.0123'],
    ['3055550123', '+57 3005550123', '+1 (30))5-(5550.123', '+1 305--555-0123', '+1 305.555-0123']],
  ['origen', '', ['Redes sociales', 'Recomendación', 'Pasando por el local', 'Búsqueda en internet', 'Otro'], ['', 'x']],
  ['fechaNacimiento', '', ['1990-05-10'], ['', '2099-01-01', '1990-02-29', '2020-12-01']],
  ['terminos', '', ['si'], ['', 'no']]
];

for (const [field, country, valid, invalid] of cases) {
  test(field + ' ' + country, () => {
    for (const value of valid) assert.equal(validate(field, value, country), '', value);
    for (const value of invalid) assert.ok(validate(field, value, country), value);
  });
}

test('edad en la víspera, el día y el día posterior al cumpleaños 18', () => {
  assert.equal(isAdult('2008-12-14', new Date(2026, 11, 13, 23, 59)), false);
  assert.equal(isAdult('2008-12-14', new Date(2026, 11, 14)), true);
  assert.equal(isAdult('2008-12-14', new Date(2026, 11, 15)), true);
});

test('el 29 de febrero exige una fecha real', () => {
  assert.equal(isAdult('2008-02-29', new Date(2026, 1, 28)), false);
  assert.equal(isAdult('2008-02-29', new Date(2026, 2, 1)), true);
  assert.equal(isAdult('2007-02-29', new Date(2026, 2, 1)), false);
});

test('cinco ciudades y catorce restaurantes sin duplicados', () => {
  assert.deepEqual(cities('CO'), ['Medellín', 'Bogotá', 'Cali']);
  assert.deepEqual(cities('US'), ['Miami', 'Orlando']);
  const all = new Set();
  for (const [country, counts] of [['CO', [4, 3, 3]], ['US', [2, 2]]]) {
    cities(country).forEach((city, i) => {
      const names = restaurants(country, city);
      assert.equal(names.length, counts[i]);
      for (const name of names) {
        assert.equal(validate('ubicacion', name, country, city), '');
        all.add(name);
      }
    });
  }
  assert.equal(all.size, 14);
});

test('sede opcional y filtrada por país y ciudad', () => {
  assert.equal(validate('ubicacion', '', 'US', 'Miami'), '');
  assert.ok(validate('ubicacion', 'Brasaland Downtown', 'US', 'Miami'));
  assert.ok(validate('ubicacion', 'Brasaland Brickell', 'CO', 'Miami'));
  assert.deepEqual(restaurants('US', 'Cali'), []);
  assert.deepEqual(cities(''), []);
});
