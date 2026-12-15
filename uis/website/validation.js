// Catálogo del hito. Los nombres identifican las sedes dentro de su ciudad.
const locations = {
  CO: {
    Medellín: ['El Poblado', 'Laureles', 'Envigado', 'Sabaneta'],
    Bogotá: ['Usaquén', 'Chapinero', 'Zona Rosa'],
    Cali: ['Granada', 'Ciudad Jardín', 'Unicentro']
  },
  US: {
    Miami: ['Brickell', 'Coral Gables'],
    Orlando: ['Downtown', 'International Drive']
  }
};

function cities(country) {
  return Object.hasOwn(locations, country) ? Object.keys(locations[country]) : [];
}

function restaurants(country, city) {
  if (!cities(country).includes(city)) return [];
  return locations[country][city].map(name => 'Brasaland ' + name);
}

function isAdult(value, today = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const birth = new Date(year, month - 1, day);
  if (birth.getFullYear() !== year || birth.getMonth() !== month - 1 || birth.getDate() !== day) return false;
  // Comparar fechas locales evita adelantar el cumpleaños por el huso horario.
  return new Date(year + 18, month - 1, day) <= today;
}

function validPhone(value, country) {
  const prefix = country === 'CO' ? '+57' : country === 'US' ? '+1' : null;
  if (prefix && !value.startsWith(prefix)) return false;
  if (!/^\+(57|1)/.test(value)) return false;
  const national = value.replace(/^\+(57|1) ?/, '');
  // Validar los grupos antes de retirar signos, incluidos los paréntesis.
  const formats = [
    /^\d{10}$/,
    /^\d{3}([.-])\d{3}\1\d{4}$/,
    /^(?:\d{3} |\(\d{3}\) ?)\d{3}(?:[ -]\d{4}| \d{2} \d{2})$/
  ];
  if (!formats.some(format => format.test(national))) return false;
  const digits = national.replace(/\D/g, '');
  return value.startsWith('+57') ? /^(3|60)/.test(digits) : /^[2-9]/.test(digits);
}

function validate(field, raw, country, city) {
  const value = raw.trim();
  switch (field) {
    case 'nombre':
      if (value.length > 80 || !value.includes(' ') ||
          !/^\p{L}[\p{L}\p{M}]*(?:[ ’'-]\p{L}[\p{L}\p{M}]*)*$/u.test(value))
        return 'Ingresa tu nombre completo (nombre y apellido)';
      return '';
    case 'email': {
      const [user, domain, extra] = value.split('@');
      if (extra !== undefined || !domain || value.length > 254 || user.length > 64 ||
          !/^[a-z0-9_%+'!#$&*/=?^{}|~.-]+$/i.test(user) || /^\.|\.\.|\.$/.test(user) ||
          !/^[a-z]{2,63}$/i.test(domain.split('.').at(-1)) || !domain.includes('.') ||
          !domain.split('.').every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part)))
        return 'Ingresa un email válido (ejemplo: nombre@correo.com)';
      return '';
    }
    case 'telefono':
      return validPhone(value, country) ? '' :
        'El teléfono debe incluir código de país (ejemplo: +57 300 123 4567 o +1 305 123 4567)';
    case 'pais':
      return cities(value).length ? '' : 'Selecciona tu país';
    case 'ciudad':
      return cities(country).includes(value) ? '' : 'Selecciona tu ciudad';
    case 'ubicacion':
      return !value || restaurants(country, city).includes(value) ? '' : 'Elige una ubicación de tu ciudad';
    case 'fechaNacimiento':
      return isAdult(value) ? '' : 'Debes ser mayor de 18 años para registrarte en Brasa Points';
    case 'origen':
      return ['Redes sociales', 'Recomendación', 'Pasando por el local', 'Búsqueda en internet', 'Otro'].includes(value)
        ? '' : 'Cuéntanos cómo conociste Brasaland';
    case 'terminos':
      return value === 'si' ? '' : 'Debes aceptar los términos del programa Brasa Points para continuar';
  }
}

if (typeof module !== 'undefined') module.exports = { validate, cities, restaurants, isAdult };

if (typeof document !== 'undefined') {
  const form = document.querySelector('#registro');
  const { pais, ciudad, ubicacion, telefono, preferencias } = form.elements;
  const fields = [...form.querySelectorAll('[required], #ubicacion')];
  const result = document.querySelector('#resultado');
  form.noValidate = true;

  function showError(input, message) {
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    document.getElementById(input.id + '-error').textContent = message;
  }

  function check(input) {
    const raw = input.type === 'checkbox' && !input.checked ? '' : input.value;
    const message = input.disabled ? '' : validate(input.name, raw, pais.value, ciudad.value);
    showError(input, message);
    return !message;
  }

  function options(select, items, prompt) {
    select.replaceChildren(new Option(prompt, '', true, true));
    for (const item of items) select.add(new Option(item, item));
    select.disabled = !items.length;
    showError(select, '');
  }

  function updateRestaurants() {
    options(ubicacion, restaurants(pais.value, ciudad.value), ciudad.value ? 'Sin preferencia' : 'Primero elige tu ciudad');
  }

  function updateCountry(country) {
    options(ciudad, cities(country), country ? 'Selecciona tu ciudad' : 'Primero elige tu país');
    updateRestaurants();
    telefono.placeholder = country === 'US' ? '+1 305 123 4567' : '+57 300 123 4567';
  }

  for (const input of fields) input.addEventListener('blur', () => check(input));

  form.addEventListener('input', event => {
    const input = event.target;
    result.hidden = true;
    if (input === pais) {
      updateCountry(pais.value);
      if (telefono.value) check(telefono);
    }
    if (input === ciudad) updateRestaurants();
    if (input.name === 'preferencias' && input.checked) {
      for (const box of preferencias) {
        if (input !== box && (input.id === 'sin-restricciones' || box.id === 'sin-restricciones')) box.checked = false;
      }
    }
    if (fields.includes(input) && (input.hasAttribute('aria-invalid') || input.matches('select, [type=checkbox]'))) {
      check(input);
    }
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(input => !check(input));
    result.hidden = invalid.length > 0;
    if (invalid.length) invalid[0].focus();
    else result.focus();
  });

  form.addEventListener('reset', () => {
    result.hidden = true;
    for (const input of fields) showError(input, '');
    // El evento reset ocurre antes de que el navegador borre el país.
    updateCountry('');
  });
}
