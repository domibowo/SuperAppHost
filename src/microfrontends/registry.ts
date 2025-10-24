export interface MicrofrontendModule {
  id: string;
  name: string;
  version: string;
  url: string; // lokasi file bundle
}

export const moduleRegistry: Record<string, MicrofrontendModule> = {
  SuperAppOne: {
    id: 'SuperAppOne',
    name: 'SuperAppOne',
    version: '1.0.0',
    url: 'https://example.com/superapp/superappone.bundle',
  },
};
