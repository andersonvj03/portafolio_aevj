/** Un trozo del titular: texto normal o la frase resaltada. */
export interface HeadlineSegment {
  text: string;
  highlight: boolean;
}

/**
 * Separa un titular como «Convierto lo que *el usuario necesita* en soluciones claras.»
 * en segmentos; lo que va entre asteriscos se marca como resaltado. Así el contenido
 * no lleva HTML (el esquema comprueba que los * vayan en pareja).
 */
export function parseHeadline(headline: string): HeadlineSegment[] {
  return headline
    .split("*")
    .map((text, index) => ({ text, highlight: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}
