import type { IntendedFrequency } from "@/lib/frequency";

export type OrderType = "purchase" | "sponsorship";

export type OrderStatus =
  | "pending"
  | "pending_manual_verification"
  | "completed"
  | "failed";

export type { IntendedFrequency };

export type OrderRow = {
  id: string;
  type: OrderType;
  item_ref: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  reference_id: string;
  description: string | null;
  buyer_phone: string | null;
  buyer_email: string | null;
  confirmation_code: string | null;
  intended_frequency: IntendedFrequency;
  next_contact_date: string | null;
  outreach_complete: boolean;
  created_at: string;
  updated_at: string;
};

export type ImpactCounterRow = {
  id: number;
  trees_count: number;
  plants_growing_count: number;
  sponsors_count: number;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      orders: {
        Row: OrderRow;
        Insert: {
          id?: string;
          type: OrderType;
          item_ref: string;
          amount: number;
          currency?: string;
          status?: OrderStatus;
          reference_id: string;
          description?: string | null;
          buyer_phone?: string | null;
          buyer_email?: string | null;
          confirmation_code?: string | null;
          intended_frequency?: IntendedFrequency;
          next_contact_date?: string | null;
          outreach_complete?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          type?: OrderType;
          item_ref?: string;
          amount?: number;
          currency?: string;
          status?: OrderStatus;
          reference_id?: string;
          description?: string | null;
          buyer_phone?: string | null;
          buyer_email?: string | null;
          confirmation_code?: string | null;
          intended_frequency?: IntendedFrequency;
          next_contact_date?: string | null;
          outreach_complete?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      impact_counter: {
        Row: ImpactCounterRow;
        Insert: {
          id?: number;
          trees_count?: number;
          plants_growing_count?: number;
          sponsors_count?: number;
          updated_at?: string;
        };
        Update: {
          id?: number;
          trees_count?: number;
          plants_growing_count?: number;
          sponsors_count?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      order_type: OrderType;
      order_status: OrderStatus;
      intended_frequency: IntendedFrequency;
    };
    CompositeTypes: Record<string, never>;
  };
};
