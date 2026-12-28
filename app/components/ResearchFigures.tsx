'use client';

import { useState } from 'react';
import { driftHistogram } from '../content/versionDrift';

const PANELS = [
  { key: 'oldIds', title: 'Old v630 IDs used on v783', className: 'drift-bar-old' },
  { key: 'mappedIds', title: 'IDs mapped to v783 first', className: 'drift-bar-mapped' }
] as const;

const DEFAULT_READOUT = 'Hover or tap a bar for the exact count.';
const share = (n: number) => (100 * n) / driftHistogram.connections;
const percent = (n: number) => `${share(n) > 0 && share(n) < 0.1 ? '<0.1' : share(n).toFixed(1)}%`;

export function VersionDriftChart() {
  const [readout, setReadout] = useState(DEFAULT_READOUT);

  return (
    <figure className="drift-figure">
      <div className="drift-panels">
        {PANELS.map((panel) => {
          const values = driftHistogram[panel.key];
          return (
            <div key={panel.key} className="drift-panel">
              <p className="drift-panel-title">{panel.title}</p>
              <div
                className="drift-plot"
                role="img"
                aria-label={`${panel.title}: ${percent(values[10])} of connections keep their v630 synapse count and ${percent(values[0])} disappear.`}
                onPointerLeave={() => setReadout(DEFAULT_READOUT)}
              >
                {values.map((n, i) => (
                  <div
                    key={driftHistogram.bins[i]}
                    className="drift-column"
                    onPointerEnter={() =>
                      setReadout(
                        `${panel.title}: ${n.toLocaleString('en-US')} connections (${percent(n)}) at ${driftHistogram.bins[i]} of the v630 count.`
                      )
                    }
                  >
                    {(i === 0 || i === 10) && share(n) >= 1 && (
                      <span className="drift-value">{Math.round(share(n))}%</span>
                    )}
                    <span className={panel.className} style={{ height: `${share(n) * 0.86}%` }} />
                  </div>
                ))}
              </div>
              <div className="drift-axis" aria-hidden="true">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          );
        })}
      </div>
      <p className="drift-axis-title">Synapses counted on v783, as a share of the v630 count</p>
      <p className="drift-readout">{readout}</p>
      <details className="drift-details">
        <summary>Show the numbers</summary>
        <DataTable
          caption="Number of connections in each bin"
          head={['Share of v630', 'Old IDs', 'Mapped IDs']}
          rows={driftHistogram.bins.map((bin, i) => [
            bin,
            driftHistogram.oldIds[i].toLocaleString('en-US'),
            driftHistogram.mappedIds[i].toLocaleString('en-US')
          ])}
        />
      </details>
    </figure>
  );
}

export function DataTable({
  caption,
  head,
  rows
}: {
  caption: string;
  head: string[];
  rows: string[][];
}) {
  return (
    <div className="data-table-scroll" role="region" aria-label={caption} tabIndex={0}>
      <table className="data-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <th scope="row">{row[0]}</th>
              {row.slice(1).map((cell, i) => (
                <td key={head[i + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const PIPELINE = [
  { title: 'Check the IDs', detail: 'Match every ID to the release being queried.', built: true },
  { title: 'Map old IDs', detail: 'Link releases through the supervoxel under each neuron.', built: true },
  { title: 'Rerun only what changed', detail: 'Skip results that no edit touched.', built: false },
  { title: 'Run the query', detail: 'Same input, same output, with limits reported.', built: true },
  { title: 'Repair broken steps', detail: 'Propose a fix, test it in isolation, or stop.', built: false },
  { title: 'Save the run', detail: 'Result, plan and dataset hashes in one folder.', built: true }
];

export function PipelineFigure() {
  return (
    <figure className="pipeline-figure">
      <ol className="pipeline-steps">
        {PIPELINE.map((step) => (
          <li key={step.title} className={step.built ? 'pipeline-built' : 'pipeline-planned'}>
            <span className="pipeline-state">{step.built ? 'WORKS TODAY' : 'NOT BUILT'}</span>
            <strong>{step.title}</strong>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption>Solid boxes are in flywire-agent 0.2.0. Dashed boxes are still ideas.</figcaption>
    </figure>
  );
}

export function CopyBlock({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState('Copy');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Select and copy');
    }
    window.setTimeout(() => setStatus('Copy'), 2000);
  };

  return (
    <div className="copy-block">
      <button type="button" className="category-chip-btn" onClick={copy} aria-label={`Copy ${label}`}>
        <span aria-live="polite">{status}</span>
      </button>
      <pre tabIndex={0} aria-label={label}>
        {text}
      </pre>
    </div>
  );
}
