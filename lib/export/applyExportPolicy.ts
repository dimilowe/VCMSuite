import { canExportFullRes, shouldWatermarkExports } from '../pricing/permissions';
import { getCurrentUserWithTier } from '../pricing/getCurrentUserWithTier';

type UserLike = { subscription_tier?: string | null } | null | undefined;

type ExportPayload = {
  buffer: Buffer;
  mimeType: string;
  filename: string;
};

export type ExportPolicyResult = 
  | { allowed: true; payload: ExportPayload; watermarked: boolean }
  | { allowed: false; reason: string };

export function applyExportPolicy(user: UserLike, payload: ExportPayload): ExportPolicyResult {
  const fullRes = canExportFullRes(user);
  const watermark = shouldWatermarkExports(user);

  if (!fullRes && !watermark) {
    return { 
      allowed: false, 
      reason: 'Upgrade to export files.' 
    };
  }

  let outputPayload = payload;

  if (watermark) {
    // TODO: Hook in watermarking logic when available
    // outputPayload = addWatermarkToPayload(outputPayload);
  }

  return {
    allowed: true,
    payload: outputPayload,
    watermarked: watermark,
  };
}

export function createExportErrorResponse(reason: string): Response {
  return new Response(
    JSON.stringify({ error: reason, upgradeRequired: true }),
    { 
      status: 403, 
      headers: { 'Content-Type': 'application/json' } 
    }
  );
}

export async function requireCleanExportAccess(): Promise<Response | null> {
  const user = await getCurrentUserWithTier();
  if (user?.isAdmin || canExportFullRes(user)) {
    return null;
  }

  return new Response(
    JSON.stringify({
      ok: false,
      error: 'UPGRADE_REQUIRED',
      message: 'Preview is free. Subscribe to download clean, client-ready files.',
      feature: 'exports',
      requiredTier: 'starter',
    }),
    {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    }
  );
}
