---
type: dcat:Dataset
nature: tabular
access_layer: L0
title: Portal Nacional de Datos Abiertos de Bolivia (datos.gob.bo)
description: Inventario y conector CKAN oficial hacia los 43 conjuntos de datos abiertos del Estado Plurinacional de Bolivia publicados en datos.gob.bo (AGETIC).
dimensions:
  - organization
  - license_id
  - formats
tags:
  - datos-abiertos
  - ckan
  - bolivia
  - agetic
  - catalogo
skos:
  - https://www.wikidata.org/wiki/Q1172284
contracts:
  - type: datapackage
    path: ./datapackage.yaml
  - type: openapi
    path: ./openapi.yaml
sources:
  - name: Portal Nacional de Datos Abiertos de Bolivia (CKAN)
    url: https://datos.gob.bo
_extras:
  ckan:
    site_url: https://datos.gob.bo
    ckan_version: "2.6.0"
    api_endpoint: https://datos.gob.bo/api/3/action
    client: ckanapi
---

# Portal Nacional de Datos Abiertos de Bolivia (`datos.gob.bo`)

Nodo federado del **Portal Nacional de Datos Abiertos de Bolivia** (`https://datos.gob.bo`), operado institucionalmente bajo arquitectura CKAN v2.6.0 (AGETIC). Indexa el inventario vivo de conjuntos de datos públicos y expone su contrato OpenAPI 3.1 y DataPackage en OKF.

## Uso mediante Conector OKF / `ckanapi`

Puedes cosechar cualquier conjunto de datos directamente hacia un bundle OKF validado usando el conector oficial con `ckanapi`:

```bash
python3 connectors/ckan/read_ckan.py --url https://datos.gob.bo --package-id ciudadania-digital --out ./bundles/
okf validate ./bundles/ciudadania_digital
```

O consultar el inventario completo del nodo vía SQL federado en DuckDB (`datos-gob-bo:catalogo_datos_gob_bo`):

```ojs
const res = await datamesh.query({
  resource_uri: dataset?.resources?.[0]?.path || "datos-gob-bo:catalogo_datos_gob_bo",
  limit: 100
});

const orgIdx = res.columns.indexOf("organization");
const counts = {};
for (const row of res.rows) {
  const org = row[orgIdx] || "Sin organización";
  counts[org] = (counts[org] || 0) + 1;
}
const summary = Object.entries(counts).map(([organizacion, datasets]) => ({ organizacion, datasets }));

return Plot.plot({
  title: "Datasets publicados en datos.gob.bo por institución",
  marginLeft: 220,
  marginRight: 30,
  marks: [
    Plot.barX(summary, { x: "datasets", y: "organizacion", sort: { y: "-x" }, fill: "var(--color-primary, #0284c7)" }),
    Plot.ruleX([0])
  ]
});
```

## Gobernanza y Trazabilidad

- **Capa de Acceso (`RFC-0002`):** `L0` (catálogo público abierto; recursos individuales conservan su política declarada en origen).
- **Integración API:** Action API v3 disponible en `https://datos.gob.bo/api/3/action` (`package_search`, `package_show`).
