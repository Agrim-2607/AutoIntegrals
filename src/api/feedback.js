import { supabase } from "../supabaseClient.js";

export const submitFeedback = async (message) => {
  const { error } = await supabase.from("feedback").insert({
    message,
  });
  if (error) throw error;
};
