import { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import { fetchReleases, summarize, downloads, type Release } from '../lib/releases';
import styles from './download-analytics.module.css';

function Breakdown({ releases }: { releases: Release[] }) {
    const total = summarize(releases);
    const rows = releases.map((r) => ({ tag: r.tag_name, ...summarize([r]) }));
    const peak = Math.max(1, ...rows.map((row) => row.packages));
    const columns = [
        'Windows',
        'macOS',
        'Linux',
        'installers',
        'updates',
        'manifests',
        'other',
    ] as const;
    const visible = columns.filter((key) => key !== 'other' || total.other > 0);
    return (
        <>
            <section className={styles.stats}>
                <div>
                    App downloads<strong>{total.installers.toLocaleString()}</strong>Installers &
                    archives
                </div>
                <div>
                    Windows updates<strong>{total.updates.toLocaleString()}</strong>.nupkg packages
                </div>
                <div>
                    Release files<strong>{total.manifests.toLocaleString()}</strong>RELEASES
                    manifests
                </div>
            </section>
            <h2>Downloads by version and OS</h2>
            <p>
                Windows counts setup executables, macOS counts ZIP and DMG files, and Linux counts
                DEB, RPM and AppImage files. Their sum appears under App total.
            </p>
            <table className={styles.matrix}>
                <thead>
                    <tr>
                        <th>Version</th>
                        <th>Windows</th>
                        <th>macOS</th>
                        <th>Linux</th>
                        <th>App total</th>
                        <th>Updates</th>
                        <th>RELEASES</th>
                        {total.other > 0 && <th>Other</th>}
                    </tr>
                </thead>
                <tbody>
                    {[...rows, { tag: 'Total', ...total }].map((row) => (
                        <tr key={row.tag}>
                            <th scope="row">{row.tag}</th>
                            {visible.map((key) => (
                                <td key={key}>{row[key].toLocaleString()}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <h2>Package downloads by release</h2>
            <p>
                The public counter includes app downloads and update packages (
                {total.packages.toLocaleString()} before rounding). Expand a release to see all
                files, including manifests.
            </p>
            {releases.map((r) => {
                const count = downloads([r]);
                return (
                    <details key={r.tag_name}>
                        <summary>
                            <b>{r.tag_name}</b>
                            <time>{r.published_at.slice(0, 10)}</time>
                            <span>
                                <i style={{ width: (100 * count) / peak + '%' }} />
                            </span>
                            <b>{count.toLocaleString()}</b>
                        </summary>
                        {r.assets.map((a) => (
                            <div className={styles.file} key={a.name}>
                                {a.name}
                                <b>{a.download_count.toLocaleString()}</b>
                            </div>
                        ))}
                        <a href={r.html_url}>View release on GitHub ↗</a>
                    </details>
                );
            })}
        </>
    );
}

export default function Analytics() {
    const [data, setData] = useState<{ releases: Release[]; time: string }>();
    const [loading, setLoading] = useState(true);
    const [attempt, setAttempt] = useState(0);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        let active = true;
        fetchReleases()
            .then(
                (releases) => {
                    if (active) setData({ releases, time: new Date().toLocaleString() });
                },
                () => {
                    if (active) setFailed(true);
                }
            )
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [attempt]);
    return (
        <Layout title="Download analytics">
            <Head>
                <meta name="robots" content="noindex,nofollow" />
            </Head>
            <main className={styles.page}>
                <a href="https://github.com/cosmo-cp/cosmo-studio/releases">
                    cosmo-cp / cosmo-studio ↗
                </a>
                <h1>Download analytics</h1>
                <p>
                    GitHub counts each file download, including repeats and automated requests.
                    These numbers cannot identify unique users or completed installations.
                </p>
                <button
                    className="button button--primary"
                    disabled={loading}
                    onClick={() => {
                        setFailed(false);
                        setLoading(true);
                        setAttempt((n) => n + 1);
                    }}
                >
                    {loading ? 'Loading…' : 'Refresh'}
                </button>{' '}
                {data && <small>Last updated {data.time}</small>}
                {failed && (
                    <p role="alert">
                        Couldn’t load GitHub releases. Check your connection or try again later if
                        GitHub is limiting requests.
                    </p>
                )}
                {data && <Breakdown releases={data.releases} />}
            </main>
        </Layout>
    );
}
