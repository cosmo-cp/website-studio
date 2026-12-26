export type Release = {
    tag_name: string;
    published_at: string;
    html_url: string;
    assets: { name: string; download_count: number }[];
};

const applicationPackage =
    /^cosmo[._-]?(?:studio|desktop)[-_].*(?:\.setup\.exe|\.dmg|\.deb|\.rpm|\.appimage|\.nupkg)$/i;
const macArchive = /^cosmo[._-]?studio-darwin-[\w.-]+\.zip$/i;
export async function fetchReleases() {
    const pageSize = 100;
    const result: Release[] = [];

    for (let page = 1; ; page += 1) {
        const response = await fetch(
            `https://api.github.com/repos/cosmo-cp/cosmo-studio/releases?per_page=${pageSize}&page=${page}`,
            { signal: AbortSignal.timeout(8000) }
        );
        if (!response.ok) throw new Error(`GitHub releases request failed: ${response.status}`);

        const releases: Release[] = await response.json();
        result.push(...releases);
        if (releases.length < pageSize) return result;
    }
}

export function summarize(releases: Release[]) {
    const counts = { Windows: 0, macOS: 0, Linux: 0, updates: 0, manifests: 0, other: 0 };
    for (const { name, download_count } of releases.flatMap((r) => r.assets)) {
        if (/^RELEASES$/i.test(name)) counts.manifests += download_count;
        else if (macArchive.test(name)) counts.macOS += download_count;
        else if (!applicationPackage.test(name)) counts.other += download_count;
        else if (/\.nupkg$/i.test(name)) counts.updates += download_count;
        else if (/\.exe$/i.test(name)) counts.Windows += download_count;
        else if (/\.dmg$/i.test(name)) counts.macOS += download_count;
        else counts.Linux += download_count;
    }
    const installers = counts.Windows + counts.macOS + counts.Linux;
    return { ...counts, installers, packages: installers + counts.updates };
}

export function downloads(releases: Release[]) {
    return summarize(releases).packages;
}
