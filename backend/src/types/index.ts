export interface SaveOrgChartBody {
  nodes: unknown[];
  edges: unknown[];
}

export interface CreateRoleBody {
  name: string;
}

export interface CreateJobTitleBody {
  name: string;
}

export interface CreateStaffBody {
  name: string;
  email: string;
  phone?: string;
  blockId?: string;
  roles?: string[];
}

export interface UpdateStaffBody {
  name?: string;
  email?: string;
  phone?: string | null;
  blockId?: string | null;
  roles?: string[];
}

export interface CreateFormBody {
  name: string;
  description?: string;
  schema?: unknown;
}

export interface UpdateFormBody {
  name?: string;
  description?: string;
  schema?: unknown;
}

export interface IdParams {
  id: string;
}
