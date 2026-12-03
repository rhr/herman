import { useEffect } from 'react';
import { Specimen } from '../types';

export const APP_TITLE = 'Herbarium Pro';

/** Short label for a specimen, e.g. "Quercus alba (Smith 1234)". */
export function specimenTitle(specimen: Specimen): string {
  const name = specimen.scientificName || specimen.code || `Specimen ${specimen.id}`;
  const collection = [specimen.collector, specimen.collectorNumber].filter(Boolean).join(' ');
  return specimen.collectorNumber && collection ? `${name} (${collection})` : name;
}

/**
 * Set the browser tab title to "<title> · Herbarium Pro" (or just the app
 * name when title is empty) for as long as the calling component is mounted.
 */
export function useDocumentTitle(title?: string | null) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_TITLE}` : APP_TITLE;
  }, [title]);

  useEffect(() => () => { document.title = APP_TITLE; }, []);
}
