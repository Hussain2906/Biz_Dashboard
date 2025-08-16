import React, { useState } from "react";
import { useAuth } from "../auth/AuthProvider";
import { supabase } from "../../lib/supabase";

const useCreateClients = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Accept a single object { name, email, phone, description }
  const createClient = async ({ name, email, phone, description }) => {
    if (!user) throw new Error("User not logged in");

    setLoading(true);
    setError(null);

    try {
      const { data, error: supabaseError } = await supabase
        .from("Clients") 
        .insert([{ name, email, phone, created_by: user.id, description }])
        .select("id, name, email, phone, created_at, created_by, description")
        .single();

      if (supabaseError) {
        setError(supabaseError.message);
        return null;
      }

      return data; // created row
    } finally {
      setLoading(false);
    }
  };

  return { createClient, loading, error };
};

export default useCreateClients;
