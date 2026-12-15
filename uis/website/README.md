# Sitio público de Brasaland

[Inicio](index.html) presenta la cocina de Brasaland, cuatro platos ilustrativos, la historia del negocio y sus mercados. El [registro en Brasa Points](application.html) es una simulación local. No genera cuentas, guarda datos ni hace peticiones con los datos del formulario.

## Ejecutar desde la raíz del monorepo

Con Node.js 22 y npm disponibles, ejecuta este comando.

```sh
npx --yes http-server@14.1.1 uis/website -p 3000 -a 0.0.0.0 -c-1 -d false
```

Abre <http://localhost:3000/>. En Codespaces, busca el puerto 3000 en la pestaña Puertos y cambia su visibilidad a pública para auditarlo. Publica únicamente esta carpeta. La URL deja de responder al detener el entorno. Para uso exclusivamente local sustituye `0.0.0.0` por `127.0.0.1`.

El sitio incluye el CSS compilado, las imágenes WebP y las fuentes locales. Para modificar el diseño o ejecutar las pruebas desde la raíz usa estos comandos.

```sh
cd uis/website
npm ci
npm run build
npm test
```

El diseño usa utilidades de Tailwind CSS 4. En [input.css](input.css) se declaran las fuentes y los colores de marca. Actualiza [styles.css](styles.css) con el comando de compilación después de cambiar clases. Las fuentes Anton, Lilita One y DM Sans se distribuyen con sus licencias en [assets](assets/). Las imágenes de cocina y comida se generaron para este prototipo con Imagegen.

## Alcance del Hito 1

El [briefing general](../../BRIEFING.md) aporta la historia de la empresa. El [briefing de Brasaland para el Hito 1](https://github.com/4GeeksAcademy/ai-engineering-syllabus/blob/main/content/contexts/01-web-fundamentals/brasaland-BRIEFING.es.md) define la portada, los contactos del caso académico, los beneficios, los 14 restaurantes y los once campos. Los platos y fotos son ilustrativos. El idioma base es el español.

| Campo | Comportamiento |
| --- | --- |
| Nombre completo | Nombre y apellido. Permite tildes, apóstrofos y guiones. |
| Email | Dirección válida con usuario y dominio. |
| Teléfono | Indicativo obligatorio +57 o +1, según el país, y diez dígitos nacionales. |
| Fecha de nacimiento | Fecha válida. Se admiten 18 años cumplidos según la [versión inglesa](https://github.com/4GeeksAcademy/ai-engineering-syllabus/blob/main/content/contexts/01-web-fundamentals/brasaland-BRIEFING.en.md) del hito. |
| País | Colombia o Estados Unidos. |
| Ciudad | Medellín, Bogotá y Cali en Colombia. Miami y Orlando en Estados Unidos. |
| Ubicación favorita | Opcional. Sedes filtradas según la ciudad y el país. |
| Preferencias alimentarias | Opcionales. Sin restricciones excluye las demás opciones. |
| ¿Cómo nos conociste? | Uno de los cinco canales del briefing. |
| Términos del programa | Aceptación obligatoria para simular el registro. |
| Ofertas por email | Opcional y sin marcar por defecto. |

## Prueba manual

1. Entra por la portada. Prueba los enlaces, el carrusel y los detalles de un plato con Enter y Escape. Abre el registro.
2. Intenta enviar el formulario vacío. Deben mostrarse los errores y enfocarse el primer campo incorrecto.
3. Usa Ana Pérez, ana@example.com, +57 300 123 4567, 20 de febrero de 1990, Colombia, Medellín, Brasaland Laureles y Recomendación. Comprueba que los términos son obligatorios y las ofertas están desmarcadas.
4. Con los términos marcados, intenta registrar una fecha de nacimiento de hace diez años. Corrige la fecha y comprueba el mensaje de éxito simulado.
5. Cambia a Estados Unidos. La ciudad y la sede anteriores se borran. Prueba Orlando, +1 305 123 4567 y deja la sede vacía. Comprueba que el registro también funciona.
6. Marca Vegetariano y Sin gluten. Elige Sin restricciones y comprueba que se desmarcan las anteriores.
7. Pulsa Brasa Points y Contacto en la cabecera del registro y comprueba que se conservan los datos. Pulsa Limpiar y verifica que ciudad y sede vuelven a estar desactivadas.
