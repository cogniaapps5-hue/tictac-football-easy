export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      attendance: {
        Row: {
          created_at: string
          id: string
          player_id: string
          session_date: string
          status: string
        }
        Insert: {
          created_at?: string
          id?: string
          player_id: string
          session_date: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          player_id?: string
          session_date?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      coaches: {
        Row: {
          bio: string
          certificate_date: string | null
          certificate_folio: string | null
          certificate_type: string | null
          created_at: string
          graduation_year: number | null
          id: string
          name: string
          photo_url: string | null
          qualification: string | null
          registry_number: string | null
          role: string
          rut: string | null
          sort_order: number
          title: string | null
          university: string | null
          updated_at: string
        }
        Insert: {
          bio?: string
          certificate_date?: string | null
          certificate_folio?: string | null
          certificate_type?: string | null
          created_at?: string
          graduation_year?: number | null
          id?: string
          name: string
          photo_url?: string | null
          qualification?: string | null
          registry_number?: string | null
          role?: string
          rut?: string | null
          sort_order?: number
          title?: string | null
          university?: string | null
          updated_at?: string
        }
        Update: {
          bio?: string
          certificate_date?: string | null
          certificate_folio?: string | null
          certificate_type?: string | null
          created_at?: string
          graduation_year?: number | null
          id?: string
          name?: string
          photo_url?: string | null
          qualification?: string | null
          registry_number?: string | null
          role?: string
          rut?: string | null
          sort_order?: number
          title?: string | null
          university?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contratos_firmados: {
        Row: {
          aceptado_en: string
          dispositivo: string | null
          id: string
          parent_id: string
          version: string
        }
        Insert: {
          aceptado_en?: string
          dispositivo?: string | null
          id?: string
          parent_id: string
          version?: string
        }
        Update: {
          aceptado_en?: string
          dispositivo?: string | null
          id?: string
          parent_id?: string
          version?: string
        }
        Relationships: []
      }
      demo_accounts: {
        Row: {
          email: string
          full_name: string
          role: Database["public"]["Enums"]["app_role"]
        }
        Insert: {
          email: string
          full_name: string
          role: Database["public"]["Enums"]["app_role"]
        }
        Update: {
          email?: string
          full_name?: string
          role?: Database["public"]["Enums"]["app_role"]
        }
        Relationships: []
      }
      historial_eventos: {
        Row: {
          detalle: string | null
          id: string
          monto: number | null
          ocurrido_en: string
          parent_id: string | null
          player_id: string | null
          realizado_por: string | null
          tipo: string
        }
        Insert: {
          detalle?: string | null
          id?: string
          monto?: number | null
          ocurrido_en?: string
          parent_id?: string | null
          player_id?: string | null
          realizado_por?: string | null
          tipo: string
        }
        Update: {
          detalle?: string | null
          id?: string
          monto?: number | null
          ocurrido_en?: string
          parent_id?: string | null
          player_id?: string | null
          realizado_por?: string | null
          tipo?: string
        }
        Relationships: []
      }
      notices: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          target_category: string
          title: string
        }
        Insert: {
          category?: string
          content: string
          created_at?: string
          id?: string
          target_category?: string
          title: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          target_category?: string
          title?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          player_id: string
          title: string
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          player_id: string
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          player_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      nutrition_sessions: {
        Row: {
          id: string
          player_id: string
          scheduled_date: string | null
          semester: number
          status: string
          year: number
        }
        Insert: {
          id?: string
          player_id: string
          scheduled_date?: string | null
          semester?: number
          status?: string
          year?: number
        }
        Update: {
          id?: string
          player_id?: string
          scheduled_date?: string | null
          semester?: number
          status?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "nutrition_sessions_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_reminders: {
        Row: {
          created_at: string
          id: string
          kind: string
          message: string
          parent_id: string | null
          period: string
          player_id: string
          sent_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          kind?: string
          message: string
          parent_id?: string | null
          period: string
          player_id: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          message?: string
          parent_id?: string | null
          period?: string
          player_id?: string
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_reminders_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          concept: string
          created_at: string
          due_date: string
          id: string
          player_id: string
          receipt_url: string | null
          rejection_reason: string | null
          status: string
        }
        Insert: {
          amount?: number
          concept?: string
          created_at?: string
          due_date?: string
          id?: string
          player_id: string
          receipt_url?: string | null
          rejection_reason?: string | null
          status?: string
        }
        Update: {
          amount?: number
          concept?: string
          created_at?: string
          due_date?: string
          id?: string
          player_id?: string
          receipt_url?: string | null
          rejection_reason?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      players: {
        Row: {
          access_status: Database["public"]["Enums"]["access_status"]
          age_group: Database["public"]["Enums"]["age_group"]
          archived_at: string | null
          birth_date: string | null
          birth_year: number | null
          coach: string
          created_at: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_relationship: string | null
          id: string
          is_scholarship: boolean
          jersey_size: string | null
          medical_conditions: string | null
          name: string
          parent_email: string | null
          parent_id: string | null
          rut: string | null
          schedule: string
          training_day: Database["public"]["Enums"]["training_day"]
          training_thursday: boolean
          training_tuesday: boolean
        }
        Insert: {
          access_status?: Database["public"]["Enums"]["access_status"]
          age_group?: Database["public"]["Enums"]["age_group"]
          archived_at?: string | null
          birth_date?: string | null
          birth_year?: number | null
          coach?: string
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_relationship?: string | null
          id?: string
          is_scholarship?: boolean
          jersey_size?: string | null
          medical_conditions?: string | null
          name: string
          parent_email?: string | null
          parent_id?: string | null
          rut?: string | null
          schedule?: string
          training_day?: Database["public"]["Enums"]["training_day"]
          training_thursday?: boolean
          training_tuesday?: boolean
        }
        Update: {
          access_status?: Database["public"]["Enums"]["access_status"]
          age_group?: Database["public"]["Enums"]["age_group"]
          archived_at?: string | null
          birth_date?: string | null
          birth_year?: number | null
          coach?: string
          created_at?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_relationship?: string | null
          id?: string
          is_scholarship?: boolean
          jersey_size?: string | null
          medical_conditions?: string | null
          name?: string
          parent_email?: string | null
          parent_id?: string | null
          rut?: string | null
          schedule?: string
          training_day?: Database["public"]["Enums"]["training_day"]
          training_thursday?: boolean
          training_tuesday?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "players_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          access_status: string
          archived_at: string | null
          contract_accepted_at: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          must_change_password: boolean
          phone: string | null
        }
        Insert: {
          access_status?: string
          archived_at?: string | null
          contract_accepted_at?: string | null
          created_at?: string
          email: string
          full_name?: string
          id: string
          must_change_password?: boolean
          phone?: string | null
        }
        Update: {
          access_status?: string
          archived_at?: string | null
          contract_accepted_at?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          must_change_password?: boolean
          phone?: string | null
        }
        Relationships: []
      }
      resumen_pagos_mensuales: {
        Row: {
          actualizado_en: string
          morosos: number
          pagos_recibidos: number
          periodo: string
          total_recaudado: number
        }
        Insert: {
          actualizado_en?: string
          morosos?: number
          pagos_recibidos?: number
          periodo: string
          total_recaudado?: number
        }
        Update: {
          actualizado_en?: string
          morosos?: number
          pagos_recibidos?: number
          periodo?: string
          total_recaudado?: number
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          created_at: string
          id: string
          last_payment_date: string | null
          monthly_amount: number
          next_payment_date: string
          school_id: string
          school_name: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          last_payment_date?: string | null
          monthly_amount?: number
          next_payment_date?: string
          school_id: string
          school_name?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          last_payment_date?: string | null
          monthly_amount?: number
          next_payment_date?: string
          school_id?: string
          school_name?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_school_id_fkey"
            columns: ["school_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      training_slots: {
        Row: {
          created_at: string
          day: Database["public"]["Enums"]["training_day"]
          end_time: string
          id: string
          start_time: string
          updated_at: string
          venue: string
        }
        Insert: {
          created_at?: string
          day: Database["public"]["Enums"]["training_day"]
          end_time: string
          id?: string
          start_time: string
          updated_at?: string
          venue: string
        }
        Update: {
          created_at?: string
          day?: Database["public"]["Enums"]["training_day"]
          end_time?: string
          id?: string
          start_time?: string
          updated_at?: string
          venue?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      actualizar_resumen_mes: { Args: { _periodo: string }; Returns: undefined }
      aplicar_bloqueos_morosidad: { Args: never; Returns: number }
      eliminar_alumno: { Args: { _player_id: string }; Returns: undefined }
      es_super_admin: { Args: never; Returns: boolean }
      generar_recordatorios_pago: { Args: never; Returns: number }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      revisar_suscripciones: { Args: never; Returns: Json }
    }
    Enums: {
      access_status:
        | "active"
        | "pending_review"
        | "blocked"
        | "exception"
        | "inactive"
      age_group: "iniciados" | "intermedios" | "avanzados"
      app_role: "admin" | "parent" | "super_admin"
      training_day: "martes" | "jueves"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      access_status: [
        "active",
        "pending_review",
        "blocked",
        "exception",
        "inactive",
      ],
      age_group: ["iniciados", "intermedios", "avanzados"],
      app_role: ["admin", "parent", "super_admin"],
      training_day: ["martes", "jueves"],
    },
  },
} as const
