import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../auth/AuthProvider";

export default function useClients() {
  const { user } = useAuth();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from("Clients") // use "clients" if you renamed the table
      .select("id, name, email, phone, created_by, created_at, description")
      .order("created_at", { ascending: false });

    if (error) setError(error.message);
    else setRows(data ?? []);

    setLoading(false);
  }

  useEffect(() => {
    if (user) {
      load();
    } else {
      // not signed in: clear state
      setRows([]);
      setLoading(false);
      setError(null);
    }
  }, [user]);

  return { rows, loading, error, refetch: load };
}
