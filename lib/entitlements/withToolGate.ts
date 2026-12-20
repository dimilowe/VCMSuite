import { NextRequest, NextResponse } from 'next/server';
import { getIronSession } from 'iron-session';
import { cookies } from 'next/headers';
import { getToolBySlug, ToolRecord } from '@/lib/toolsRepo';
import { type GateResult, type ToolAccess } from '@/lib/entitlements/gate';
import { gateToolBySlug, isCostGatedToolSlug } from '@/lib/entitlements/toolAccessPolicy';
import { getCloudEntitlementsForUser } from '@/lib/cloudEntitlements';
import type { CloudEntitlement, CloudId, EntitlementTier } from '@/lib/types/cloudEntitlements';
import { recordApiInvocation } from '@/lib/ops/metrics';
import { generatedToolRouteManifest } from '@/generated/toolRouteManifest';
import { toolsRegistry, type Tool } from '@/data/toolsRegistry';

interface SessionData {
  userId?: number;
  email?: string;
}

const sessionOptions = {
  password: process.env.SESSION_SECRET || 'complex_password_at_least_32_characters_long',
  cookieName: 'vcm_session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
  },
};

export interface GatedContext {
  tool: ToolRecord;
  session: SessionData | null;
  entitlements: CloudEntitlement[];
  gate: GateResult;
}

type GatedHandler = (
  req: NextRequest,
  context: GatedContext
) => Promise<NextResponse> | NextResponse;

function registryToolToRecord(tool: Tool): ToolRecord {
  return {
    id: 0,
    slug: tool.slug,
    name: tool.name,
    description: tool.description,
    engine: tool.engineType,
    cluster: tool.clusterSlug ?? null,
    segment: null,
    status: 'published',
    linkStatus: 'Ready',
    isIndexed: true,
    inDirectory: true,
    featured: tool.isTrending ?? false,
    blueprintId: null,
    dimensions: null,
    linkRules: null,
    category: tool.category,
    tags: tool.tags,
    icon: tool.icon,
    iconBg: tool.iconBg,
    priority: tool.priority,
    isNew: tool.isNew ?? false,
    isTrending: tool.isTrending ?? false,
    isMbb: tool.isMBB ?? false,
    inputType: tool.inputType,
    outputType: tool.outputType,
    primaryKeyword: tool.primaryKeyword ?? null,
    secondaryKeywords: tool.secondaryKeywords ?? null,
    searchIntent: tool.searchIntent ?? null,
    pillarSlug: tool.pillarSlug ?? null,
    recommendedTools: tool.recommendedTools ?? null,
    recommendedArticles: tool.recommendedArticles ?? null,
    relatedTools: tool.relatedTools ?? null,
    relatedArticles: tool.relatedArticles ?? null,
    source: 'tools-registry',
    requiredClouds: tool.cloud_ids,
    requiredTier: tool.required_tier,
    createdAt: null,
    updatedAt: null,
  };
}

function getManifestToolBySlug(slug: string): ToolRecord | null {
  const registryTool = toolsRegistry.find((tool) => tool.slug === slug);
  if (registryTool) return registryToolToRecord(registryTool);

  const manifestTool = generatedToolRouteManifest.find((tool) => tool.slug === slug);
  if (!manifestTool) return null;

  return {
    id: 0,
    slug: manifestTool.slug,
    name: manifestTool.name,
    description: manifestTool.description,
    engine: manifestTool.engineType,
    cluster: null,
    segment: null,
    status: 'published',
    linkStatus: 'Ready',
    isIndexed: true,
    inDirectory: true,
    featured: false,
    blueprintId: null,
    dimensions: null,
    linkRules: null,
    category: manifestTool.category,
    tags: [...manifestTool.tags],
    icon: manifestTool.icon,
    iconBg: manifestTool.iconBg,
    priority: manifestTool.priority,
    isNew: false,
    isTrending: false,
    isMbb: false,
    inputType: manifestTool.inputType,
    outputType: manifestTool.outputType,
    primaryKeyword: null,
    secondaryKeywords: null,
    searchIntent: null,
    pillarSlug: null,
    recommendedTools: null,
    recommendedArticles: null,
    relatedTools: null,
    relatedArticles: null,
    source: 'route-manifest',
    requiredClouds: [],
    requiredTier: 'free',
    createdAt: null,
    updatedAt: null,
  };
}

export function withToolGate(handler: GatedHandler) {
  return async (req: NextRequest, { params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    recordApiInvocation(`/api/tools/${slug}`);

    const tool = (await getToolBySlug(slug)) ?? getManifestToolBySlug(slug);
    if (!tool) {
      return NextResponse.json(
        { ok: false, error: 'Tool not found' },
        { status: 404 }
      );
    }

    const cookieStore = await cookies();
    const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
    const isLoggedIn = !!session.userId;

    let entitlements: CloudEntitlement[] = [];
    if (isLoggedIn && session.userId && isCostGatedToolSlug(slug)) {
      entitlements = await getCloudEntitlementsForUser(session.userId);
    }

    const toolAccess: ToolAccess = {
      required_clouds: (tool.requiredClouds ?? []) as CloudId[],
      required_tier: (tool.requiredTier ?? 'free') as EntitlementTier
    };

    const gate = gateToolBySlug(slug, {
      tool: toolAccess,
      entitlements,
      isLoggedIn
    });

    if (!gate.allowed) {
      return NextResponse.json(
        { ok: false, gate },
        { status: 403 }
      );
    }

    return handler(req, {
      tool,
      session: isLoggedIn ? session : null,
      entitlements,
      gate
    });
  };
}

export async function gateToolForRequest(
  slug: string
): Promise<{ allowed: true; tool: ToolRecord; entitlements: CloudEntitlement[]; gate: GateResult } | { allowed: false; gate: GateResult; response: NextResponse }> {
  recordApiInvocation(`/api/tools/${slug}`);
  const tool = (await getToolBySlug(slug)) ?? getManifestToolBySlug(slug);
  if (!tool) {
    const gate: GateResult = {
      allowed: false,
      reason: 'misconfigured_tool',
      required_tier: 'free',
      user_tier_best: null,
      upgrade_cloud_id: null,
      checked_cloud_ids: []
    };
    return {
      allowed: false,
      gate,
      response: NextResponse.json({ ok: false, error: 'Tool not found' }, { status: 404 })
    };
  }

  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);
  const isLoggedIn = !!session.userId;

  let entitlements: CloudEntitlement[] = [];
  if (isLoggedIn && session.userId && isCostGatedToolSlug(slug)) {
    entitlements = await getCloudEntitlementsForUser(session.userId);
  }

  const toolAccess: ToolAccess = {
    required_clouds: (tool.requiredClouds ?? []) as CloudId[],
    required_tier: (tool.requiredTier ?? 'free') as EntitlementTier
  };

  const gate = gateToolBySlug(slug, {
    tool: toolAccess,
    entitlements,
    isLoggedIn
  });

  if (!gate.allowed) {
    return {
      allowed: false,
      gate,
      response: NextResponse.json({ ok: false, gate }, { status: 403 })
    };
  }

  return {
    allowed: true,
    tool,
    entitlements,
    gate
  };
}
