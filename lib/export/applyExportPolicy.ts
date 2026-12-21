type UserLike = { subscription_tier?: string | null } | null | undefined;

type ExportPayload = {
  buffer: Buffer;
  mimeType: string;
  filename: string;
};

export type ExportPolicyResult = 
  | { allowed: true; payload: ExportPayload; watermarked: boolean }
  | { allowed: false; reason: string };

export function applyExportPolicy(_user: UserLike, payload: ExportPayload): ExportPolicyResult {
  return {
    allowed: true,
    payload,
    watermarked: false,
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
  return null;
}
