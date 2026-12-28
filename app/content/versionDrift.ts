// Numbers from experiments/results/version_drift_630_783.json in Rafi-SBM/flywire-agent v0.2.0.
// Change them there first, then copy them here.
export const REPO_URL = 'https://github.com/Rafi-SBM/flywire-agent';
export const RELEASE_URL = `${REPO_URL}/releases/tag/v0.2.0`;
export const DRIFT_DOC_URL = `${REPO_URL}/blob/v0.2.0/docs/VERSION_DRIFT.md`;
// The draft keeps changing, so this one follows main instead of the release tag.
export const PAPER_URL = `${REPO_URL}/blob/main/docs/manuscript/paper.md`;
export const RESULTS_URL = `${REPO_URL}/releases/download/v0.2.0/version_drift_630_783.json`;
export const SAMPLE_RUN_URL = `${REPO_URL}/releases/download/v0.2.0/flywire-run-LC4-v783.zip`;

export const driftHistogram = {
  connections: 28354,
  // Synapses counted on v783 as a share of the v630 count, in 10-point bins.
  bins: ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%', '110%+'],
  oldIds: [4197, 359, 754, 1159, 2253, 3852, 2136, 1776, 2108, 1662, 8098, 0],
  mappedIds: [0, 0, 0, 0, 0, 1, 0, 2, 7, 51, 27783, 510]
};

export const driftTable = {
  caption: 'Change since v630 that a re-run on v783 reports, for 28,354 connections between cell types',
  head: ['Compared with v630', 'Old IDs', 'Mapped IDs'],
  rows: [
    ['Synapse count changed by more than 10%', '68.8%', '0.6%'],
    ['Changed by more than 50%', '37.3%', '0.02%'],
    ['Connection gone', '14.5%', '0%'],
    ['Strongest partner is a different type', '30.2%', '0.7%']
  ]
};

export const BIBTEX = `@software{rafi2026flywireagent,
  author  = {{Rafi.S.B.M}},
  title   = {flywire-agent: version-aware circuit queries on the FlyWire connectome},
  version = {0.2.0},
  year    = {2026},
  url     = {https://github.com/Rafi-SBM/flywire-agent}
}`;
