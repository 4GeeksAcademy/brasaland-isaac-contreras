---
name: revisar-propuesta-reposicion
description: Revisa si una propuesta de reposición de ingredientes de Brasaland tiene evidencia suficiente para que Operaciones o Compras la evalúen.
---

# Revisar una propuesta de reposición

## Objetivo e insumos

Emite un dictamen sobre la trazabilidad de una propuesta. Recibe local, ingrediente, existencia con unidad y fecha, ventas o consumo con período y fuente, cantidad propuesta y regla de cálculo. Si se incluye costo, recibe unidad de compra, precio vigente y moneda. Si hubo conversión, recibe la tasa y su fecha y fuente.

## Procedimiento y salida

1. Consulta la [regla de abastecimiento](../../rules/datos-de-abastecimiento.md). Comprueba que las fuentes correspondan al mismo local e ingrediente y que las unidades sean comparables.
2. Reproduce la cantidad con la regla declarada. Si esta necesita recetas, plazos o pedidos en tránsito, comprueba que esos insumos estén presentes. Si la propuesta incluye costo, verifica que también pueda reproducirse.
3. Entrega un dictamen `lista para revisión` o `requiere datos`, con las fuentes, la discrepancia concreta si existe y el equipo que debe revisarla.

## Criterios de aceptación

- `lista para revisión` exige que otra persona pueda reproducir las cantidades y los costos informados a partir de las fuentes.
- `requiere datos` identifica el dato faltante o incompatible y quién puede aclararlo.
- Cada dictamen indica el responsable de revisión humana.
