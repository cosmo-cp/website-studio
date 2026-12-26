import { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import { fetchReleases, downloads, type Release } from '../lib/releases';
import styles from './download-analytics.module.css';

function platform(name: string) {
    if (/\.(exe|nupkg)$/i.test(name)) return 'Windows';
    if (/\.(zip|dmg)$/i.test(name)) return 'macOS';
    return 'Linux';
}

function Breakdown({ releases }: { releases: Release[] }) {
    const total = downloads(releases);
    const peak = Math.max(1, ...releases.map((r) => downloads([r])));
    return (
        <>
            <section className={styles.stats}>
                <div>
                    All packages<strong>{total.toLocaleString()}</strong>
                    {releases.length} releases
                </div>
                {['Windows', 'macOS', 'Linux'].map((os) => {
                    const count = releases
                        .flatMap((r) => r.assets)
                        .filter((a) => platform(a.name) === os)
                        .reduce((sum, a) => sum + a.download_count, 0);
                    return (
                        <div key={os}>
                            {os}
                            <strong>{count.toLocaleString()}</strong>
                            {((100 * count) / (total || 1)).toFixed(1)}% of downloads
                        </div>
                    );
                })}
            </section>
            <h2>Downloads by release</h2>
            <p>Expand a release to see individual files.</p>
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
                    Lifetime GitHub package downloads, including Windows updates. Repeat downloads
                    count separately. Update manifests are excluded.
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
