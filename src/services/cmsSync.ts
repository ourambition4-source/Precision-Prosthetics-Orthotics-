import { supabase } from '../lib/supabase';

export type CmsEntityType =
  | 'product'
  | 'service'
  | 'resource'
  | 'testimonial'
  | 'consultation'
  | 'media'
  | 'site_settings';

type CmsRow = {
  id: string;
  entity_type: CmsEntityType;
  slug?: string | null;
  status: string;
  data: unknown;
};

const canWrite = async () => {
  const { data } = await supabase.auth.getSession();
  return Boolean(data.session?.user);
};

const rowStatus = (item: any, entityType: CmsEntityType) => {
  if (entityType === 'consultation') return 'draft';
  const status = item?.status;
  return ['draft', 'published', 'archived', 'pending', 'rejected'].includes(status)
    ? status
    : 'published';
};

/** Pulls the current collection from Supabase. Public visitors receive published rows. */
export async function pullCmsCollection<T>(entityType: CmsEntityType): Promise<T[] | null> {
  const { data, error } = await supabase
    .from('cms_documents')
    .select('id, entity_type, slug, status, data')
    .eq('entity_type', entityType);

  if (error) {
    console.warn(`[CMS] Could not load ${entityType} from Supabase`, error.message);
    return null;
  }
  return ((data || []) as CmsRow[]).map((row) => row.data as T);
}

/** Upserts an entire collection while retaining the existing local-first UI. */
export async function pushCmsCollection<T extends { id: string }>(
  entityType: CmsEntityType,
  items: T[],
  slugFor?: (item: T) => string | null | undefined,
) {
  if (!(await canWrite())) return;
  const payload = items.map((item) => ({
    id: item.id,
    entity_type: entityType,
    slug: slugFor?.(item) ?? (item as any).slug ?? null,
    status: rowStatus(item, entityType),
    data: item,
  }));
  const { error } = await supabase.from('cms_documents').upsert(payload, { onConflict: 'id' });
  if (error) console.warn(`[CMS] Could not save ${entityType} to Supabase`, error.message);
}

export async function deleteCmsDocument(entityType: CmsEntityType, id: string) {
  if (!(await canWrite())) return;
  const { error } = await supabase.from('cms_documents').delete().eq('id', id).eq('entity_type', entityType);
  if (error) console.warn(`[CMS] Could not delete ${entityType} from Supabase`, error.message);
}

export async function syncCmsCollection<T extends { id: string }>(
  entityType: CmsEntityType,
  localItems: T[],
  replace: (items: T[]) => void,
  slugFor?: (item: T) => string | null | undefined,
) {
  const remoteItems = await pullCmsCollection<T>(entityType);
  if (remoteItems && remoteItems.length > 0) {
    replace(remoteItems);
  } else {
    await pushCmsCollection(entityType, localItems, slugFor);
  }
}
