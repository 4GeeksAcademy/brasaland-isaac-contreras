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

- La [portada](../uis/website/index.html) y el [registro de Brasa Points](../uis/website/application.html) siguen el [briefing del Hito 1](https://github.com/4GeeksAcademy/ai-engineering-syllabus/blob/main/content/contexts/01-web-fundamentals/brasaland-BRIEFING.es.md). Este documento especifica los contactos del caso académico, los beneficios y los once campos que faltaban en el briefing general.
- Se compiló Tailwind y pasaron 14 pruebas de Node. La [guía del sitio](../uis/website/README.md) incluye el procedimiento de prueba manual.
- En Chrome se comprobaron cinco anchos de 320 a 1440 px, la navegación por teclado, el carrusel, las cinco ciudades y las catorce sedes. Se probaron errores, términos, preferencias opcionales y el envío simulado para ambos países.
- Se corrigió el restablecimiento del formulario. Limpiar vuelve a desactivar ciudad y sede. Las anclas de Brasa Points y Contacto conservan los datos antes de limpiar.
- Lighthouse móvil local registró 92 en rendimiento para la portada y 97 para el formulario. Ambas páginas obtuvieron 100 en accesibilidad, buenas prácticas y SEO. PageSpeed encontró la pantalla de aviso de Codespaces.
