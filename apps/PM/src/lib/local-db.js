// ============================================================
// PM Module — Local Database Engine
// Replaces Supabase with localStorage + IndexedDB persistence
// Full CRUD operations with UUID support
// ============================================================

const DB_KEY_PREFIX = 'tinhocy_pm_';
const DB_VERSION = '1.0.0';

// ─── Storage Layer ───────────────────────────────────────────

function getTableKey(table) {
  return `${DB_KEY_PREFIX}${table}`;
}

function getTable(table) {
  try {
    const raw = localStorage.getItem(getTableKey(table));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTable(table, rows) {
  try {
    localStorage.setItem(getTableKey(table), JSON.stringify(rows));
  } catch (e) {
    console.error('LocalDB save error:', e);
  }
}

function generateId() {
  return crypto.randomUUID ? crypto.randomUUID() : `id_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

// ─── Query Engine ────────────────────────────────────────────

export function localQuery(table, options = {}) {
  let rows = getTable(table);

  // WHERE eq
  if (options.eq) {
    Object.entries(options.eq).forEach(([k, v]) => {
      rows = rows.filter(r => r[k] === v);
    });
  }

  // WHERE neq
  if (options.neq) {
    Object.entries(options.neq).forEach(([k, v]) => {
      rows = rows.filter(r => r[k] !== v);
    });
  }

  // WHERE in
  if (options.in) {
    Object.entries(options.in).forEach(([k, v]) => {
      rows = rows.filter(r => Array.isArray(v) && v.includes(r[k]));
    });
  }

  // ORDER BY
  if (options.order) {
    const { column, asc = true } = options.order;
    rows = [...rows].sort((a, b) => {
      if (a[column] < b[column]) return asc ? -1 : 1;
      if (a[column] > b[column]) return asc ? 1 : -1;
      return 0;
    });
  }

  // LIMIT
  if (options.limit) {
    rows = rows.slice(0, options.limit);
  }

  return { data: rows, error: null };
}

// ─── CRUD Operations ─────────────────────────────────────────

export function localInsert(table, record) {
  const rows = getTable(table);
  const newRecord = {
    id: generateId(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    ...record,
  };
  rows.push(newRecord);
  saveTable(table, rows);
  return { data: newRecord, error: null };
}

export function localInsertMany(table, records) {
  const rows = getTable(table);
  const now = new Date().toISOString();
  const newRecords = records.map(r => ({
    id: generateId(),
    created_at: now,
    updated_at: now,
    ...r,
  }));
  rows.push(...newRecords);
  saveTable(table, rows);
  return { data: newRecords, error: null };
}

export function localUpdate(table, id, updates, idColumn = 'id') {
  const rows = getTable(table);
  const idx = rows.findIndex(r => r[idColumn] === id);
  if (idx === -1) return { data: null, error: 'Record not found' };

  rows[idx] = { ...rows[idx], ...updates, updated_at: new Date().toISOString() };
  saveTable(table, rows);
  return { data: rows[idx], error: null };
}

export function localUpsert(table, record, idColumn = 'id') {
  const rows = getTable(table);
  const idx = record[idColumn] ? rows.findIndex(r => r[idColumn] === record[idColumn]) : -1;

  if (idx === -1) {
    return localInsert(table, record);
  } else {
    rows[idx] = { ...rows[idx], ...record, updated_at: new Date().toISOString() };
    saveTable(table, rows);
    return { data: rows[idx], error: null };
  }
}

export function localDelete(table, id, idColumn = 'id') {
  let rows = getTable(table);
  const before = rows.length;
  rows = rows.filter(r => r[idColumn] !== id);
  saveTable(table, rows);
  return { data: { deleted: before - rows.length }, error: null };
}

// ─── Seed Sample Data ─────────────────────────────────────────

export function seedSampleData() {
  const existingProjects = getTable('projects');
  if (existingProjects.length > 0) return;

  const now = new Date().toISOString();
  const projectId1 = generateId();
  const projectId2 = generateId();

  // Sample projects
  saveTable('projects', [
    {
      id: projectId1,
      code: 'PRJ-001',
      name: 'Triển khai ERP Giai đoạn 1',
      description: 'Triển khai module Kế toán và Nhân sự cho Tin Học Như Ý',
      status: 'active',
      priority: 'high',
      start_date: '2026-01-01',
      end_date: '2026-06-30',
      budget: 500000000,
      actual_cost: 150000000,
      progress: 35,
      manager_id: 'user_001',
      phase_index: 1,
      created_at: now,
      updated_at: now,
    },
    {
      id: projectId2,
      code: 'PRJ-002',
      name: 'Nâng cấp Module CRM',
      description: 'Tích hợp Zalo OA và AI Scoring cho CRM',
      status: 'planning',
      priority: 'medium',
      start_date: '2026-04-01',
      end_date: '2026-08-31',
      budget: 200000000,
      actual_cost: 0,
      progress: 0,
      manager_id: 'user_002',
      phase_index: 2,
      created_at: now,
      updated_at: now,
    },
  ]);

  // Sample tasks
  const taskId1 = generateId();
  const taskId2 = generateId();
  const taskId3 = generateId();
  saveTable('tasks', [
    {
      id: taskId1,
      project_id: projectId1,
      title: 'Thiết lập hệ thống tài khoản kế toán',
      description: 'Cấu hình chart of accounts theo VAS TT200',
      status: 'done',
      priority: 'critical',
      assignee_id: 'user_003',
      estimated_hours: 16,
      actual_hours: 14,
      progress: 100,
      start_date: '2026-01-05',
      due_date: '2026-01-12',
      completed_date: '2026-01-11',
      tags: ['accounting', 'setup'],
      created_at: now,
      updated_at: now,
    },
    {
      id: taskId2,
      project_id: projectId1,
      title: 'Tích hợp HĐĐT NĐ123',
      description: 'Kết nối với nhà cung cấp HĐĐT (VNPT/Viettel)',
      status: 'in_progress',
      priority: 'high',
      assignee_id: 'user_004',
      estimated_hours: 40,
      actual_hours: 20,
      progress: 50,
      start_date: '2026-01-15',
      due_date: '2026-02-15',
      tags: ['accounting', 'einvoice'],
      created_at: now,
      updated_at: now,
    },
    {
      id: taskId3,
      project_id: projectId1,
      title: 'Cấu hình bảng lương BHXH/BHYT',
      description: 'Thiết lập công thức tính lương theo quy định mới',
      status: 'todo',
      priority: 'high',
      assignee_id: 'user_003',
      estimated_hours: 24,
      actual_hours: 0,
      progress: 0,
      start_date: '2026-02-01',
      due_date: '2026-02-28',
      tags: ['hrm', 'payroll'],
      created_at: now,
      updated_at: now,
    },
  ]);

  // Sample milestones
  saveTable('milestones', [
    {
      id: generateId(),
      project_id: projectId1,
      name: 'Hoàn thành thiết lập Kế toán',
      phase: 1,
      date: '2026-02-28',
      status: 'pending',
      deliverables: JSON.stringify(['Chart of accounts', 'HĐĐT setup', 'Bank reconciliation']),
      created_at: now,
      updated_at: now,
    },
    {
      id: generateId(),
      project_id: projectId1,
      name: 'Go-live Nhân sự',
      phase: 2,
      date: '2026-04-30',
      status: 'pending',
      deliverables: JSON.stringify(['Payroll system', 'Attendance tracking', 'Leave management']),
      created_at: now,
      updated_at: now,
    },
  ]);

  console.log('[PM] Sample data seeded successfully');
}
