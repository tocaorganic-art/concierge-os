import { createClient } from '@base44/sdk';
import { appParams } from '@/lib/app-params';

const { appId, token, functionsVersion, appBaseUrl } = appParams;

//Create a client with authentication required
export const base44 = createClient({
  appId,
  token,
  functionsVersion,
  // Vazio = mesmo domínio (Base44 publicado). Em Firebase Hosting, defina VITE_BASE44_BACKEND_URL=https://base44.app no build.
  serverUrl: import.meta.env.VITE_BASE44_BACKEND_URL || '',
  requiresAuth: false,
  appBaseUrl
});
