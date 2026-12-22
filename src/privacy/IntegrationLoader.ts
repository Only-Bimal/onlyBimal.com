import { ConsentService, consentService } from "./ConsentService";
import { IntegrationRegistry, integrationRegistry } from "./IntegrationRegistry";
import type { IntegrationDefinition } from "./types";

export class IntegrationLoader {
  private readonly registry: IntegrationRegistry;
  private readonly consent: ConsentService;
  private readonly loadedIds = new Set<string>();
  private readonly loadingIds = new Set<string>();

  constructor(
    registry: IntegrationRegistry = integrationRegistry,
    consent: ConsentService = consentService,
  ) {
    this.registry = registry;
    this.consent = consent;
  }

  sync(): void {
    const state = this.consent.getState();
    if (!state.initialized) {
      return;
    }

    const allIntegrations = this.registry.getAll();
    for (const integration of allIntegrations) {
      const permitted =
        integration.enabled && this.consent.hasConsent(integration.category);

      if (permitted) {
        this.loadIntegration(integration);
      } else {
        this.unloadIntegration(integration);
      }
    }
  }

  loadById(id: string): boolean {
    const state = this.consent.getState();
    if (!state.initialized) {
      return false;
    }

    const integration = this.registry.getById(id);
    if (!integration || !integration.enabled) {
      return false;
    }

    if (!this.consent.hasConsent(integration.category)) {
      return false;
    }

    return this.loadIntegration(integration);
  }

  isLoaded(id: string): boolean {
    return this.loadedIds.has(id);
  }

  getLoadedIds(): string[] {
    return Array.from(this.loadedIds);
  }

  cleanupAll(): void {
    for (const integration of this.registry.getAll()) {
      this.unloadIntegration(integration);
    }
  }

  private loadIntegration(integration: IntegrationDefinition): boolean {
    if (this.loadedIds.has(integration.id) || this.loadingIds.has(integration.id)) {
      return true;
    }

    // Independently validate consent before executing load().
    if (!integration.enabled || !this.consent.hasConsent(integration.category)) {
      return false;
    }

    this.loadingIds.add(integration.id);
    try {
      const result = integration.load();
      if (result instanceof Promise) {
        void result
          .then(() => {
            if (integration.enabled && this.consent.hasConsent(integration.category)) {
              this.loadedIds.add(integration.id);
            } else {
              this.safeCleanup(integration);
            }
          })
          .catch(() => {
            this.loadedIds.delete(integration.id);
          })
          .finally(() => {
            this.loadingIds.delete(integration.id);
          });
      } else {
        this.loadedIds.add(integration.id);
        this.loadingIds.delete(integration.id);
      }
      return true;
    } catch {
      this.loadingIds.delete(integration.id);
      this.loadedIds.delete(integration.id);
      return false;
    }
  }

  private unloadIntegration(integration: IntegrationDefinition): void {
    const wasLoaded =
      this.loadedIds.has(integration.id) || this.loadingIds.has(integration.id);
    this.loadingIds.delete(integration.id);
    this.loadedIds.delete(integration.id);
    if (wasLoaded) {
      this.safeCleanup(integration);
    }
  }

  private safeCleanup(integration: IntegrationDefinition): void {
    try {
      integration.cleanup();
    } catch {
      // Prevent cleanup errors from breaking consent withdrawal
    }
  }
}

export const integrationLoader = new IntegrationLoader();
