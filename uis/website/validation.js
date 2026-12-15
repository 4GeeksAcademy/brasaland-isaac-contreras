// Reglas propuestas para la demo. El briefing no contiene un diccionario de campos.
function validate(field, rawValue, market) {
  const value = rawValue.trim();
  switch (field) {
    case 'nombre':
      if (!value) return 'Escribe tu nombre.';
      if (value.length > 80 || !/^\p{L}[\p{L}\p{M}]*(?:[ ’'\-]+[\p{L}\p{M}]+)*$/u.test(value))
        return 'Usa letras, espacios, apóstrofos o guiones, hasta 80 caracteres.';
      return (value.match(/\p{L}/gu) || []).length >= 2 ? '' : 'Escribe al menos dos letras.';
    case 'email': {
      if (!value) return 'Escribe tu correo electrónico.';
      const [user, domain, extra] = value.split('@');
      if (extra !== undefined || !domain || value.length > 254 || user.length > 64 ||
          !/^[a-z0-9_%+'!#$&*/=?^{}|~.-]+$/i.test(user) || /^\.|\.\.|\.$/.test(user) ||
          !/^[a-z]{2,63}$/i.test(domain.split('.').at(-1)) || !domain.includes('.') ||
          !domain.split('.').every(part => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part)))
        return 'Revisa el correo. Ejemplo: ana@example.com.';
      return '';
    }
    case 'mercado':
      return ['CO', 'US-FL'].includes(value) ? '' : 'Elige Colombia o Florida.';
    case 'telefono': {
      if (!value) return 'Escribe tu teléfono.';
      const prefix = market === 'CO' ? '+57' : '+1';
      const number = value.replace(/[\s().-]/g, '');
      if (!/^\+?\d+$/.test(number)) return 'Usa números y, si quieres, el indicativo internacional.';
      if (!market) return 'Primero elige la región de tu restaurante.';
      if (number.startsWith('+') && !number.startsWith(prefix)) return 'El indicativo de esta región es ' + prefix + '.';
      const local = number.startsWith(prefix) ? number.slice(prefix.length) : number;
      if (!/^\d{10}$/.test(local)) return 'Escribe 10 dígitos, con o sin ' + prefix + '.';
      if (market === 'CO' && !/^(3|60)/.test(local)) return 'El número colombiano debe empezar por 3 o 60.';
      if (market === 'US-FL' && !/^[2-9]\d{2}[2-9]/.test(local)) return 'Revisa el código de área y el prefijo de EE. UU.';
      return '';
    }
    case 'preferencia':
      return ['clasica', 'corte', 'pollo', 'costillas'].includes(value) ? '' : 'Elige un plato de la lista.';
  }
}

if (typeof module !== 'undefined') module.exports = validate;

if (typeof document !== 'undefined') {
  const form = document.querySelector('#registro');
  const fields = [...form.querySelectorAll('input, select')];
  const { mercado, telefono } = form.elements;
  const result = document.querySelector('#resultado');
  form.noValidate = true;

  function check(input) {
    const message = validate(input.name, input.value, mercado.value);
    input.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(input.id + '-error').textContent = message;
    return !message;
  }

  for (const input of fields) {
    input.addEventListener('blur', () => check(input));
    input.addEventListener('input', () => {
      result.textContent = '';
      if (input.hasAttribute('aria-invalid') || input.tagName === 'SELECT') check(input);
      if (input === mercado && (telefono.value || telefono.hasAttribute('aria-invalid'))) check(telefono);
    });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const invalid = fields.filter(input => !check(input));
    if (invalid.length) {
      result.textContent = '';
      invalid[0].focus();
      return;
    }
    result.textContent = '¡Registro validado! La simulación de Brasa Points terminó correctamente. No se creó una cuenta.';
    result.scrollIntoView({ block: 'nearest' });
  });

  form.addEventListener('reset', () => {
    result.textContent = '';
    for (const input of fields) {
      input.removeAttribute('aria-invalid');
      document.getElementById(input.id + '-error').textContent = '';
    }
  });
}
