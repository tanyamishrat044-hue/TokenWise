import "server-only";

import { cache } from "react";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

import type { WorkloadLine } from "@/data/workloads";
import type { optimizeAllWorkloads } from "@/lib/costEngine";

export type StoredReport = {
  id: string;
  workloads: WorkloadLine[];
  report: ReturnType<typeof optimizeAllWorkloads>;
  created_at: string;
};

export const getPublicReport = cache(
  async (id: string): Promise<StoredReport | null> => {
    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
    ) {
      return null;
    }

    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("reports")
      .select("id, workloads, report, created_at")
      .eq("id", id)
      .maybeSingle();

    if (error) {
      throw new Error("Unable to retrieve report.");
    }

    if (!data) {
      return null;
    }

    return data as StoredReport;
  }
);
