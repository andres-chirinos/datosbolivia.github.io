import type { APIRoute } from 'astro';
import { getAllDatasets, toDcatJsonLd } from '../lib/catalog';
import { config } from '../../portal.config';

export const GET: APIRoute = async () => {
  const datasets = getAllDatasets();
  const siteUrl = config.site.url.replace(/\/+$/, '');
  const dcatDatasets = datasets.map((d) => {
    const doc = toDcatJsonLd(d, siteUrl);
    const copy = { ...doc };
    delete copy['@context'];
    return copy;
  });

  const catalogDoc = {
    '@context': {
      '@version': 1.1,
      '@vocab': 'urn:okf:ns:v0.4#',
      okf: 'urn:okf:ns:v0.4#',
      dcat: 'http://www.w3.org/ns/dcat#',
      dcterms: 'http://purl.org/dc/terms/',
      dct: 'http://purl.org/dc/terms/',
      prov: 'http://www.w3.org/ns/prov#',
      skos: 'http://www.w3.org/2004/02/skos/core#',
      odrl: 'http://www.w3.org/ns/odrl/2/',
      dpv: 'https://w3id.org/dpv#',
      dqv: 'http://www.w3.org/ns/dqv#',
      qudt: 'http://qudt.org/schema/qudt/',
      owl: 'http://www.w3.org/2002/07/owl#',
      schema: 'https://schema.org/',
      spdx: 'http://spdx.org/rdf/terms#',
      _extras: { '@id': 'okf:extras', '@type': '@json' },
    },
    '@type': 'dcat:Catalog',
    '@id': `${siteUrl}/catalog.jsonld`,
    'dct:title': config.site.title,
    'dct:description': config.site.description,
    'dcat:dataset': dcatDatasets,
  };

  return new Response(JSON.stringify(catalogDoc, null, 2), {
    headers: {
      'Content-Type': 'application/ld+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
