// -----------------------------------------------------------------------------
// Certificates & education.
//
// PLACEHOLDER — SKILL.md was not found in the repository, so no certificate or
// education entries are asserted. The section renders an honest empty state
// pointing to the CV. Populate the arrays below with real entries.
// -----------------------------------------------------------------------------

export interface Certificate {
  title: string;
  issuer: string;
  year?: string;
  url?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period?: string;
  note?: string;
}

export const certificates: Certificate[] = [];

export const education: Education[] = [];
