/** Presentation contract only; storage provider and database fields are deferred. */
export interface PortfolioImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}
