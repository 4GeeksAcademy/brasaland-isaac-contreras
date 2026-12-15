# Contexto técnico

El monorepo conserva la estructura de la plantilla. Las instrucciones de los agentes de código se guardan en `AGENTS.md` y `.agents/`. Los agentes y capacidades de producto se desarrollarán en `agents/` y `skills/`.

| Ruta | Uso previsto |
| --- | --- |
| `uis/website/` | Web pública de Brasaland |
| `uis/backoffice/` | Interfaz interna para Operaciones y Compras |
| `services/` | API central y servicios de backend. La plantilla propone FastAPI con routers por dominio |
| `data/` | Datos de prueba, transformaciones y conjuntos de evaluación |

Antes de agregar código, consulta el README del directorio correspondiente. El stack de las interfaces, la persistencia y los contratos de datos se resolverán al implementar las entregas correspondientes. La plantilla actual aporta estructura y documentación. Este hito incorpora contexto y reglas para los agentes de código.

La iteración inicial separará el cálculo de cantidades y costos de la explicación que genere el agente. Los formatos de los puntos de venta de ambos países, las unidades de compra, la vigencia del stock y la disponibilidad de recetas siguen pendientes de validación.

[Guía de la plantilla](../README.es.md) · [Interfaces](../uis/README.md) · [Servicios](../services/README.md)

## Web pública

[El sitio de Brasaland](../uis/website/README.md) usa HTML semántico, Tailwind CSS 4 compilado y JavaScript sin frameworks. Se sirve desde `uis/website/` en el puerto 3000. El formulario valida en el navegador y simula el alta en Brasa Points. No hay persistencia ni conexión con el CRM.

El idioma base es español. El catálogo de `validation.js` filtra ciudades por país y sedes por ciudad. El país también determina el indicativo del teléfono. La edad se calcula con la fecha local y se aceptan 18 años cumplidos según la [versión inglesa del hito](https://github.com/4GeeksAcademy/ai-engineering-syllabus/blob/main/content/contexts/01-web-fundamentals/brasaland-BRIEFING.en.md). La ubicación favorita, las preferencias alimentarias y el consentimiento para ofertas son opcionales.
