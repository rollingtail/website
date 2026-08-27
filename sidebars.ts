import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  sidebar: [
    'index',
    {
      type: 'category',
      label: 'Platforms',
      items: [
        {
          type: 'category',
          label: 'Home Assistant',
          link: {
            type: 'doc',
            id: 'platforms/home-assistant/home-assistant',
          },
          items: ['platforms/home-assistant/home-assistant-installation', 'platforms/home-assistant/home-assistant-configuration'],
        },
      ],
    },
  ],
};

export default sidebars;
