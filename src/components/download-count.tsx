import { useEffect, useState } from 'react';

type Release = {
    assets: { name: string; download_count: number }[];
};

const applicationPackage =
    /^cosmo[._-]?(?:studio|desktop)[-_].*(?:\.setup\.exe|\.dmg|\.deb|\.rpm|\.appimage|\.nupkg)$/i;
const macArchive = /^cosmo[._-]?studio-darwin-[\w.-]+\.zip$/i;
let downloadTotal: Promise<number> | undefined;

async function fetchDownloadTotal() {
    const pageSize = 100;
    let total = 0;

    for (let page = 1; ; page += 1) {
        const response = await fetch(
            `https://api.github.com/repos/cosmo-cp/cosmo-studio/releases?per_page=${pageSize}&page=${page}`,
            { signal: AbortSignal.timeout(8000) }
        );
        if (!response.ok) throw new Error(`GitHub releases request failed: ${response.status}`);

        const releases: Release[] = await response.json();
        for (const release of releases) {
            for (const asset of release.assets) {
                if (applicationPackage.test(asset.name) || macArchive.test(asset.name)) {
                    total += asset.download_count;
                }
            }
        }
        if (releases.length < pageSize) return total;
    }
}

export function DownloadCount() {
    const [total, setTotal] = useState<number>();

    useEffect(() => {
        let active = true;
        downloadTotal ??= fetchDownloadTotal().catch((error: unknown) => {
            downloadTotal = undefined;
            throw error;
        });
        void downloadTotal.then(
            (count) => {
                if (active) setTotal(count);
            },
            () => {}
        );
        return () => {
            active = false;
        };
    }, []);

    if (!total) return null;

    const milestone = Math.floor(total / 100) * 100;
    return (
        <p className="download-note">
            <strong className="download-count">
                {milestone > 0 ? `${milestone}+` : total} downloads
            </strong>
        </p>
    );
}
