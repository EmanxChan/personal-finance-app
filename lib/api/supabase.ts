// Supabase client configuration
// TODO: Set up Supabase project and add credentials

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types will be generated later
export type Database = {
  public: {
    Tables: {
      transactions: {
        Row: {
          id: string;
          date: string;
          description: string;
          amount: number;
          category: string;
          merchant: string | null;
          address: string | null;
          city: string | null;
          state: string | null;
          zip_code: string | null;
          country: string | null;
          reference: string | null;
          notes: string | null;
          tags: string[] | null;
          account_id: string | null;
          user_id: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["transactions"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["transactions"]["Insert"]>;
      };
      // Add more table types as needed
    };
  };
};
