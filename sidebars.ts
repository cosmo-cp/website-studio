import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
    tutorialSidebar: [
        'home',
        'getting-started',
        'installation',
        {
            type: 'category',
            label: 'Features',
            link: { type: 'doc', id: 'features' },
            items: [
                'model-providers',
                'chat',
                'chat-history',
                'personas',
                'commands',
                {
                    type: 'category',
                    label: 'MCP servers',
                    link: { type: 'doc', id: 'mcp-servers' },
                    items: ['mcp-oauth'],
                },
                'acp-agents',
                { type: 'doc', id: 'workspaces', label: 'Local workspaces' },
                'file-previews',
                { type: 'doc', id: 'tasks', label: 'Background tasks' },
                'skills',
                'guardrails',
            ],
        },
        'troubleshooting',
        'faq',
        'privacy-and-data',
        'release-notes',
    ],
};

export default sidebars;
