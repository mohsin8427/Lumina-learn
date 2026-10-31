import { db } from './db';

export interface AuditLogParams {
  actorUserId?: string | null;
  actorRole: string;
  action: string;
  resource: string;
  details?: Record<string, any> | string;
  ipAddress?: string;
  userAgent?: string;
}

/**
 * Persists an immutable security/administrative audit event to the database.
 */
export async function recordAuditEvent(params: AuditLogParams) {
  try {
    const detailsStr =
      typeof params.details === 'string'
        ? params.details
        : JSON.stringify(params.details || {});

    return await db.auditEvent.create({
      data: {
        actorUserId: params.actorUserId || null,
        actorRole: params.actorRole,
        action: params.action,
        resource: params.resource,
        details: detailsStr,
        ipAddress: params.ipAddress || null,
        userAgent: params.userAgent || null,
      },
    });
  } catch (err) {
    console.error('[AuditEvent Error]: Failed to persist audit event', err);
    return null;
  }
}

/**
 * Retrieves paginated audit events for authorized administrators.
 */
export async function getAuditLogs(options?: {
  limit?: number;
  offset?: number;
  action?: string;
  actorRole?: string;
}) {
  const limit = Math.min(100, Math.max(1, options?.limit || 20));
  const offset = Math.max(0, options?.offset || 0);

  const where: any = {};
  if (options?.action) where.action = options.action;
  if (options?.actorRole) where.actorRole = options.actorRole;

  const [total, logs] = await Promise.all([
    db.auditEvent.count({ where }),
    db.auditEvent.findMany({
      where,
      orderBy: { timestamp: 'desc' },
      take: limit,
      skip: offset,
      include: {
        actorUser: {
          select: {
            id: true,
            username: true,
            name: true,
            role: true,
          },
        },
      },
    }),
  ]);

  return {
    total,
    limit,
    offset,
    logs,
  };
}
