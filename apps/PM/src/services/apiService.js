// ============================================================
// PM Module — Unified API Service
// Abstracts storage backend: Local DB (primary) + Supabase (optional)
// Full CRUD with offline-first architecture
// ============================================================

import { localQuery, localInsert, localInsertMany, localUpdate, localUpsert, localDelete, seedSampleData } from '../lib/local-db';
import { supabase, isSupabaseConnected } from '../lib/supabase';

// Auto-seed sample data on first load
seedSampleData();

// ─── Core API Functions ──────────────────────────────────────

export async function apiQuery(table, options = {}) {
  if (isSupabaseConnected()) {
    let q = supabase.from(table).select(options.select || '*');
    if (options.eq) Object.entries(options.eq).forEach(([k, v]) => { q = q.eq(k, v); });
    if (options.in) Object.entries(options.in).forEach(([k, v]) => { q = q.in(k, v); });
    if (options.neq) Object.entries(options.neq).forEach(([k, v]) => { q = q.neq(k, v); });
    if (options.order) q = q.order(options.order.column, { ascending: options.order.asc ?? true });
    if (options.limit) q = q.limit(options.limit);
    const result = await q;
    return { data: result.data || [], error: result.error };
  }
  return localQuery(table, options);
}

export async function apiInsert(table, record) {
  if (isSupabaseConnected()) {
    const { data, error } = await supabase.from(table).insert(record).select().single();
    return { data, error };
  }
  return localInsert(table, record);
}

export async function apiInsertMany(table, records) {
  if (isSupabaseConnected()) {
    const { data, error } = await supabase.from(table).insert(records).select();
    return { data, error };
  }
  return localInsertMany(table, records);
}

export async function apiUpdate(table, id, updates, idColumn = 'id') {
  if (isSupabaseConnected()) {
    const { data, error } = await supabase.from(table).update(updates).eq(idColumn, id).select().single();
    return { data, error };
  }
  return localUpdate(table, id, updates, idColumn);
}

export async function apiUpsert(table, record) {
  if (isSupabaseConnected()) {
    const { data, error } = await supabase.from(table).upsert(record).select().single();
    return { data, error };
  }
  return localUpsert(table, record);
}

export async function apiDelete(table, id, idColumn = 'id') {
  if (isSupabaseConnected()) {
    const { error } = await supabase.from(table).delete().eq(idColumn, id);
    return { data: { deleted: !error ? 1 : 0 }, error };
  }
  return localDelete(table, id, idColumn);
}

// ─── Projects API ────────────────────────────────────────────

export const projectsApi = {
  getAll: () => apiQuery('projects', { order: { column: 'phase_index', asc: true } }),

  getById: async (id) => {
    const result = await apiQuery('projects', { eq: { id } });
    return { data: result.data?.[0] || null, error: result.error };
  },

  create: (data) => apiInsert('projects', data),

  update: (id, updates) => apiUpdate('projects', id, updates),

  delete: (id) => apiDelete('projects', id),

  getWithDetails: async (projectId) => {
    const [projRes, milRes, taskRes] = await Promise.all([
      apiQuery('projects', { eq: { id: projectId } }),
      apiQuery('milestones', { eq: { project_id: projectId }, order: { column: 'phase', asc: true } }),
      apiQuery('tasks', { eq: { project_id: projectId } }),
    ]);
    return {
      data: projRes.data?.[0] ? {
        ...projRes.data[0],
        milestones: milRes.data || [],
        tasks: taskRes.data || [],
      } : null,
      error: projRes.error || milRes.error || taskRes.error,
    };
  },
};

// ─── Tasks API ───────────────────────────────────────────────

export const tasksApi = {
  getByProject: (projectId) =>
    apiQuery('tasks', { eq: { project_id: projectId }, order: { column: 'created_at', asc: false } }),

  getBySprint: (sprintId) =>
    apiQuery('tasks', { eq: { sprint_id: sprintId } }),

  getById: async (id) => {
    const result = await apiQuery('tasks', { eq: { id } });
    return { data: result.data?.[0] || null, error: result.error };
  },

  create: (data) => apiInsert('tasks', data),

  update: (id, updates) => apiUpdate('tasks', id, updates),

  updateStatus: (id, status) => apiUpdate('tasks', id, { status, updated_at: new Date().toISOString() }),

  updateProgress: (id, progress) => apiUpdate('tasks', id, { progress }),

  delete: (id) => apiDelete('tasks', id),
};

// ─── Sprints API ─────────────────────────────────────────────

export const sprintsApi = {
  getByProject: (projectId) =>
    apiQuery('sprints', { eq: { project_id: projectId }, order: { column: 'start_date', asc: true } }),

  getActive: async (projectId) => {
    const result = await apiQuery('sprints', { eq: { project_id: projectId, status: 'active' } });
    return { data: result.data?.[0] || null, error: result.error };
  },

  create: (data) => apiInsert('sprints', data),

  update: (id, updates) => apiUpdate('sprints', id, updates),

  start: (id) => apiUpdate('sprints', id, { status: 'active', started_at: new Date().toISOString() }),

  complete: (id) => apiUpdate('sprints', id, { status: 'completed', completed_at: new Date().toISOString() }),

  delete: (id) => apiDelete('sprints', id),
};

// ─── Milestones API ──────────────────────────────────────────

export const milestonesApi = {
  getByProject: (projectId) =>
    apiQuery('milestones', { eq: { project_id: projectId }, order: { column: 'date', asc: true } }),

  create: (data) => apiInsert('milestones', data),

  update: (id, updates) => apiUpdate('milestones', id, updates),

  complete: (id) => apiUpdate('milestones', id, { status: 'completed', completed_at: new Date().toISOString() }),

  delete: (id) => apiDelete('milestones', id),
};

// ─── Members API ─────────────────────────────────────────────

export const membersApi = {
  getByProject: (projectId) =>
    apiQuery('project_members', { eq: { project_id: projectId } }),

  add: (projectId, userId, role) => apiInsert('project_members', { project_id: projectId, user_id: userId, role }),

  remove: async (projectId, userId) => {
    const result = await apiQuery('project_members', { eq: { project_id: projectId, user_id: userId } });
    if (result.data?.[0]) return apiDelete('project_members', result.data[0].id);
    return { data: null, error: 'Member not found' };
  },
};

// ─── Timesheets API ──────────────────────────────────────────

export const timesheetsApi = {
  getByTask: (taskId) => apiQuery('timesheets', { eq: { task_id: taskId }, order: { column: 'date', asc: false } }),

  getByProject: (projectId) => apiQuery('timesheets', { eq: { project_id: projectId }, order: { column: 'date', asc: false } }),

  getByUser: (userId) => apiQuery('timesheets', { eq: { user_id: userId }, order: { column: 'date', asc: false } }),

  log: (data) => apiInsert('timesheets', data),

  update: (id, updates) => apiUpdate('timesheets', id, updates),

  delete: (id) => apiDelete('timesheets', id),
};

// ─── Comments API ────────────────────────────────────────────

export const commentsApi = {
  getByTask: (taskId) => apiQuery('comments', { eq: { task_id: taskId }, order: { column: 'created_at', asc: true } }),

  add: (taskId, userId, content) => apiInsert('comments', { task_id: taskId, user_id: userId, content }),

  update: (id, content) => apiUpdate('comments', id, { content }),

  delete: (id) => apiDelete('comments', id),
};

// ─── Dashboard / Reports ─────────────────────────────────────

export const dashboardApi = {
  getProjectStats: async () => {
    const { data: projects } = await apiQuery('projects');
    const { data: tasks } = await apiQuery('tasks');

    return {
      data: {
        total: projects.length,
        active: projects.filter(p => p.status === 'active').length,
        planning: projects.filter(p => p.status === 'planning').length,
        completed: projects.filter(p => p.status === 'completed').length,
        on_hold: projects.filter(p => p.status === 'on_hold').length,
        tasks: {
          total: tasks.length,
          todo: tasks.filter(t => t.status === 'todo').length,
          in_progress: tasks.filter(t => t.status === 'in_progress').length,
          done: tasks.filter(t => t.status === 'done').length,
          overdue: tasks.filter(t => t.due_date && new Date(t.due_date) < new Date() && t.status !== 'done').length,
        },
      },
      error: null,
    };
  },

  getResourceUtilization: async () => {
    const { data: tasks } = await apiQuery('tasks', { eq: { status: 'in_progress' } });
    const byAssignee = {};
    tasks.forEach(t => {
      if (!t.assignee_id) return;
      if (!byAssignee[t.assignee_id]) byAssignee[t.assignee_id] = { count: 0, hours: 0 };
      byAssignee[t.assignee_id].count++;
      byAssignee[t.assignee_id].hours += (t.estimated_hours - t.actual_hours) || 0;
    });
    return { data: byAssignee, error: null };
  },
};
