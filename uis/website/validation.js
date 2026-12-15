// Reglas propuestas para la demo. El briefing no contiene un diccionario de campos.
function validate(field, rawValue, market) {
  const value = rawValue.trim();
  switch (field) {
    case 'nombre':
      if (!value) return 'Escribe tu nombre.';
      if (value.length > 80) return 'Escribe un nombre de hasta 80 caracteres.';
      if (!/^\p{L}[\p{L}\p{M}]*(?:[ ’'-]\p{L}[\p{L}\p{M}]*)*$/u.test(value))
        return 'Usa letras y un solo espacio, apóstrofo o guion entre las partes del nombre.';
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
      if (!['CO', 'US-FL'].includes(market)) return 'Primero elige la región de tu restaurante.';
      const prefix = market === 'CO' ? '+57' : '+1';
      if (value.startsWith('+') && !value.startsWith(prefix)) return 'El indicativo de esta región es ' + prefix + '.';
      const national = value.startsWith(prefix) ? value.slice(prefix.length).replace(/^ /, '') : value;
      // Comprobar la agrupación antes de quitar signos evita ocultar paréntesis o guiones sobrantes.
      const formats = [
        /^\d{10}$/,
        /^\d{3}([.-])\d{3}\1\d{4}$/,
        /^(?:\d{3} |\(\d{3}\) ?)\d{3}(?:[ -]\d{4}| \d{2} \d{2})$/
      ];
      if (!formats.some(format => format.test(national))) {
        const example = market === 'CO' ? '+57 300 555 0123' : '+1 (305) 555-0123';
        return 'Escribe 10 dígitos seguidos o usa un formato como ' + example + '.';
      }
      const local = national.replace(/\D/g, '');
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
