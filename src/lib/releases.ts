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
        for (const release of releases) {
            result.push({
                ...release,
                assets: release.assets.filter(
                    ({ name }) => applicationPackage.test(name) || macArchive.test(name)
                ),
            });
        }
        if (releases.length < pageSize) return result;
    }
}
export function downloads(releases: Release[]) {
    return releases.flatMap((r) => r.assets).reduce((sum, a) => sum + a.download_count, 0);
}
