export type Publication = {
  title: string;
  journal: string;
  year: string;
  summary: string;
  /**
   * Optional fields intentionally left undefined until confirmed against the
   * publisher record. Do not fabricate values here — leave undefined and the
   * UI will simply omit that line rather than guessing.
   */
  doi?: string;
  volume?: string;
  issue?: string;
  externalUrl?: string;
};

export const publication: Publication = {
  title: "Automated Blood Cancer Detection Models Based on EfficientNet-B3 Architecture and Transfer Learning",
  journal: "Indonesian Journal of Electrical Engineering and Computer Science",
  year: "2024",
  summary:
    "Proposed a transfer-learning approach to blood cancer detection using pre-trained convolutional neural network models.",
  // DOI, volume, issue, and link confirmed from the DOI link in the owner's
  // Technical and Teaching CVs (Dec 2026).
  doi: "10.11591/ijeecs.v36.i3.pp1731-1738",
  volume: "36",
  issue: "3",
  externalUrl: "https://doi.org/10.11591/ijeecs.v36.i3.pp1731-1738",
};
