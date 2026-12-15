# Progreso

## Hito de ingeniería impulsada por IA

- `BRIEFING.md` y `company-choice.md` establecen el contexto de Brasaland y el alcance inicial de Operaciones y Compras.
- El banco de memoria describe el negocio y el uso previsto de los directorios del monorepo.
- `AGENTS.md` documenta las lecturas iniciales, el flujo anterior al commit y los cambios que requieren confirmación.
- La regla de abastecimiento y la skill de revisión documentan cómo comprobar la trazabilidad de las propuestas de reposición.

## Revisión de la skill con datos ficticios

- La propuesta informa 6 kg de existencia y una meta de 14 kg para el mismo local e ingrediente. Incluye fuente, fecha, período de ventas y una regla que calcula la diferencia. El cálculo da 8 kg y el dictamen es `lista para revisión` por Operaciones.
- La segunda propuesta combina 6 kg de existencia con una meta informada en cajas, sin factor de conversión. El dictamen es `requiere datos`. Operaciones debe aclarar la equivalencia antes de revisar cantidades.

## Próximos pasos

1. Definir datos de prueba de ventas e inventario por local e ingrediente.
2. Acordar las unidades, la vigencia de las existencias y los criterios de reposición con Operaciones y Compras.
3. Diseñar el primer flujo entre la API y el backoffice en la entrega correspondiente.

[Flujo de trabajo](../AGENTS.md) · [Skill de revisión](../.agents/skills/revisar-propuesta-reposicion/SKILL.md)

## Hito de fundamentos web

- Se implementaron la [portada](../uis/website/index.html) y el [registro de Brasa Points](../uis/website/application.html) en la web pública.
- El briefing no enumera campos ni IDs de local. La [guía del sitio](../uis/website/README.md) documenta los cinco campos propuestos y los contenidos de ejemplo pendientes de confirmación.
- Se verificaron las reglas con Node, la navegación móvil, el carrusel y su diálogo, las dos regiones, el cambio de indicativo, los errores, el envío simulado y la limpieza en Chrome.
- Lighthouse local en modo móvil registró 92 en rendimiento para la portada y 98 para el formulario. Ambas páginas obtuvieron 100 en accesibilidad, buenas prácticas y SEO.

### Correcciones tras revisar el registro

- Brasa Points y Contacto usan anclas dentro del registro. Al pulsarlos se conservan los cinco campos sin almacenar información en el navegador.
- Se validan los separadores del nombre y la agrupación del teléfono antes de eliminar los signos. Se añadieron tres pruebas de regresión.
- La web indica atención en restaurante y menciona el centro de Medellín y Miami. Quedan pendientes de confirmación las direcciones y los canales digitales oficiales.
- Pasaron las 10 pruebas de Node y la compilación de Tailwind. En el navegador se verificaron la conservación de los datos, los errores, el cambio de región, el éxito y la limpieza. La nueva auditoría local de Lighthouse mantuvo las puntuaciones anteriores.
