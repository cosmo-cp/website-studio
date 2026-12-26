import { useEffect, useState } from 'react';

import { fetchReleases, downloads } from '../lib/releases';
let downloadTotal: Promise<number> | undefined;
export function DownloadCount() {
    const [total, setTotal] = useState<number>();

    useEffect(() => {
        let active = true;
        downloadTotal ??= fetchReleases()
            .then(downloads)
            .catch((error: unknown) => {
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
