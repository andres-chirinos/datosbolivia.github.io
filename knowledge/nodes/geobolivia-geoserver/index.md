---
type: dcat:Dataset
nature: geospatial
access_layer: L0
title: Infraestructura de Datos Espaciales de Bolivia - GeoBolivia (GeoServer)
description: Inventario y conector OGC GeoServer oficial hacia las 2,014 capas geoespaciales (WFS/WMS) publicadas en GeoBolivia (https://geobolivia.presidencia.gob.bo/geoserver).
dimensions:
  - workspace
  - protocols
  - crs
  - formats
tags:
  - geobolivia
  - geoserver
  - wfs
  - wms
  - geoespacial
  - bolivia
skos:
  - https://www.wikidata.org/wiki/Q1172284
  - https://www.wikidata.org/wiki/Q1503516
  - https://www.wikidata.org/wiki/Q483130
spatial:
  bbox:
    - -70.785118
    - -23.0
    - -53.935782
    - -7.999584
  crs: EPSG:4326
contracts:
  - type: datapackage
    path: ./datapackage.yaml
  - type: openapi
    path: ./openapi.yaml
sources:
  - name: Infraestructura de Datos Espaciales de Bolivia - GeoBolivia (GeoServer)
    url: https://geobolivia.presidencia.gob.bo/geoserver
_extras:
  geoserver:
    site_url: https://geobolivia.presidencia.gob.bo/geoserver
    wfs_url: https://geobolivia.presidencia.gob.bo/geoserver/wfs
    wms_url: https://geobolivia.presidencia.gob.bo/geoserver/wms
    total_layers: 2014
    protocols:
      - wfs
      - wms
    supported_formats:
      - geojson
      - csv
      - shp
      - kml
      - gml
      - png
    client: stdlib-xml
---

# Infraestructura de Datos Espaciales de Bolivia — GeoBolivia (`GeoServer`)

Nodo federado de la **Infraestructura de Datos Espaciales de Bolivia (GeoBolivia)** (`https://geobolivia.presidencia.gob.bo/geoserver`). Indexa el inventario vivo de **2,014 capas geoespaciales** expuestas vía estándares OGC **WFS 1.1.0 / 2.0.0** y **WMS 1.1.1 / 1.3.0** con descarga multi-formato (`GeoJSON`, `CSV`, `Shapefile ZIP`, `KML`, `GML 3.2`, vista previa `PNG` y leyendas SLD).

## Uso mediante Conector OKF GeoServer

Puedes cosechar cualquier capa individual (con su esquema `DescribeFeatureType`, caja envolvente WGS84 y todos sus formatos de descarga) hacia un bundle OKF validado:

```bash
python3 connectors/geoserver/read_geoserver.py \
  --url https://geobolivia.presidencia.gob.bo/geoserver \
  --layer "geonode:aerodromos" \
  --out ./bundles/
okf validate ./bundles/geonode_aerodromos
```

O consultar el inventario completo de 2,014 capas vía SQL federado en DuckDB (`geobolivia-geoserver:catalogo_geobolivia`):

```ojs
const res = await datamesh.query({
  resource_uri: dataset?.resources?.[0]?.path || "geobolivia-geoserver:catalogo_geobolivia",
  limit: 2500
});

const protoIdx = res.columns.indexOf("protocols");
const counts = {};
for (const row of res.rows) {
  const proto = row[protoIdx] || "wms";
  counts[proto] = (counts[proto] || 0) + 1;
}
const summary = Object.entries(counts).map(([protocolos, capas]) => ({ protocolos, capas }));

return Plot.plot({
  title: "Capas publicadas en GeoBolivia por protocolos OGC activos",
  marginLeft: 140,
  marginRight: 30,
  marks: [
    Plot.barX(summary, { x: "capas", y: "protocolos", sort: { y: "-x" }, fill: "var(--color-primary, #0284c7)" }),
    Plot.ruleX([0])
  ]
});
```

## Gobernanza y Trazabilidad

- **Capa de Acceso (`RFC-0002`):** `L0` (servicios OGC públicos de GeoBolivia; capas individuales exportadas preservan sus URLs de metadatos CSW ISO 19115).
- **Endpoints OGC:** WFS (`.../geoserver/wfs`) y WMS (`.../geoserver/wms`) documentados en `./openapi.yaml`.
