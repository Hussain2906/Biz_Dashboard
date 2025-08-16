import React, { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../auth/AuthProvider";

const useUpdateClients = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateClient = async (id, patch) => {
    if (!user) {
      throw new Error("User not logged in");
    }
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from("Clients")
      .update(patch)
      .eq("id", id)
      .select("id,name,email,phone,created_at,created_by,description")
      .single();

    setLoading(false);
    if (error) {
      setError(error.message);
      return null;
    }
    return data; // updated row
  };
  return { updateClient, loading, error };
};

export default useUpdateClients;
