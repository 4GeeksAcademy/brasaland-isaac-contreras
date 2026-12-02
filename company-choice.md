# Elección de empresa: Brasaland
Estudiante: Jorge Isaac Contreras Velásquez
Programa: AI Engineering — 4Geeks Academy

## Empresa elegida y justificación

Elijo Brasaland, la cadena de restaurantes de cocina a la brasa fundada en Medellín que opera 14 locales entre Colombia y Florida, con una oficina comercial y de operaciones en Miami. Me interesa porque combina un negocio fácil de comprender con retos de coordinación entre locales, países y monedas que requieren soluciones de ingeniería concretas. El briefing describe pedidos de ingredientes realizados por WhatsApp o teléfono sin información de inventario suficiente, sistemas de punto de venta distintos por país sin integración y decisiones ejecutivas apoyadas en informes semanales en PDF. Estos problemas conectan con mi experiencia en gestión de proyectos, mejora de procesos e integración de información para apoyar decisiones. También me permite explorar un sector cercano a mi experiencia con Fría Mía, manteniendo a Brasaland como la empresa de este proyecto académico. Quiero desarrollar soluciones que ayuden a detectar problemas operativos y preparar decisiones de abastecimiento con datos verificables, y evaluar su utilidad mediante resultados medibles.

## Departamentos que me resultan más interesantes

### 1. Operaciones de restaurante
Responsable en el caso: Felipe Guerrero.

Los 14 locales trabajan en gran medida de forma aislada. El briefing indica falta de visibilidad centralizada sobre ventas y pedidos de ingredientes realizados por WhatsApp o teléfono, con excesos de stock en algunos locales y faltantes en otros.

Me interesa esta área porque permite conectar ventas, existencias y alertas para apoyar decisiones cotidianas. Un dashboard por local y un sistema de recomendaciones de reposición permitirían evaluar tanto la calidad de los datos como la utilidad de la automatización. La gestión de COP y USD añade un reto concreto: comparar resultados exige indicar moneda y, cuando corresponda, la tasa de conversión utilizada.

### 2. Compras y proveedores
Responsable en el caso: Lucía Fernández.

Brasaland trabaja con aproximadamente 20 proveedores en los dos mercados. Los precios se negocian mediante email y Excel, los cambios se detectan al recibir facturas y no existe una visión consolidada de compras de toda la cadena.

Me interesa esta área porque un historial de precios y alertas de cambios puede facilitar la revisión de costos y las negociaciones. Las comparaciones deben considerar producto, unidad de compra, moneda y condiciones comerciales; un precio nominal menor no demuestra por sí solo una mejor oferta. Además, esta información complementa las necesidades de reposición identificadas por Operaciones.

## Reto de automatización o IA que quiero construir
Reto elegido: sistema inteligente de propuestas de reposición de ingredientes basado en ventas históricas y stock actual, descrito entre las necesidades de Operaciones en el briefing.

Quiero construir un flujo que consolide la información por local, identifique posibles faltantes y genere propuestas de compra justificadas. El sistema aplicará reglas de cálculo y validación para cantidades y costos; la IA ayudará a interpretar consultas, explicar las propuestas y señalar excepciones.

El desarrollo empezará con datos de prueba y reglas sencillas de reposición. El uso de recetas para convertir ventas en consumo de ingredientes, tiempos de entrega y pedidos en tránsito será parte de la información que habrá que definir y validar. No asumiré que esos datos ya están disponibles ni que un modelo predictivo es necesario desde la primera versión.

## My AI Agent Idea
Mi idea de Agente de IA: Copiloto de operaciones y abastecimiento

### Qué haría el agente

Ayudaría a los responsables de Operaciones y Compras a consultar información por local, detectar necesidades de reposición y preparar propuestas de compra para revisión humana. Podría atender consultas como: «¿Qué ingredientes necesitan revisión de abastecimiento en los locales de Miami?» o «¿Qué proveedores aumentaron sus precios frente al registro anterior?».

### Qué información necesita
- Catálogo de locales, ingredientes y proveedores.
- Ventas históricas y existencias por local, con fecha de actualización.
- Recetas o reglas validadas para relacionar ventas con consumo de ingredientes.
- Unidades de medida, umbrales de reposición y reglas de stock de seguridad.
- Precios por proveedor, moneda y vigencia.
- Plazos de entrega y pedidos pendientes, cuando estos datos estén disponibles.
- Permisos del usuario y reglas para escalar excepciones.

### Qué produciría o activaría
- Respuestas sustentadas en consultas a los datos disponibles, indicando local, período y moneda.
- Alertas de posible faltante o cambio de precio, según umbrales definidos.
- Borradores de propuestas de reposición con cantidades, costos calculados y explicación de los criterios utilizados.
- Una tarea de revisión para el responsable cuando falten datos, existan discrepancias o se requiera aprobar una compra.
El agente no enviaría órdenes de compra ni comprometería gasto automáticamente. Si el inventario no está actualizado, lo señalaría y solicitaría validación antes de recomendar cantidades.

### Ejemplo de funcionamiento

Ante una consulta sobre abastecimiento en Miami, el agente comprobaría los locales incluidos, la vigencia de las existencias y las reglas de consumo. Si hay datos suficientes, prepararía una propuesta con la cantidad sugerida por ingrediente y el costo calculado. Si faltan registros o existe un cambio de precio relevante, dejaría la propuesta pendiente y explicaría qué debe revisar el responsable. Este ejemplo describe el comportamiento esperado y no resultados ya obtenidos.

### Cómo evaluaré la propuesta
Compararé los resultados con casos revisados manualmente: exactitud de los cálculos, consistencia de unidades y monedas, detección de datos faltantes, tiempo de preparación de propuestas y correcciones humanas necesarias. Las metas se definirán después de disponer de una línea base y datos de evaluación.
