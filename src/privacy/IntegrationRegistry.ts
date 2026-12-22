import type { IntegrationDefinition } from "./types";

const REGISTERED_INTEGRATIONS: readonly IntegrationDefinition[] = [
  {
    id: "analytics-provider",
    name: "Website Analytics",
    category: "analytics",
    enabled: false,
    description:
      "Reserved placeholder for future privacy-friendly analytics. Inactive in this release.",
    load: () => {
      // Intentionally inactive: no analytics provider is configured in this release.
    },
    cleanup: () => {
      // Nothing to unload while inactive.
    },
  },
  {
    id: "linkedin-embeds",
    name: "LinkedIn Embedded Content",
    category: "externalContent",
    enabled: false,
    description:
      "Reserved placeholder for future LinkedIn embedded widgets. Direct outbound links do not require this integration.",
    load: () => {
      // Intentionally inactive: no LinkedIn embeds are active in this release.
    },
    cleanup: () => {
      // Nothing to unload while inactive.
    },
  },
  {
    id: "youtube-embeds",
    name: "YouTube Embedded Media",
    category: "externalContent",
    enabled: false,
    description:
      "Reserved placeholder for future YouTube embedded video players. Inactive in this release.",
    load: () => {
      // Intentionally inactive: no YouTube embeds are active in this release.
    },
    cleanup: () => {
      // Nothing to unload while inactive.
    },
  },
  {
    id: "other-external-embeds",
    name: "Other External Embeds",
    category: "externalContent",
    enabled: false,
    description:
      "Reserved placeholder for other third-party embedded widgets. Inactive in this release.",
    load: () => {
      // Intentionally inactive: no external embeds are active in this release.
    },
    cleanup: () => {
      // Nothing to unload while inactive.
    },
  },
];

export class IntegrationRegistry {
  private readonly integrations = new Map<string, IntegrationDefinition>();

  constructor(initial: readonly IntegrationDefinition[] = REGISTERED_INTEGRATIONS) {
    initial.forEach((integration) => {
      this.integrations.set(integration.id, integration);
    });
  }

  getAll(): IntegrationDefinition[] {
    return Array.from(this.integrations.values());
  }

  getById(id: string): IntegrationDefinition | undefined {
    return this.integrations.get(id);
  }

  getEnabled(): IntegrationDefinition[] {
    return this.getAll().filter((integration) => integration.enabled);
  }
}

export const integrationRegistry = new IntegrationRegistry();
