# Changelog — Catálogo Federado DataMesh Bolivia (`catalogo-datamesh`)

Todos los cambios notables en la rama `feat/rfc0002-layered-protocol-v0.4` están documentados aquí.

## [v0.4.1] — 2026-11-23

Conformidad W3C DCAT JSON-LD `v0.4`, protección de proxy en capas L1–L3, corrección de runtime Electron y limpieza del cargador de catálogos.

### Cambios principales
- **Endpoint `/catalog.jsonld` y Contexto W3C `v0.4` (`RES-P0-09`):** Añade `src/pages/catalog.jsonld.ts` exponiendo catálogo `dcat:Catalog` W3C JSON-LD 1.1; actualiza `public/.well-known/okf-context.jsonld`, `public/.well-known/okf.json` y `public/.well-known/datamesh.json` hacia `schema_version: "0.4.1"` / `urn:okf:ns:v0.4#`.
- **Higiene de `src/lib/catalog.ts` (`RES-P0-09`):** Sustituye `execSync('curl ...')` por `execFileSync` con validación de esquema URL, elimina particiones CSV hardcodeadas y normaliza salida `toDcatJsonLd()` (`dct:conformsTo`, `prov:wasGeneratedBy`).
- **Guarda de Proxy CORS (`RES-P2-03`):** En `src/lib/proxy.ts`, fija `DEFAULT_PROXY_CONFIG.providers = ['local']`, remueve fallback silencioso hacia `allorigins` y bloquea solicitudes hacia proxies públicos cuando existan capas L1–L3 o headers sensibles (`Authorization`, `DPoP`, `Signature`, `Signature-Input`, `X-OKF-Grant-ID`).
- **Corrección Electron (`RES-P0-11`, `RES-P2-03`):** En `electron/engine.cjs`, corrige `errors.append` -> `errors.push` y asegura respuesta explícita de error (`status: 'error', success: false`) en stub SQL no habilitado.
- **Auditoría del Portal (`scripts/audit-portal.mjs`):** Valida presencia de `src/pages/catalog.jsonld.ts` y soporte `schema_version: "0.4.1"` en manifiestos `.well-known`.

## [v0.4.0] — 2026-11-21

- Añade descubrimiento RFC-0002 `v0.4`, contexto local `/.well-known/okf-context.jsonld` y metadatos visuales `L0`–`L3`.
