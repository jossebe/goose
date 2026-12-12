// KEYES distribution: only the sovereign SophIA gateway is offered to users.
const ALLOWED_PROVIDER_IDS = new Set(['sophia']);

export function isProviderAllowed(providerId: string): boolean {
  return ALLOWED_PROVIDER_IDS.has(providerId);
}

// The SophIA gateway offers no speech-to-text model, so voice features stay hidden.
export const VOICE_FEATURES_ENABLED = false;
