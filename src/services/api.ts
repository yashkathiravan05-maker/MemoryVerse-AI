import { DocumentItem, KnowledgeGraphData, SkillNode, AIInsightsData, DashboardStats, ChatMessage, SearchResultItem } from '../types';

async function safeJsonFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  const contentType = res.headers.get('content-type') || '';
  
  if (contentType.includes('application/json')) {
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `Request failed with status ${res.status}`);
    }
    return data as T;
  } else {
    const text = await res.text();
    throw new Error(`Server returned non-JSON response (${res.status}): ${text.slice(0, 120)}`);
  }
}

export async function fetchDocuments(): Promise<DocumentItem[]> {
  try {
    const data = await safeJsonFetch<{ documents?: DocumentItem[] }>('/api/documents');
    return data.documents || [];
  } catch (err) {
    console.error('fetchDocuments error:', err);
    return [];
  }
}

export async function uploadDocumentFile(file: File): Promise<DocumentItem> {
  const formData = new FormData();
  formData.append('file', file);

  const data = await safeJsonFetch<{ success: boolean; document: DocumentItem; error?: string }>(
    '/api/documents/upload',
    {
      method: 'POST',
      body: formData
    }
  );

  if (!data.success || !data.document) {
    throw new Error(data.error || 'Upload failed');
  }
  return data.document;
}

export async function analyzeLink(url: string, type: string = 'Portfolio'): Promise<DocumentItem> {
  const data = await safeJsonFetch<{ success: boolean; document: DocumentItem; error?: string }>(
    '/api/documents/analyze-link',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url, type })
    }
  );

  if (!data.success || !data.document) {
    throw new Error(data.error || 'Link analysis failed');
  }
  return data.document;
}

export async function searchDocuments(query: string): Promise<SearchResultItem[]> {
  try {
    const data = await safeJsonFetch<{ results?: SearchResultItem[] }>(
      '/api/documents/search',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      }
    );
    return data.results || [];
  } catch (err) {
    console.error('searchDocuments error:', err);
    return [];
  }
}

export async function sendChatMessage(message: string, history: ChatMessage[] = []): Promise<{ reply: string; sources?: any[] }> {
  try {
    const data = await safeJsonFetch<{ reply?: string; sources?: any[] }>(
      '/api/chat',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history })
      }
    );
    return {
      reply: data.reply || 'No response generated.',
      sources: data.sources || []
    };
  } catch (err: any) {
    console.error('sendChatMessage error:', err);
    return {
      reply: `Error sending message: ${err.message}`,
      sources: []
    };
  }
}

export async function fetchRelationshipGraph(): Promise<KnowledgeGraphData> {
  try {
    const data = await safeJsonFetch<{ graph?: KnowledgeGraphData }>('/api/relationship-graph');
    return data.graph || { nodes: [], edges: [] };
  } catch (err) {
    console.error('fetchRelationshipGraph error:', err);
    return { nodes: [], edges: [] };
  }
}

export async function fetchSkillGraph(): Promise<SkillNode[]> {
  try {
    const data = await safeJsonFetch<{ skills?: SkillNode[] }>('/api/skill-graph');
    return data.skills || [];
  } catch (err) {
    console.error('fetchSkillGraph error:', err);
    return [];
  }
}

export async function fetchAIInsights(): Promise<AIInsightsData | null> {
  try {
    const data = await safeJsonFetch<{ insights?: AIInsightsData }>('/api/insights');
    return data.insights || null;
  } catch (err) {
    console.error('fetchAIInsights error:', err);
    return null;
  }
}

export async function fetchDashboardStats(): Promise<DashboardStats | null> {
  try {
    const data = await safeJsonFetch<{ stats?: DashboardStats }>('/api/stats');
    return data.stats || null;
  } catch (err) {
    console.error('fetchDashboardStats error:', err);
    return null;
  }
}

export async function seedDemoData(): Promise<boolean> {
  try {
    const data = await safeJsonFetch<{ success: boolean }>('/api/seed', { method: 'POST' });
    return data.success;
  } catch (err) {
    console.error('seedDemoData error:', err);
    return false;
  }
}
