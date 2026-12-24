import { useEffect, useState } from "react";
import { getSMSList, getSMSStatistics, retrySMS } from "../api/sms.api";

export const EMPTY_SMS_FILTERS = { search: "", status: "", category: "", dateFrom: "", dateTo: "" };

// Loads SMS records (filtered) + overall statistics, and exposes retry.
// `loading` is true only for the first load; later reloads keep the old rows on screen.
export function useSMS(initialFilters = {}) {
  const [filters, setFilters] = useState({ ...EMPTY_SMS_FILTERS, ...initialFilters });
  const [records, setRecords] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryingId, setRetryingId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([getSMSList(filters), getSMSStatistics()])
      .then(([list, statistics]) => {
        if (!active) return;
        setRecords(list.data.data);
        setStats(statistics.data.data);
        setError("");
      })
      .catch(() => active && setError("Could not load SMS records."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [filters, reloadKey]);

  const refresh = () => setReloadKey((k) => k + 1);
  const resetFilters = () => setFilters({ ...EMPTY_SMS_FILTERS });

  // returns the updated record, or throws with a readable message
  const retry = async (id) => {
    setRetryingId(id);
    try {
      const res = await retrySMS(id);
      refresh();
      return res.data.data;
    } finally {
      setRetryingId(null);
    }
  };

  return { records, stats, loading, error, filters, setFilters, resetFilters, refresh, retry, retryingId };
}
