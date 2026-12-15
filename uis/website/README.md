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

El diseño usa utilidades de Tailwind CSS 4. En [input.css](input.css) se declaran las fuentes y los colores de marca. Actualiza [styles.css](styles.css) con el comando de compilación después de cambiar clases. Las fuentes Anton, Lilita One y DM Sans se distribuyen con sus licencias en [assets](assets/). Las imágenes de comida se generaron para este prototipo con Imagegen.

## Alcance y decisiones

El [briefing](../../BRIEFING.md) especifica Brasa Points, Colombia y Florida. No define un formulario, identificadores de sucursales, un catálogo de platos ni datos de contacto públicos. La propuesta para este hito usa cinco campos obligatorios.

| Campo | Regla propuesta |
| --- | --- |
| `nombre` | Entre 2 y 80 caracteres, con al menos dos letras. Admite tildes y un espacio, guion o apóstrofo entre partes del nombre. |
| `email` | Dirección con usuario y dominio con extensión. |
| `mercado` | Colombia (`CO`) o Florida (`US-FL`). |
| `telefono` | Diez dígitos nacionales. Admite el indicativo +57 o +1 de la región seleccionada. Se verifica la agrupación antes de quitar separadores. Se admiten, por ejemplo, 300 555 01 23 y (305) 555-0123. |
| `preferencia` | Uno de los platos de ejemplo, identificado por `clasica`, `corte`, `pollo` o `costillas`. |

El pie de página ofrece atención en restaurante. Se mencionan el centro de Medellín y Miami, las dos ubicaciones que cita el briefing. Faltan las direcciones exactas y los canales digitales oficiales. Antes del lanzamiento comercial, confirmar esos datos, los campos, el menú y las recompensas con Marketing.

## Prueba manual

1. Usa Tab para recorrer la navegación y abre el detalle de un plato con Enter. Cierra el diálogo con Escape.
2. En Brasa Points pulsa el botón de registro con los campos vacíos. El primer campo recibe el foco y cada error se explica junto al control.
3. Prueba con Ana Pérez, ana@example.com, Colombia, +57 300 555 0123 y La Clásica. Comprueba el mensaje de simulación.
4. Cambia a Florida. Corrige el indicativo y el número con +1 305 555 0123. Repite el registro y pulsa Limpiar.
5. Completa los cinco campos y pulsa Brasa Points y Contacto en la cabecera del registro. Ambos enlaces deben conservar los datos en la misma página.
6. Prueba con `A----B` y `(30))5-(5550.123` en Florida. Deben aparecer dos errores y bloquearse el registro hasta corregirlos.
