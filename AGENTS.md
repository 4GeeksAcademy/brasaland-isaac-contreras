# Agentes de código en Brasaland

Al inicio de cada sesión, lee [BRIEFING.md](BRIEFING.md), [company-choice.md](company-choice.md), [projectbrief.md](memory-bank/projectbrief.md), [techContext.md](memory-bank/techContext.md) y [progress.md](memory-bank/progress.md). Lee el README del directorio que vayas a cambiar y aplica las reglas de `.agents/rules/` cuyo alcance corresponda.

## Flujo antes de cada commit

1. Comprueba la rama y los cambios existentes con `git status --short --branch`. Identifica el objetivo y los archivos afectados.
2. Realiza el cambio en la ruta prevista por la plantilla. Contrasta las decisiones de negocio con el briefing y registra las dudas abiertas.
3. Ejecuta las verificaciones documentadas del área. Para documentación, comprueba los enlaces locales y el uso de las instrucciones en un caso concreto.
4. Actualiza el banco de memoria cuando cambien el estado, las decisiones o el flujo del proyecto. Registra las comprobaciones que realizaste.
5. Prepara solo los archivos del cambio y revisa `git diff --cached --check` y `git diff --cached --stat` antes del commit.

## Alcance de los cambios

Requiere confirmación explícita del desarrollador para editar `BRIEFING.md` o `company-choice.md`, sustituir datos fuente en `data/raw/` o cambiar la configuración de despliegue en `infra/`. Ubica el código de producto en `uis/website/`, `uis/backoffice/` o `services/` según el mapa técnico.

Aplica [la regla de abastecimiento](.agents/rules/datos-de-abastecimiento.md) al cambiar datos o cálculos de reposición. Usa [la skill de revisión](.agents/skills/revisar-propuesta-reposicion/SKILL.md) para evaluar una propuesta antes de presentarla a Operaciones o Compras.
