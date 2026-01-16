import { useQuery } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";

export interface Activity {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
}

export const usePublicActivities = () => {
  return useQuery({
    queryKey: ["activities"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("activities")
        .select("id, title, description, image_url")
        .eq("status", "published");

      if (error) throw error;
      return data as Activity[];
    },
  });
};
