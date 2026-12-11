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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      absence_requests: {
        Row: {
          absence_type: string
          approved_at: string | null
          approved_by: string | null
          comment: string | null
          company_id: string
          created_at: string
          end_date: string
          end_time: string | null
          id: string
          is_full_day: boolean
          outlook_event_id: string | null
          person_id: string
          rejection_reason: string | null
          requested_by: string | null
          start_date: string
          start_time: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          absence_type: string
          approved_at?: string | null
          approved_by?: string | null
          comment?: string | null
          company_id: string
          created_at?: string
          end_date: string
          end_time?: string | null
          id?: string
          is_full_day?: boolean
          outlook_event_id?: string | null
          person_id: string
          rejection_reason?: string | null
          requested_by?: string | null
          start_date: string
          start_time?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          absence_type?: string
          approved_at?: string | null
          approved_by?: string | null
          comment?: string | null
          company_id?: string
          created_at?: string
          end_date?: string
          end_time?: string | null
          id?: string
          is_full_day?: boolean
          outlook_event_id?: string | null
          person_id?: string
          rejection_reason?: string | null
          requested_by?: string | null
          start_date?: string
          start_time?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "absence_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_requests_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "absence_requests_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      access_audit_log: {
        Row: {
          action: string
          company_id: string | null
          details: NonNullable<Json>
          home_company_id: string | null
          id: string
          level: string | null
          module: string | null
          performed_at: string
          performed_by: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          company_id?: string | null
          details?: NonNullable<Json>
          home_company_id?: string | null
          id?: string
          level?: string | null
          module?: string | null
          performed_at?: string
          performed_by?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          company_id?: string | null
          details?: NonNullable<Json>
          home_company_id?: string | null
          id?: string
          level?: string | null
          module?: string | null
          performed_at?: string
          performed_by?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      access_snapshots: {
        Row: {
          id: string
          label: string
          rows: NonNullable<Json>
          taken_at: string
          taken_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          label: string
          rows: NonNullable<Json>
          taken_at?: string
          taken_by?: string | null
        }
        Update: {
          id?: string
          label?: string
          rows?: NonNullable<Json>
          taken_at?: string
          taken_by?: string | null
        }
        Relationships: []
      }
      activity_log: {
        Row: {
          action: string
          commercial_case_id: string | null
          created_at: string
          description: string | null
          entity_id: string
          entity_type: string
          id: string
          metadata: Json | null
          microsoft_event_id: string | null
          microsoft_message_id: string | null
          performed_by: string | null
          title: string | null
          type: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          action: string
          commercial_case_id?: string | null
          created_at?: string
          description?: string | null
          entity_id: string
          entity_type: string
          id?: string
          metadata?: Json | null
          microsoft_event_id?: string | null
          microsoft_message_id?: string | null
          performed_by?: string | null
          title?: string | null
          type?: string
          visibility?: string
        }
        Update: {
          action?: string
          commercial_case_id?: string | null
          created_at?: string
          description?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          metadata?: Json | null
          microsoft_event_id?: string | null
          microsoft_message_id?: string | null
          performed_by?: string | null
          title?: string | null
          type?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_commercial_case_id_fkey"
            columns: ["commercial_case_id"]
            isOneToOne: false
            referencedRelation: "commercial_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_match_runs: {
        Row: {
          chosen_project_id: string | null
          confidence: number
          created_at: string
          event_subject: string | null
          extracted_signals: string[] | null
          final_decision: string | null
          guardrail_reason: string | null
          guardrail_signals: Json | null
          id: string
          latency_ms: number | null
          outcome: string
          reason: string | null
          schedule_block_id: string
        }
        ComputedFields: never
        Insert: {
          chosen_project_id?: string | null
          confidence?: number
          created_at?: string
          event_subject?: string | null
          extracted_signals?: string[] | null
          final_decision?: string | null
          guardrail_reason?: string | null
          guardrail_signals?: Json | null
          id?: string
          latency_ms?: number | null
          outcome?: string
          reason?: string | null
          schedule_block_id: string
        }
        Update: {
          chosen_project_id?: string | null
          confidence?: number
          created_at?: string
          event_subject?: string | null
          extracted_signals?: string[] | null
          final_decision?: string | null
          guardrail_reason?: string | null
          guardrail_signals?: Json | null
          id?: string
          latency_ms?: number | null
          outcome?: string
          reason?: string | null
          schedule_block_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_match_runs_schedule_block_id_fkey"
            columns: ["schedule_block_id"]
            isOneToOne: false
            referencedRelation: "schedule_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      app_modules: {
        Row: {
          company_module: string | null
          key: string
          label: string
          permission_key: string | null
          self_service: boolean
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_module?: string | null
          key: string
          label: string
          permission_key?: string | null
          self_service?: boolean
          status?: string
          updated_at?: string
        }
        Update: {
          company_module?: string | null
          key?: string
          label?: string
          permission_key?: string | null
          self_service?: boolean
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      app_runtime_secrets: {
        Row: {
          created_at: string
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor_user_account_id: string | null
          created_at: string
          id: string
          metadata: Json | null
          target_id: string | null
          target_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_account_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id?: string | null
          target_type: string
        }
        Update: {
          action?: string
          actor_user_account_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id?: string | null
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_log_actor_user_account_id_fkey"
            columns: ["actor_user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_ai_draft_messages: {
        Row: {
          attachments: NonNullable<Json>
          content: string
          created_at: string
          draft_id: string
          id: string
          metadata: NonNullable<Json>
          proposal_diff: Json | null
          role: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          content: string
          created_at?: string
          draft_id: string
          id?: string
          metadata?: NonNullable<Json>
          proposal_diff?: Json | null
          role: string
        }
        Update: {
          attachments?: NonNullable<Json>
          content?: string
          created_at?: string
          draft_id?: string
          id?: string
          metadata?: NonNullable<Json>
          proposal_diff?: Json | null
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "calc_ai_draft_messages_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "calc_ai_drafts"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_ai_drafts: {
        Row: {
          ai_assumptions: string[]
          ai_open_questions: string[]
          ai_proposed_input: NonNullable<Json>
          ai_proposed_lines: NonNullable<Json>
          ai_summary: string | null
          applied_at: string | null
          applied_calculation_id: string | null
          attachments: NonNullable<Json>
          case_id: string | null
          company_id: string | null
          created_at: string
          id: string
          initial_description: string | null
          model_used: string | null
          overall_confidence: number | null
          package_id: string
          status: string
          system_calculation_map: NonNullable<Json>
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ai_assumptions?: string[]
          ai_open_questions?: string[]
          ai_proposed_input?: NonNullable<Json>
          ai_proposed_lines?: NonNullable<Json>
          ai_summary?: string | null
          applied_at?: string | null
          applied_calculation_id?: string | null
          attachments?: NonNullable<Json>
          case_id?: string | null
          company_id?: string | null
          created_at?: string
          id?: string
          initial_description?: string | null
          model_used?: string | null
          overall_confidence?: number | null
          package_id: string
          status?: string
          system_calculation_map?: NonNullable<Json>
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          ai_assumptions?: string[]
          ai_open_questions?: string[]
          ai_proposed_input?: NonNullable<Json>
          ai_proposed_lines?: NonNullable<Json>
          ai_summary?: string | null
          applied_at?: string | null
          applied_calculation_id?: string | null
          attachments?: NonNullable<Json>
          case_id?: string | null
          company_id?: string | null
          created_at?: string
          id?: string
          initial_description?: string | null
          model_used?: string | null
          overall_confidence?: number | null
          package_id?: string
          status?: string
          system_calculation_map?: NonNullable<Json>
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calc_ai_drafts_applied_calculation_id_fkey"
            columns: ["applied_calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calc_ai_drafts_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "calc_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calc_ai_drafts_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "calc_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_baseline_amp_rows: {
        Row: {
          amp_key: string
          amp_label: string
          amp_max: number | null
          amp_min: number | null
          hours_per_meter: number
          hours_per_vinkel: number
          id: string
          metadata: NonNullable<Json>
          profile_id: string
          sort_order: number
          support_cost_per_meter: number
          trafo_connect_cost: number
        }
        ComputedFields: never
        Insert: {
          amp_key: string
          amp_label: string
          amp_max?: number | null
          amp_min?: number | null
          hours_per_meter?: number
          hours_per_vinkel?: number
          id?: string
          metadata?: NonNullable<Json>
          profile_id: string
          sort_order?: number
          support_cost_per_meter?: number
          trafo_connect_cost?: number
        }
        Update: {
          amp_key?: string
          amp_label?: string
          amp_max?: number | null
          amp_min?: number | null
          hours_per_meter?: number
          hours_per_vinkel?: number
          id?: string
          metadata?: NonNullable<Json>
          profile_id?: string
          sort_order?: number
          support_cost_per_meter?: number
          trafo_connect_cost?: number
        }
        Relationships: [
          {
            foreignKeyName: "calc_baseline_amp_rows_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "calc_baseline_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_baseline_profiles: {
        Row: {
          company_id: string | null
          created_at: string
          description: string | null
          hourly_rate_cost: number
          id: string
          is_active: boolean
          lift_cost_per_day: number
          metadata: NonNullable<Json>
          name: string
          package_id: string
          profit_factor: number
          slug: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          description?: string | null
          hourly_rate_cost?: number
          id?: string
          is_active?: boolean
          lift_cost_per_day?: number
          metadata?: NonNullable<Json>
          name: string
          package_id: string
          profit_factor?: number
          slug: string
          updated_at?: string
          version?: number
        }
        Update: {
          company_id?: string | null
          created_at?: string
          description?: string | null
          hourly_rate_cost?: number
          id?: string
          is_active?: boolean
          lift_cost_per_day?: number
          metadata?: NonNullable<Json>
          name?: string
          package_id?: string
          profit_factor?: number
          slug?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "calc_baseline_profiles_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "calc_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_cases: {
        Row: {
          commercial_case_id: string | null
          company_id: string | null
          created_at: string
          created_by: string | null
          customer_name: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          id: string
          source_draft_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commercial_case_id?: string | null
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_name?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          source_draft_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          commercial_case_id?: string | null
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_name?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          source_draft_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calc_cases_commercial_case_id_fkey"
            columns: ["commercial_case_id"]
            isOneToOne: false
            referencedRelation: "commercial_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calc_cases_source_draft_id_fkey"
            columns: ["source_draft_id"]
            isOneToOne: false
            referencedRelation: "calc_ai_drafts"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_cost_prices: {
        Row: {
          company_id: string | null
          component_id: string | null
          cost_amount: number
          created_at: string
          created_by: string | null
          currency: string
          current_class: number | null
          element_key: string | null
          id: string
          notes: string | null
          recommended_sales_amount: number | null
          series_id: string | null
          source: string
          unit: string
          updated_at: string
          valid_from: string
          valid_to: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          component_id?: string | null
          cost_amount: number
          created_at?: string
          created_by?: string | null
          currency?: string
          current_class?: number | null
          element_key?: string | null
          id?: string
          notes?: string | null
          recommended_sales_amount?: number | null
          series_id?: string | null
          source?: string
          unit?: string
          updated_at?: string
          valid_from?: string
          valid_to?: string | null
          vendor_id?: string | null
        }
        Update: {
          company_id?: string | null
          component_id?: string | null
          cost_amount?: number
          created_at?: string
          created_by?: string | null
          currency?: string
          current_class?: number | null
          element_key?: string | null
          id?: string
          notes?: string | null
          recommended_sales_amount?: number | null
          series_id?: string | null
          source?: string
          unit?: string
          updated_at?: string
          valid_from?: string
          valid_to?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calc_cost_prices_component_id_fkey"
            columns: ["component_id"]
            isOneToOne: false
            referencedRelation: "calc_vendor_components"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calc_cost_prices_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "calc_vendor_series"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calc_cost_prices_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "calc_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_norm_table_rows: {
        Row: {
          context: NonNullable<Json>
          element_key: string
          hours: number
          id: string
          label: string | null
          norm_table_id: string
          sort_order: number
          unit: string
        }
        ComputedFields: never
        Insert: {
          context?: NonNullable<Json>
          element_key: string
          hours?: number
          id?: string
          label?: string | null
          norm_table_id: string
          sort_order?: number
          unit?: string
        }
        Update: {
          context?: NonNullable<Json>
          element_key?: string
          hours?: number
          id?: string
          label?: string | null
          norm_table_id?: string
          sort_order?: number
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "calc_norm_table_rows_norm_table_id_fkey"
            columns: ["norm_table_id"]
            isOneToOne: false
            referencedRelation: "calc_norm_tables"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_norm_tables: {
        Row: {
          company_id: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          package_id: string | null
          source: string | null
          updated_at: string
          valid_from: string | null
          valid_to: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          package_id?: string | null
          source?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          version?: number
        }
        Update: {
          company_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          package_id?: string | null
          source?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "calc_norm_tables_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "calc_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_package_fields: {
        Row: {
          created_at: string
          default_value: Json | null
          field_key: string
          field_type: string
          help_text: string | null
          id: string
          is_required: boolean
          label: string
          options: NonNullable<Json>
          package_id: string
          section_key: string
          sort_order: number
          unit: string | null
          validation_rule: Json | null
          visibility_rule: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          default_value?: Json | null
          field_key: string
          field_type: string
          help_text?: string | null
          id?: string
          is_required?: boolean
          label: string
          options?: NonNullable<Json>
          package_id: string
          section_key?: string
          sort_order?: number
          unit?: string | null
          validation_rule?: Json | null
          visibility_rule?: Json | null
        }
        Update: {
          created_at?: string
          default_value?: Json | null
          field_key?: string
          field_type?: string
          help_text?: string | null
          id?: string
          is_required?: boolean
          label?: string
          options?: NonNullable<Json>
          package_id?: string
          section_key?: string
          sort_order?: number
          unit?: string | null
          validation_rule?: Json | null
          visibility_rule?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "calc_package_fields_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "calc_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_packages: {
        Row: {
          category: string
          company_id: string | null
          created_at: string
          created_by: string | null
          default_sections: NonNullable<Json>
          description: string | null
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          name: string
          slug: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          default_sections?: NonNullable<Json>
          description?: string | null
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name: string
          slug: string
          updated_at?: string
          version?: number
        }
        Update: {
          category?: string
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          default_sections?: NonNullable<Json>
          description?: string | null
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name?: string
          slug?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      calc_rate_table_rows: {
        Row: {
          context: NonNullable<Json>
          id: string
          label: string | null
          rate_key: string
          rate_table_id: string
          sort_order: number
          unit: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          context?: NonNullable<Json>
          id?: string
          label?: string | null
          rate_key: string
          rate_table_id: string
          sort_order?: number
          unit?: string | null
          value?: number
        }
        Update: {
          context?: NonNullable<Json>
          id?: string
          label?: string | null
          rate_key?: string
          rate_table_id?: string
          sort_order?: number
          unit?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "calc_rate_table_rows_rate_table_id_fkey"
            columns: ["rate_table_id"]
            isOneToOne: false
            referencedRelation: "calc_rate_tables"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_rate_tables: {
        Row: {
          company_id: string | null
          created_at: string
          id: string
          is_active: boolean
          name: string
          package_id: string | null
          updated_at: string
          valid_from: string | null
          valid_to: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          package_id?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          version?: number
        }
        Update: {
          company_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          package_id?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "calc_rate_tables_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "calc_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_vendor_components: {
        Row: {
          created_at: string
          current_class: number | null
          element_key: string
          id: string
          is_active: boolean
          label: string
          metadata: NonNullable<Json>
          series_id: string
          unit: string
          updated_at: string
          vendor_part_number: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_class?: number | null
          element_key: string
          id?: string
          is_active?: boolean
          label: string
          metadata?: NonNullable<Json>
          series_id: string
          unit?: string
          updated_at?: string
          vendor_part_number?: string | null
        }
        Update: {
          created_at?: string
          current_class?: number | null
          element_key?: string
          id?: string
          is_active?: boolean
          label?: string
          metadata?: NonNullable<Json>
          series_id?: string
          unit?: string
          updated_at?: string
          vendor_part_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "calc_vendor_components_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "calc_vendor_series"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_vendor_series: {
        Row: {
          conductor_type: string | null
          created_at: string
          current_classes: number[]
          finish: string | null
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          name: string
          slug: string
          sort_order: number
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          conductor_type?: string | null
          created_at?: string
          current_classes?: number[]
          finish?: string | null
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
          vendor_id: string
        }
        Update: {
          conductor_type?: string | null
          created_at?: string
          current_classes?: number[]
          finish?: string | null
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calc_vendor_series_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "calc_vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      calc_vendors: {
        Row: {
          category: string
          company_id: string | null
          created_at: string
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          company_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          company_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      calculation_items: {
        Row: {
          calculation_id: string
          created_at: string
          description: string | null
          id: string
          quantity: number
          suggested_by_ai: boolean | null
          title: string
          total_price: number
          type: Database["public"]["Enums"]["calculation_item_type"]
          unit: string | null
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          calculation_id: string
          created_at?: string
          description?: string | null
          id?: string
          quantity?: number
          suggested_by_ai?: boolean | null
          title: string
          total_price?: number
          type: Database["public"]["Enums"]["calculation_item_type"]
          unit?: string | null
          unit_price?: number
        }
        Update: {
          calculation_id?: string
          created_at?: string
          description?: string | null
          id?: string
          quantity?: number
          suggested_by_ai?: boolean | null
          title?: string
          total_price?: number
          type?: Database["public"]["Enums"]["calculation_item_type"]
          unit?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "calculation_items_calculation_id_fkey"
            columns: ["calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
        ]
      }
      calculation_lines: {
        Row: {
          adjusted_hours: number
          calculation_id: string
          cost_amount: number
          created_at: string
          description: string
          id: string
          is_internal_only: boolean
          is_locked: boolean
          is_overridden: boolean
          line_key: string | null
          metadata: NonNullable<Json>
          norm_hours: number
          qty: number
          sales_amount: number
          sort_order: number
          source_ref: string | null
          source_type: string
          unit: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          adjusted_hours?: number
          calculation_id: string
          cost_amount?: number
          created_at?: string
          description: string
          id?: string
          is_internal_only?: boolean
          is_locked?: boolean
          is_overridden?: boolean
          line_key?: string | null
          metadata?: NonNullable<Json>
          norm_hours?: number
          qty?: number
          sales_amount?: number
          sort_order?: number
          source_ref?: string | null
          source_type?: string
          unit?: string | null
          updated_at?: string
        }
        Update: {
          adjusted_hours?: number
          calculation_id?: string
          cost_amount?: number
          created_at?: string
          description?: string
          id?: string
          is_internal_only?: boolean
          is_locked?: boolean
          is_overridden?: boolean
          line_key?: string | null
          metadata?: NonNullable<Json>
          norm_hours?: number
          qty?: number
          sales_amount?: number
          sort_order?: number
          source_ref?: string | null
          source_type?: string
          unit?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calculation_lines_calculation_id_fkey"
            columns: ["calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
        ]
      }
      calculations: {
        Row: {
          ai_analysis: Json | null
          attachments: Json | null
          case_id: string | null
          case_sort_order: number | null
          case_system_key: string | null
          commercial_case_id: string | null
          company_id: string | null
          contact_person_id: string | null
          created_at: string
          created_by: string
          customer_account_id: string | null
          customer_email: string | null
          customer_id: string | null
          customer_name: string
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          description: string | null
          external_tripletex_number: string | null
          id: string
          input_snapshot: NonNullable<Json>
          last_activity_at: string | null
          lead_id: string | null
          next_step: string | null
          next_step_at: string | null
          norm_table_id: string | null
          package_id: string | null
          parent_offer_id: string | null
          project_title: string
          rate_table_id: string | null
          responsible_user_id: string | null
          show_discount_in_offer: boolean
          source_case_id: string | null
          source_case_item_id: string | null
          source_kind: string | null
          status: Database["public"]["Enums"]["calculation_status"]
          total_labor: number | null
          total_material: number | null
          total_price: number | null
          totals_snapshot: NonNullable<Json>
          updated_at: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          ai_analysis?: Json | null
          attachments?: Json | null
          case_id?: string | null
          case_sort_order?: number | null
          case_system_key?: string | null
          commercial_case_id?: string | null
          company_id?: string | null
          contact_person_id?: string | null
          created_at?: string
          created_by: string
          customer_account_id?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_name: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          external_tripletex_number?: string | null
          id?: string
          input_snapshot?: NonNullable<Json>
          last_activity_at?: string | null
          lead_id?: string | null
          next_step?: string | null
          next_step_at?: string | null
          norm_table_id?: string | null
          package_id?: string | null
          parent_offer_id?: string | null
          project_title: string
          rate_table_id?: string | null
          responsible_user_id?: string | null
          show_discount_in_offer?: boolean
          source_case_id?: string | null
          source_case_item_id?: string | null
          source_kind?: string | null
          status?: Database["public"]["Enums"]["calculation_status"]
          total_labor?: number | null
          total_material?: number | null
          total_price?: number | null
          totals_snapshot?: NonNullable<Json>
          updated_at?: string
          version_number?: number
        }
        Update: {
          ai_analysis?: Json | null
          attachments?: Json | null
          case_id?: string | null
          case_sort_order?: number | null
          case_system_key?: string | null
          commercial_case_id?: string | null
          company_id?: string | null
          contact_person_id?: string | null
          created_at?: string
          created_by?: string
          customer_account_id?: string | null
          customer_email?: string | null
          customer_id?: string | null
          customer_name?: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          external_tripletex_number?: string | null
          id?: string
          input_snapshot?: NonNullable<Json>
          last_activity_at?: string | null
          lead_id?: string | null
          next_step?: string | null
          next_step_at?: string | null
          norm_table_id?: string | null
          package_id?: string | null
          parent_offer_id?: string | null
          project_title?: string
          rate_table_id?: string | null
          responsible_user_id?: string | null
          show_discount_in_offer?: boolean
          source_case_id?: string | null
          source_case_item_id?: string | null
          source_kind?: string | null
          status?: Database["public"]["Enums"]["calculation_status"]
          total_labor?: number | null
          total_material?: number | null
          total_price?: number | null
          totals_snapshot?: NonNullable<Json>
          updated_at?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "calculations_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "calc_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_commercial_case_id_fkey"
            columns: ["commercial_case_id"]
            isOneToOne: false
            referencedRelation: "commercial_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_contact_person_id_fkey"
            columns: ["contact_person_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_norm_table_id_fkey"
            columns: ["norm_table_id"]
            isOneToOne: false
            referencedRelation: "calc_norm_tables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "calc_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_parent_offer_id_fkey"
            columns: ["parent_offer_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_rate_table_id_fkey"
            columns: ["rate_table_id"]
            isOneToOne: false
            referencedRelation: "calc_rate_tables"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_source_case_id_fkey"
            columns: ["source_case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calculations_source_case_item_id_fkey"
            columns: ["source_case_item_id"]
            isOneToOne: false
            referencedRelation: "case_items"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_delete_retry_queue: {
        Row: {
          attempts: number
          candidate_event_ids: NonNullable<Json>
          created_at: string
          end_at: string | null
          event_id: string
          event_technician_id: string | null
          id: string
          last_attempt_at: string | null
          last_error: string | null
          mailbox: string | null
          next_attempt_at: string
          resolved_at: string | null
          start_at: string | null
          status: string
          technician_id: string
          technician_name: string | null
          technician_user_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          candidate_event_ids?: NonNullable<Json>
          created_at?: string
          end_at?: string | null
          event_id: string
          event_technician_id?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          mailbox?: string | null
          next_attempt_at?: string
          resolved_at?: string | null
          start_at?: string | null
          status?: string
          technician_id: string
          technician_name?: string | null
          technician_user_id?: string | null
          updated_at?: string
        }
        Update: {
          attempts?: number
          candidate_event_ids?: NonNullable<Json>
          created_at?: string
          end_at?: string | null
          event_id?: string
          event_technician_id?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          mailbox?: string | null
          next_attempt_at?: string
          resolved_at?: string | null
          start_at?: string | null
          status?: string
          technician_id?: string
          technician_name?: string | null
          technician_user_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_delete_retry_queue_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_delete_retry_queue_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      case_items: {
        Row: {
          attachments_meta: Json | null
          body_html: string | null
          body_preview: string | null
          body_text: string | null
          case_id: string
          cc_emails: string[] | null
          company_id: string
          conversation_id: string | null
          created_at: string
          created_by: string | null
          external_id: string | null
          from_email: string | null
          from_name: string | null
          id: string
          in_reply_to: string | null
          internet_message_id: string | null
          is_read: boolean
          mention_parse_version: number
          mentioned_emails: string[]
          mentioned_user_ids: string[]
          received_at: string | null
          references_header: string | null
          sent_at: string | null
          subject: string | null
          subject_normalized: string | null
          to_emails: string[] | null
          type: string
        }
        ComputedFields: never
        Insert: {
          attachments_meta?: Json | null
          body_html?: string | null
          body_preview?: string | null
          body_text?: string | null
          case_id: string
          cc_emails?: string[] | null
          company_id: string
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          external_id?: string | null
          from_email?: string | null
          from_name?: string | null
          id?: string
          in_reply_to?: string | null
          internet_message_id?: string | null
          is_read?: boolean
          mention_parse_version?: number
          mentioned_emails?: string[]
          mentioned_user_ids?: string[]
          received_at?: string | null
          references_header?: string | null
          sent_at?: string | null
          subject?: string | null
          subject_normalized?: string | null
          to_emails?: string[] | null
          type?: string
        }
        Update: {
          attachments_meta?: Json | null
          body_html?: string | null
          body_preview?: string | null
          body_text?: string | null
          case_id?: string
          cc_emails?: string[] | null
          company_id?: string
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          external_id?: string | null
          from_email?: string | null
          from_name?: string | null
          id?: string
          in_reply_to?: string | null
          internet_message_id?: string | null
          is_read?: boolean
          mention_parse_version?: number
          mentioned_emails?: string[]
          mentioned_user_ids?: string[]
          received_at?: string | null
          references_header?: string | null
          sent_at?: string | null
          subject?: string | null
          subject_normalized?: string | null
          to_emails?: string[] | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "case_items_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "case_items_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      case_routing_rules: {
        Row: {
          ai_category_in: string[] | null
          body_contains: string | null
          company_id: string
          created_at: string
          from_contains: string | null
          id: string
          is_enabled: boolean
          mailbox_address: string | null
          name: string
          next_action_set:
            | Database["public"]["Enums"]["case_next_action"]
            | null
          owner_user_id_set: string | null
          priority_set: Database["public"]["Enums"]["case_priority"] | null
          scope_set: Database["public"]["Enums"]["case_scope"] | null
          status_set: Database["public"]["Enums"]["case_status"] | null
          subject_contains: string | null
        }
        ComputedFields: never
        Insert: {
          ai_category_in?: string[] | null
          body_contains?: string | null
          company_id: string
          created_at?: string
          from_contains?: string | null
          id?: string
          is_enabled?: boolean
          mailbox_address?: string | null
          name: string
          next_action_set?:
            | Database["public"]["Enums"]["case_next_action"]
            | null
          owner_user_id_set?: string | null
          priority_set?: Database["public"]["Enums"]["case_priority"] | null
          scope_set?: Database["public"]["Enums"]["case_scope"] | null
          status_set?: Database["public"]["Enums"]["case_status"] | null
          subject_contains?: string | null
        }
        Update: {
          ai_category_in?: string[] | null
          body_contains?: string | null
          company_id?: string
          created_at?: string
          from_contains?: string | null
          id?: string
          is_enabled?: boolean
          mailbox_address?: string | null
          name?: string
          next_action_set?:
            | Database["public"]["Enums"]["case_next_action"]
            | null
          owner_user_id_set?: string | null
          priority_set?: Database["public"]["Enums"]["case_priority"] | null
          scope_set?: Database["public"]["Enums"]["case_scope"] | null
          status_set?: Database["public"]["Enums"]["case_status"] | null
          subject_contains?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "case_routing_rules_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      cases: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          assigned_at: string | null
          assigned_to_user_id: string | null
          case_number: string
          company_id: string
          created_at: string
          customer_id: string | null
          deleted_at: string | null
          deleted_by: string | null
          due_at: string | null
          id: string
          last_activity_at: string | null
          last_activity_by_user_id: string | null
          lead_id: string | null
          linked_lead_id: string | null
          linked_offer_id: string | null
          linked_order_submission_id: string | null
          linked_project_id: string | null
          linked_work_order_id: string | null
          mailbox_address: string | null
          next_action: Database["public"]["Enums"]["case_next_action"]
          offer_id: string | null
          owner_user_id: string | null
          participant_user_ids: string[] | null
          priority: Database["public"]["Enums"]["case_priority"]
          project_id: string | null
          resolution_type: string | null
          scope: Database["public"]["Enums"]["case_scope"]
          service_job_id: string | null
          source_order_form_id: string | null
          status: Database["public"]["Enums"]["case_status"]
          thread_id: string | null
          title: string
          updated_at: string
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          assigned_at?: string | null
          assigned_to_user_id?: string | null
          case_number?: string
          company_id: string
          created_at?: string
          customer_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          due_at?: string | null
          id?: string
          last_activity_at?: string | null
          last_activity_by_user_id?: string | null
          lead_id?: string | null
          linked_lead_id?: string | null
          linked_offer_id?: string | null
          linked_order_submission_id?: string | null
          linked_project_id?: string | null
          linked_work_order_id?: string | null
          mailbox_address?: string | null
          next_action?: Database["public"]["Enums"]["case_next_action"]
          offer_id?: string | null
          owner_user_id?: string | null
          participant_user_ids?: string[] | null
          priority?: Database["public"]["Enums"]["case_priority"]
          project_id?: string | null
          resolution_type?: string | null
          scope?: Database["public"]["Enums"]["case_scope"]
          service_job_id?: string | null
          source_order_form_id?: string | null
          status?: Database["public"]["Enums"]["case_status"]
          thread_id?: string | null
          title?: string
          updated_at?: string
          work_order_id?: string | null
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          assigned_at?: string | null
          assigned_to_user_id?: string | null
          case_number?: string
          company_id?: string
          created_at?: string
          customer_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          due_at?: string | null
          id?: string
          last_activity_at?: string | null
          last_activity_by_user_id?: string | null
          lead_id?: string | null
          linked_lead_id?: string | null
          linked_offer_id?: string | null
          linked_order_submission_id?: string | null
          linked_project_id?: string | null
          linked_work_order_id?: string | null
          mailbox_address?: string | null
          next_action?: Database["public"]["Enums"]["case_next_action"]
          offer_id?: string | null
          owner_user_id?: string | null
          participant_user_ids?: string[] | null
          priority?: Database["public"]["Enums"]["case_priority"]
          project_id?: string | null
          resolution_type?: string | null
          scope?: Database["public"]["Enums"]["case_scope"]
          service_job_id?: string | null
          source_order_form_id?: string | null
          status?: Database["public"]["Enums"]["case_status"]
          thread_id?: string | null
          title?: string
          updated_at?: string
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cases_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_linked_lead_id_fkey"
            columns: ["linked_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_linked_offer_id_fkey"
            columns: ["linked_offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_linked_order_submission_id_fkey"
            columns: ["linked_order_submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_linked_project_id_fkey"
            columns: ["linked_project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_linked_work_order_id_fkey"
            columns: ["linked_work_order_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_service_job_id_fkey"
            columns: ["service_job_id"]
            isOneToOne: false
            referencedRelation: "service_jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_source_order_form_id_fkey"
            columns: ["source_order_form_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      central_calendar_activations: {
        Row: {
          activated_by: string
          company_id: string
          confirmation: NonNullable<Json>
          created_at: string
          effective_from: string
          id: string
          mailbox: string | null
          revoked_at: string | null
          revoked_by: string | null
          scope: string
          technician_id: string | null
        }
        ComputedFields: never
        Insert: {
          activated_by: string
          company_id: string
          confirmation?: NonNullable<Json>
          created_at?: string
          effective_from?: string
          id?: string
          mailbox?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          scope: string
          technician_id?: string | null
        }
        Update: {
          activated_by?: string
          company_id?: string
          confirmation?: NonNullable<Json>
          created_at?: string
          effective_from?: string
          id?: string
          mailbox?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          scope?: string
          technician_id?: string | null
        }
        Relationships: []
      }
      central_calendar_conflict_reviews: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          company_id: string
          detected_at: string
          event_id: string
          id: string
          mailbox: string
          signature: string
          summary: NonNullable<Json>
          technician_id: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          company_id: string
          detected_at?: string
          event_id: string
          id?: string
          mailbox: string
          signature: string
          summary?: NonNullable<Json>
          technician_id: string
          work_date: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          company_id?: string
          detected_at?: string
          event_id?: string
          id?: string
          mailbox?: string
          signature?: string
          summary?: NonNullable<Json>
          technician_id?: string
          work_date?: string
        }
        Relationships: []
      }
      commercial_cases: {
        Row: {
          case_number: string | null
          company_id: string
          contact_person_id: string | null
          created_at: string
          created_by: string | null
          customer_account_id: string | null
          customer_id: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          description: string | null
          expected_close_date: string | null
          id: string
          lost_at: string | null
          lost_reason: string | null
          next_step: string | null
          next_step_due_at: string | null
          owner_user_id: string | null
          phase: string
          probability_pct: number | null
          source: string | null
          source_ref: string | null
          tags: string[] | null
          title: string
          updated_at: string
          value_estimate: number | null
          won_at: string | null
        }
        ComputedFields: never
        Insert: {
          case_number?: string | null
          company_id: string
          contact_person_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_account_id?: string | null
          customer_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          expected_close_date?: string | null
          id?: string
          lost_at?: string | null
          lost_reason?: string | null
          next_step?: string | null
          next_step_due_at?: string | null
          owner_user_id?: string | null
          phase?: string
          probability_pct?: number | null
          source?: string | null
          source_ref?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          value_estimate?: number | null
          won_at?: string | null
        }
        Update: {
          case_number?: string | null
          company_id?: string
          contact_person_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_account_id?: string | null
          customer_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          expected_close_date?: string | null
          id?: string
          lost_at?: string | null
          lost_reason?: string | null
          next_step?: string | null
          next_step_due_at?: string | null
          owner_user_id?: string | null
          phase?: string
          probability_pct?: number | null
          source?: string | null
          source_ref?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          value_estimate?: number | null
          won_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "commercial_cases_contact_person_id_fkey"
            columns: ["contact_person_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_cases_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commercial_cases_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      communication_logs: {
        Row: {
          bcc_recipients: Json | null
          body_preview: string | null
          cc_recipients: Json | null
          conversation_id: string | null
          created_at: string
          created_by: string
          direction: string
          entity_id: string
          entity_type: string
          graph_message_id: string | null
          id: string
          internet_message_id: string | null
          is_orphan: boolean
          last_error: Json | null
          last_operation_at: string | null
          last_operation_id: string | null
          mode: string
          orphan_detected_at: string | null
          orphan_reason: string | null
          outlook_weblink: string | null
          ref_code: string | null
          send_hash: string | null
          subject: string
          to_recipients: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bcc_recipients?: Json | null
          body_preview?: string | null
          cc_recipients?: Json | null
          conversation_id?: string | null
          created_at?: string
          created_by: string
          direction?: string
          entity_id: string
          entity_type: string
          graph_message_id?: string | null
          id?: string
          internet_message_id?: string | null
          is_orphan?: boolean
          last_error?: Json | null
          last_operation_at?: string | null
          last_operation_id?: string | null
          mode?: string
          orphan_detected_at?: string | null
          orphan_reason?: string | null
          outlook_weblink?: string | null
          ref_code?: string | null
          send_hash?: string | null
          subject?: string
          to_recipients?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          bcc_recipients?: Json | null
          body_preview?: string | null
          cc_recipients?: Json | null
          conversation_id?: string | null
          created_at?: string
          created_by?: string
          direction?: string
          entity_id?: string
          entity_type?: string
          graph_message_id?: string | null
          id?: string
          internet_message_id?: string | null
          is_orphan?: boolean
          last_error?: Json | null
          last_operation_at?: string | null
          last_operation_id?: string | null
          mode?: string
          orphan_detected_at?: string | null
          orphan_reason?: string | null
          outlook_weblink?: string | null
          ref_code?: string | null
          send_hash?: string | null
          subject?: string
          to_recipients?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      company_admin_assignments: {
        Row: {
          auth_user_id: string
          company_id: string
          created_at: string
          granted_by: string | null
          id: string
          reason: string | null
          revoked_at: string | null
        }
        ComputedFields: never
        Insert: {
          auth_user_id: string
          company_id: string
          created_at?: string
          granted_by?: string | null
          id?: string
          reason?: string | null
          revoked_at?: string | null
        }
        Update: {
          auth_user_id?: string
          company_id?: string
          created_at?: string
          granted_by?: string | null
          id?: string
          reason?: string | null
          revoked_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_admin_assignments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_module_access: {
        Row: {
          company_id: string
          granted_at: string
          granted_by: string | null
          id: string
          level: string
          module: string
          reason: string | null
          revoked_at: string | null
          revoked_by: string | null
          updated_at: string
          user_id: string
          valid_from: string | null
          valid_to: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          level: string
          module: string
          reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
          user_id: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Update: {
          company_id?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          level?: string
          module?: string
          reason?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          updated_at?: string
          user_id?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "company_module_access_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_reminder_settings: {
        Row: {
          company_id: string
          created_at: string
          enabled: boolean
          escalation_delay_minutes: number
          id: string
          max_reminders: number
          notify_manager: boolean
          reminder_1_minutes: number
          reminder_2_minutes: number
          reminder_3_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          enabled?: boolean
          escalation_delay_minutes?: number
          id?: string
          max_reminders?: number
          notify_manager?: boolean
          reminder_1_minutes?: number
          reminder_2_minutes?: number
          reminder_3_minutes?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          enabled?: boolean
          escalation_delay_minutes?: number
          id?: string
          max_reminders?: number
          notify_manager?: boolean
          reminder_1_minutes?: number
          reminder_2_minutes?: number
          reminder_3_minutes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_reminder_settings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_settings: {
        Row: {
          address: string | null
          bank_account: string | null
          city: string | null
          company_name: string
          country: string | null
          created_at: string
          default_offer_conditions: string | null
          default_offer_footer: string | null
          default_offer_valid_days: number | null
          default_payment_terms: string | null
          email: string | null
          iban: string | null
          id: string
          logo_url: string | null
          org_number: string | null
          phone: string | null
          postal_code: string | null
          primary_color: string | null
          secondary_color: string | null
          sharepoint_base_path: string | null
          sharepoint_drive_id: string | null
          sharepoint_site_id: string | null
          swift: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          bank_account?: string | null
          city?: string | null
          company_name?: string
          country?: string | null
          created_at?: string
          default_offer_conditions?: string | null
          default_offer_footer?: string | null
          default_offer_valid_days?: number | null
          default_payment_terms?: string | null
          email?: string | null
          iban?: string | null
          id?: string
          logo_url?: string | null
          org_number?: string | null
          phone?: string | null
          postal_code?: string | null
          primary_color?: string | null
          secondary_color?: string | null
          sharepoint_base_path?: string | null
          sharepoint_drive_id?: string | null
          sharepoint_site_id?: string | null
          swift?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          bank_account?: string | null
          city?: string | null
          company_name?: string
          country?: string | null
          created_at?: string
          default_offer_conditions?: string | null
          default_offer_footer?: string | null
          default_offer_valid_days?: number | null
          default_payment_terms?: string | null
          email?: string | null
          iban?: string | null
          id?: string
          logo_url?: string | null
          org_number?: string | null
          phone?: string | null
          postal_code?: string | null
          primary_color?: string | null
          secondary_color?: string | null
          sharepoint_base_path?: string | null
          sharepoint_drive_id?: string | null
          sharepoint_site_id?: string | null
          swift?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      compliance_audits: {
        Row: {
          areas: string[]
          audit_type: string
          checkpoints: NonNullable<Json>
          company_id: string
          completed_at: string | null
          completed_by: string | null
          conclusion: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          deviations: string | null
          findings: string | null
          id: string
          improvements: string | null
          participants: string[]
          performed_at: string | null
          planned_date: string | null
          report_document_id: string | null
          report_markdown: string | null
          responsible_person_id: string | null
          source_finding_id: string | null
          source_inspection_id: string | null
          status: string
          system_snapshot: Json | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          areas?: string[]
          audit_type?: string
          checkpoints?: NonNullable<Json>
          company_id: string
          completed_at?: string | null
          completed_by?: string | null
          conclusion?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          deviations?: string | null
          findings?: string | null
          id?: string
          improvements?: string | null
          participants?: string[]
          performed_at?: string | null
          planned_date?: string | null
          report_document_id?: string | null
          report_markdown?: string | null
          responsible_person_id?: string | null
          source_finding_id?: string | null
          source_inspection_id?: string | null
          status?: string
          system_snapshot?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          areas?: string[]
          audit_type?: string
          checkpoints?: NonNullable<Json>
          company_id?: string
          completed_at?: string | null
          completed_by?: string | null
          conclusion?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          deviations?: string | null
          findings?: string | null
          id?: string
          improvements?: string | null
          participants?: string[]
          performed_at?: string | null
          planned_date?: string | null
          report_document_id?: string | null
          report_markdown?: string | null
          responsible_person_id?: string | null
          source_finding_id?: string | null
          source_inspection_id?: string | null
          status?: string
          system_snapshot?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_audits_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_audits_report_document_id_fkey"
            columns: ["report_document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_audits_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_audits_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_audits_source_finding_id_fkey"
            columns: ["source_finding_id"]
            isOneToOne: false
            referencedRelation: "compliance_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_audits_source_inspection_id_fkey"
            columns: ["source_inspection_id"]
            isOneToOne: false
            referencedRelation: "compliance_inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_competence_requirements: {
        Row: {
          active: boolean
          company_id: string
          competence_type_id: string
          created_at: string
          created_by: string | null
          description: string | null
          document_required: boolean
          id: string
          reason: string | null
          required: boolean
          scope_id: string | null
          scope_type: string
          updated_at: string
          valid_from: string | null
          valid_to: string | null
          validity_months: number | null
          warning_days: number | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          company_id: string
          competence_type_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          document_required?: boolean
          id?: string
          reason?: string | null
          required?: boolean
          scope_id?: string | null
          scope_type: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          validity_months?: number | null
          warning_days?: number | null
        }
        Update: {
          active?: boolean
          company_id?: string
          competence_type_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          document_required?: boolean
          id?: string
          reason?: string | null
          required?: boolean
          scope_id?: string | null
          scope_type?: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
          validity_months?: number | null
          warning_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_competence_requirements_competence_type_id_fkey"
            columns: ["competence_type_id"]
            isOneToOne: false
            referencedRelation: "compliance_competence_types"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_competence_types: {
        Row: {
          category: string
          company_id: string
          created_at: string
          created_by: string | null
          default_validity_months: number | null
          description: string | null
          id: string
          is_active: boolean
          key: string
          name: string
          required_for_all: boolean
          requires_document: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          company_id: string
          created_at?: string
          created_by?: string | null
          default_validity_months?: number | null
          description?: string | null
          id?: string
          is_active?: boolean
          key: string
          name: string
          required_for_all?: boolean
          requires_document?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category?: string
          company_id?: string
          created_at?: string
          created_by?: string | null
          default_validity_months?: number | null
          description?: string | null
          id?: string
          is_active?: boolean
          key?: string
          name?: string
          required_for_all?: boolean
          requires_document?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_competence_types_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_competences: {
        Row: {
          comment: string | null
          company_id: string
          competence_type_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          document_id: string | null
          expires_at: string | null
          id: string
          issued_at: string | null
          issuer: string | null
          person_id: string
          reference_number: string | null
          type_label: string | null
          updated_at: string
          valid_from: string | null
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          company_id: string
          competence_type_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          document_id?: string | null
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          issuer?: string | null
          person_id: string
          reference_number?: string | null
          type_label?: string | null
          updated_at?: string
          valid_from?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          comment?: string | null
          company_id?: string
          competence_type_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          document_id?: string | null
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          issuer?: string | null
          person_id?: string
          reference_number?: string | null
          type_label?: string | null
          updated_at?: string
          valid_from?: string | null
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_competences_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_competences_competence_type_id_fkey"
            columns: ["competence_type_id"]
            isOneToOne: false
            referencedRelation: "compliance_competence_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_competences_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_competences_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_competences_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_correspondence: {
        Row: {
          company_id: string
          contact_name: string | null
          created_at: string
          created_by: string | null
          direction: string
          document_id: string | null
          id: string
          inspection_id: string
          notes: string | null
          occurred_at: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          direction?: string
          document_id?: string | null
          id?: string
          inspection_id: string
          notes?: string | null
          occurred_at?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          direction?: string
          document_id?: string | null
          id?: string
          inspection_id?: string
          notes?: string | null
          occurred_at?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_correspondence_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_correspondence_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_correspondence_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "compliance_inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_finding_evidence: {
        Row: {
          company_id: string
          competence_type_id: string | null
          created_at: string
          created_by: string | null
          document_id: string | null
          finding_id: string | null
          id: string
          inspection_id: string
          label: string | null
          note: string | null
          ref_id: string | null
          source_kind: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          competence_type_id?: string | null
          created_at?: string
          created_by?: string | null
          document_id?: string | null
          finding_id?: string | null
          id?: string
          inspection_id: string
          label?: string | null
          note?: string | null
          ref_id?: string | null
          source_kind: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          competence_type_id?: string | null
          created_at?: string
          created_by?: string | null
          document_id?: string | null
          finding_id?: string | null
          id?: string
          inspection_id?: string
          label?: string | null
          note?: string | null
          ref_id?: string | null
          source_kind?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_finding_evidence_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_finding_evidence_competence_type_id_fkey"
            columns: ["competence_type_id"]
            isOneToOne: false
            referencedRelation: "compliance_competence_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_finding_evidence_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_finding_evidence_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "compliance_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_finding_evidence_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "compliance_inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_finding_regulations: {
        Row: {
          clause: string | null
          company_id: string
          created_at: string
          created_by: string | null
          finding_id: string
          id: string
          note: string | null
          regulation_id: string | null
        }
        ComputedFields: never
        Insert: {
          clause?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          finding_id: string
          id?: string
          note?: string | null
          regulation_id?: string | null
        }
        Update: {
          clause?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          finding_id?: string
          id?: string
          note?: string | null
          regulation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_finding_regulations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_finding_regulations_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "compliance_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_finding_regulations_regulation_id_fkey"
            columns: ["regulation_id"]
            isOneToOne: false
            referencedRelation: "compliance_regulations"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_findings: {
        Row: {
          ai_suggestion_state: NonNullable<Json>
          ai_suggestions: NonNullable<Json>
          authority_comment: string | null
          authority_requirement: string | null
          company_id: string
          condition_corrected_at: string | null
          condition_corrected_by: string | null
          created_at: string
          created_by: string | null
          deadline: string | null
          deleted_at: string | null
          deleted_by: string | null
          documentation_complete_at: string | null
          documentation_complete_by: string | null
          documentation_status: string
          finding_number: number
          finding_type: string
          id: string
          inspection_id: string
          internal_assessment: string | null
          internal_category: string | null
          internal_deadline: string | null
          internal_notes: string | null
          legal_basis_text: string | null
          match_keywords: string[]
          original_text: string | null
          priority: string
          proposed_solution: string | null
          report_reference: string | null
          response_approved_at: string | null
          response_approved_by: string | null
          response_text: string | null
          responsible_person_id: string | null
          responsible_role_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_suggestion_state?: NonNullable<Json>
          ai_suggestions?: NonNullable<Json>
          authority_comment?: string | null
          authority_requirement?: string | null
          company_id: string
          condition_corrected_at?: string | null
          condition_corrected_by?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          documentation_complete_at?: string | null
          documentation_complete_by?: string | null
          documentation_status?: string
          finding_number?: number
          finding_type?: string
          id?: string
          inspection_id: string
          internal_assessment?: string | null
          internal_category?: string | null
          internal_deadline?: string | null
          internal_notes?: string | null
          legal_basis_text?: string | null
          match_keywords?: string[]
          original_text?: string | null
          priority?: string
          proposed_solution?: string | null
          report_reference?: string | null
          response_approved_at?: string | null
          response_approved_by?: string | null
          response_text?: string | null
          responsible_person_id?: string | null
          responsible_role_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          ai_suggestion_state?: NonNullable<Json>
          ai_suggestions?: NonNullable<Json>
          authority_comment?: string | null
          authority_requirement?: string | null
          company_id?: string
          condition_corrected_at?: string | null
          condition_corrected_by?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          documentation_complete_at?: string | null
          documentation_complete_by?: string | null
          documentation_status?: string
          finding_number?: number
          finding_type?: string
          id?: string
          inspection_id?: string
          internal_assessment?: string | null
          internal_category?: string | null
          internal_deadline?: string | null
          internal_notes?: string | null
          legal_basis_text?: string | null
          match_keywords?: string[]
          original_text?: string | null
          priority?: string
          proposed_solution?: string | null
          report_reference?: string | null
          response_approved_at?: string | null
          response_approved_by?: string | null
          response_text?: string | null
          responsible_person_id?: string | null
          responsible_role_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_findings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_findings_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "compliance_inspections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_findings_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_findings_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_findings_responsible_role_id_fkey"
            columns: ["responsible_role_id"]
            isOneToOne: false
            referencedRelation: "compliance_org_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_inspection_events: {
        Row: {
          actor_user_id: string | null
          company_id: string
          created_at: string
          event_type: string
          finding_id: string | null
          id: string
          inspection_id: string
          payload: NonNullable<Json>
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          company_id: string
          created_at?: string
          event_type: string
          finding_id?: string | null
          id?: string
          inspection_id: string
          payload?: NonNullable<Json>
          summary?: string | null
        }
        Update: {
          actor_user_id?: string | null
          company_id?: string
          created_at?: string
          event_type?: string
          finding_id?: string | null
          id?: string
          inspection_id?: string
          payload?: NonNullable<Json>
          summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_inspection_events_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_inspection_events_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "compliance_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_inspection_events_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "compliance_inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_inspections: {
        Row: {
          authority_name: string | null
          case_number: string | null
          closed_at: string | null
          company_id: string
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          id: string
          inspection_date: string | null
          inspection_type: string
          response_deadline: string | null
          responsible_person_id: string | null
          status: string
          submitted_at: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          authority_name?: string | null
          case_number?: string | null
          closed_at?: string | null
          company_id: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          inspection_date?: string | null
          inspection_type?: string
          response_deadline?: string | null
          responsible_person_id?: string | null
          status?: string
          submitted_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          authority_name?: string | null
          case_number?: string | null
          closed_at?: string | null
          company_id?: string
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          inspection_date?: string | null
          inspection_type?: string
          response_deadline?: string | null
          responsible_person_id?: string | null
          status?: string
          submitted_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_inspections_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_inspections_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_inspections_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_job_roles: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          is_field_role: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          is_field_role?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          is_field_role?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      compliance_notification_queue: {
        Row: {
          channel: string
          company_id: string
          created_at: string
          entity_id: string
          entity_type: string
          error: string | null
          id: string
          payload: NonNullable<Json>
          recipient_email: string | null
          recipient_person_id: string | null
          sent_at: string | null
          status: string
          threshold_days: number | null
        }
        ComputedFields: never
        Insert: {
          channel?: string
          company_id: string
          created_at?: string
          entity_id: string
          entity_type: string
          error?: string | null
          id?: string
          payload?: NonNullable<Json>
          recipient_email?: string | null
          recipient_person_id?: string | null
          sent_at?: string | null
          status?: string
          threshold_days?: number | null
        }
        Update: {
          channel?: string
          company_id?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          error?: string | null
          id?: string
          payload?: NonNullable<Json>
          recipient_email?: string | null
          recipient_person_id?: string | null
          sent_at?: string | null
          status?: string
          threshold_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_notification_queue_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_notification_queue_recipient_person_id_fkey"
            columns: ["recipient_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_notification_queue_recipient_person_id_fkey"
            columns: ["recipient_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_org_roles: {
        Row: {
          additional_person_ids: string[]
          authority: string | null
          company_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          deputy_person_id: string | null
          id: string
          is_active: boolean
          person_id: string | null
          reports_to_id: string | null
          responsibilities: string | null
          role_type: string
          sort_order: number
          tasks: string | null
          template_id: string | null
          title: string
          updated_at: string
          valid_from: string | null
          valid_to: string | null
        }
        ComputedFields: never
        Insert: {
          additional_person_ids?: string[]
          authority?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          deputy_person_id?: string | null
          id?: string
          is_active?: boolean
          person_id?: string | null
          reports_to_id?: string | null
          responsibilities?: string | null
          role_type?: string
          sort_order?: number
          tasks?: string | null
          template_id?: string | null
          title: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Update: {
          additional_person_ids?: string[]
          authority?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          deputy_person_id?: string | null
          id?: string
          is_active?: boolean
          person_id?: string | null
          reports_to_id?: string | null
          responsibilities?: string | null
          role_type?: string
          sort_order?: number
          tasks?: string | null
          template_id?: string | null
          title?: string
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_org_roles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_org_roles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_org_roles_deputy_person_id_fkey"
            columns: ["deputy_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_org_roles_deputy_person_id_fkey"
            columns: ["deputy_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_org_roles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_org_roles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_org_roles_reports_to_id_fkey"
            columns: ["reports_to_id"]
            isOneToOne: false
            referencedRelation: "compliance_org_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_regulations: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          id: string
          last_reviewed_at: string | null
          name: string
          next_review_at: string | null
          notes: string | null
          reg_type: string
          relevance: string | null
          responsible_person_id: string | null
          responsible_role: string | null
          review_interval_months: number | null
          short_name: string | null
          source_url: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          last_reviewed_at?: string | null
          name: string
          next_review_at?: string | null
          notes?: string | null
          reg_type?: string
          relevance?: string | null
          responsible_person_id?: string | null
          responsible_role?: string | null
          review_interval_months?: number | null
          short_name?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          last_reviewed_at?: string | null
          name?: string
          next_review_at?: string | null
          notes?: string | null
          reg_type?: string
          relevance?: string | null
          responsible_person_id?: string | null
          responsible_role?: string | null
          review_interval_months?: number | null
          short_name?: string | null
          source_url?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_regulations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_regulations_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_regulations_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_requirement_assessments: {
        Row: {
          assessed_at: string
          assessed_by: string
          assessor_name: string
          client_request_id: string
          company_id: string
          competence_type_id: string
          decision: string
          employment_context: NonNullable<Json>
          id: string
          person_id: string
          reason: string
          requirement_id: string
          requirement_updated_at: string
          revoked_assessment_id: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          assessed_at?: string
          assessed_by: string
          assessor_name: string
          client_request_id: string
          company_id: string
          competence_type_id: string
          decision: string
          employment_context: NonNullable<Json>
          id?: string
          person_id: string
          reason: string
          requirement_id: string
          requirement_updated_at: string
          revoked_assessment_id?: string | null
          valid_until?: string | null
        }
        Update: {
          assessed_at?: string
          assessed_by?: string
          assessor_name?: string
          client_request_id?: string
          company_id?: string
          competence_type_id?: string
          decision?: string
          employment_context?: NonNullable<Json>
          id?: string
          person_id?: string
          reason?: string
          requirement_id?: string
          requirement_updated_at?: string
          revoked_assessment_id?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_requirement_assessments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_requirement_assessments_competence_type_id_fkey"
            columns: ["competence_type_id"]
            isOneToOne: false
            referencedRelation: "compliance_competence_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_requirement_assessments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_requirement_assessments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_requirement_assessments_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "compliance_competence_requirements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_requirement_assessments_revoked_assessment_id_fkey"
            columns: ["revoked_assessment_id"]
            isOneToOne: false
            referencedRelation: "compliance_requirement_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_response_package_attachments: {
        Row: {
          company_id: string
          created_at: string
          document_created_at: string | null
          document_id: string | null
          evidence_id: string | null
          export_name: string
          file_name: string | null
          file_path: string | null
          file_size: number | null
          finding_id: string | null
          id: string
          mime_type: string | null
          package_id: string
          sort_order: number
          source_kind: string | null
          source_label: string | null
          storage_bucket: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          document_created_at?: string | null
          document_id?: string | null
          evidence_id?: string | null
          export_name: string
          file_name?: string | null
          file_path?: string | null
          file_size?: number | null
          finding_id?: string | null
          id?: string
          mime_type?: string | null
          package_id: string
          sort_order?: number
          source_kind?: string | null
          source_label?: string | null
          storage_bucket?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          document_created_at?: string | null
          document_id?: string | null
          evidence_id?: string | null
          export_name?: string
          file_name?: string | null
          file_path?: string | null
          file_size?: number | null
          finding_id?: string | null
          id?: string
          mime_type?: string | null
          package_id?: string
          sort_order?: number
          source_kind?: string | null
          source_label?: string | null
          storage_bucket?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "compliance_response_package_attachments_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_response_package_attachments_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "compliance_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_response_package_attachments_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "compliance_response_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_response_package_findings: {
        Row: {
          actions_snapshot: NonNullable<Json>
          company_id: string
          created_at: string
          finding_id: string | null
          finding_number: number | null
          finding_title: string | null
          finding_type: string | null
          id: string
          original_text_snapshot: string | null
          package_id: string
          response_text_snapshot: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          actions_snapshot?: NonNullable<Json>
          company_id: string
          created_at?: string
          finding_id?: string | null
          finding_number?: number | null
          finding_title?: string | null
          finding_type?: string | null
          id?: string
          original_text_snapshot?: string | null
          package_id: string
          response_text_snapshot?: string | null
          sort_order?: number
        }
        Update: {
          actions_snapshot?: NonNullable<Json>
          company_id?: string
          created_at?: string
          finding_id?: string | null
          finding_number?: number | null
          finding_title?: string | null
          finding_type?: string | null
          id?: string
          original_text_snapshot?: string | null
          package_id?: string
          response_text_snapshot?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "compliance_response_package_findings_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "compliance_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_response_package_findings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "compliance_response_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_response_packages: {
        Row: {
          cc_emails: string[]
          closing_text: string | null
          company_id: string
          created_at: string
          created_by: string | null
          delivery_metadata: NonNullable<Json>
          email_body_snapshot: string | null
          exported_at: string | null
          id: string
          inspection_id: string
          intro_text: string | null
          manifest: NonNullable<Json>
          package_number: number
          recipient_email: string | null
          recipient_name: string | null
          send_error: string | null
          sent_at: string | null
          sent_by: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cc_emails?: string[]
          closing_text?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          delivery_metadata?: NonNullable<Json>
          email_body_snapshot?: string | null
          exported_at?: string | null
          id?: string
          inspection_id: string
          intro_text?: string | null
          manifest?: NonNullable<Json>
          package_number?: number
          recipient_email?: string | null
          recipient_name?: string | null
          send_error?: string | null
          sent_at?: string | null
          sent_by?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          cc_emails?: string[]
          closing_text?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          delivery_metadata?: NonNullable<Json>
          email_body_snapshot?: string | null
          exported_at?: string | null
          id?: string
          inspection_id?: string
          intro_text?: string | null
          manifest?: NonNullable<Json>
          package_number?: number
          recipient_email?: string | null
          recipient_name?: string | null
          send_error?: string | null
          sent_at?: string | null
          sent_by?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_response_packages_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "compliance_inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_responsibility_types: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          key: string
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          key: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          key?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_responsibility_types_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      compliance_role_templates: {
        Row: {
          authority: string | null
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          responsibilities: string | null
          role_type: string
          tasks: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          authority?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          responsibilities?: string | null
          role_type?: string
          tasks?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          authority?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          responsibilities?: string | null
          role_type?: string
          tasks?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "compliance_role_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      confirmation_learnings: {
        Row: {
          alias_hits: string[] | null
          company_id: string
          confirmed_at: string
          customer_hits: string[] | null
          expires_at: string
          id: string
          project_id: string
          signal_tokens: string[]
          source_block_id: string | null
          technician_id: string
        }
        ComputedFields: never
        Insert: {
          alias_hits?: string[] | null
          company_id: string
          confirmed_at?: string
          customer_hits?: string[] | null
          expires_at?: string
          id?: string
          project_id: string
          signal_tokens?: string[]
          source_block_id?: string | null
          technician_id: string
        }
        Update: {
          alias_hits?: string[] | null
          company_id?: string
          confirmed_at?: string
          customer_hits?: string[] | null
          expires_at?: string
          id?: string
          project_id?: string
          signal_tokens?: string[]
          source_block_id?: string | null
          technician_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "confirmation_learnings_source_block_id_fkey"
            columns: ["source_block_id"]
            isOneToOne: false
            referencedRelation: "schedule_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_alerts: {
        Row: {
          alert_type: string
          company_id: string
          contract_id: string
          created_at: string
          due_date: string | null
          id: string
          is_read: boolean | null
          job_id: string | null
          message: string
          severity: string
          target_user_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          company_id: string
          contract_id: string
          created_at?: string
          due_date?: string | null
          id?: string
          is_read?: boolean | null
          job_id?: string | null
          message: string
          severity: string
          target_user_id?: string | null
          title: string
        }
        Update: {
          alert_type?: string
          company_id?: string
          contract_id?: string
          created_at?: string
          due_date?: string | null
          id?: string
          is_read?: boolean | null
          job_id?: string | null
          message?: string
          severity?: string
          target_user_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_alerts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_alerts_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_alerts_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_cron_runs: {
        Row: {
          created_alerts_count: number
          dry_run: boolean
          error_code: string | null
          error_message: string | null
          id: string
          notified_users_count: number
          ran_at: string
          scanned_deadlines_count: number
          status: string
        }
        ComputedFields: never
        Insert: {
          created_alerts_count?: number
          dry_run?: boolean
          error_code?: string | null
          error_message?: string | null
          id?: string
          notified_users_count?: number
          ran_at?: string
          scanned_deadlines_count?: number
          status?: string
        }
        Update: {
          created_alerts_count?: number
          dry_run?: boolean
          error_code?: string | null
          error_message?: string | null
          id?: string
          notified_users_count?: number
          ran_at?: string
          scanned_deadlines_count?: number
          status?: string
        }
        Relationships: []
      }
      contract_deadlines: {
        Row: {
          company_id: string
          contract_id: string
          created_at: string
          due_date: string
          id: string
          job_id: string | null
          notify_days_before: number[] | null
          owner_user_id: string | null
          severity: string | null
          status: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          contract_id: string
          created_at?: string
          due_date: string
          id?: string
          job_id?: string | null
          notify_days_before?: number[] | null
          owner_user_id?: string | null
          severity?: string | null
          status?: string | null
          title: string
          type: string
        }
        Update: {
          company_id?: string
          contract_id?: string
          created_at?: string
          due_date?: string
          id?: string
          job_id?: string | null
          notify_days_before?: number[] | null
          owner_user_id?: string | null
          severity?: string | null
          status?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_deadlines_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_deadlines_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_deadlines_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_documents: {
        Row: {
          company_id: string
          contract_id: string
          file_name: string
          file_path: string
          id: string
          is_primary: boolean | null
          mime_type: string
          uploaded_at: string
          uploaded_by: string | null
          version: number | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          contract_id: string
          file_name: string
          file_path: string
          id?: string
          is_primary?: boolean | null
          mime_type: string
          uploaded_at?: string
          uploaded_by?: string | null
          version?: number | null
        }
        Update: {
          company_id?: string
          contract_id?: string
          file_name?: string
          file_path?: string
          id?: string
          is_primary?: boolean | null
          mime_type?: string
          uploaded_at?: string
          uploaded_by?: string | null
          version?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_documents_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_documents_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_watch_audit: {
        Row: {
          action: string
          actor: string | null
          at: string
          details: NonNullable<Json>
          id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          at?: string
          details?: NonNullable<Json>
          id?: string
        }
        Update: {
          action?: string
          actor?: string | null
          at?: string
          details?: NonNullable<Json>
          id?: string
        }
        Relationships: []
      }
      contract_watch_commitments: {
        Row: {
          action_status: string | null
          company_id: string
          confidence: number
          confidence_class: string
          conversation_id: string | null
          counterparty_domain: string | null
          coverage: string | null
          coverage_detail: Json | null
          created_at: string
          customer_account_id: string | null
          customer_id: string | null
          date_certain: boolean
          dedupe_key: string
          excerpt: string | null
          history: NonNullable<Json>
          id: string
          internet_message_id: string | null
          is_test: boolean
          kind: string | null
          link_suggestions: Json | null
          mailbox: string
          message_hash: string | null
          pilot_version: number
          promised_date: string | null
          promised_time: string | null
          related_refs: Json | null
          scan_run_id: string | null
          source_folder: string | null
          source_sent_at: string | null
          status: string
          task_summary: string | null
          uncertainty: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          action_status?: string | null
          company_id: string
          confidence?: number
          confidence_class?: string
          conversation_id?: string | null
          counterparty_domain?: string | null
          coverage?: string | null
          coverage_detail?: Json | null
          created_at?: string
          customer_account_id?: string | null
          customer_id?: string | null
          date_certain?: boolean
          dedupe_key: string
          excerpt?: string | null
          history?: NonNullable<Json>
          id?: string
          internet_message_id?: string | null
          is_test?: boolean
          kind?: string | null
          link_suggestions?: Json | null
          mailbox: string
          message_hash?: string | null
          pilot_version?: number
          promised_date?: string | null
          promised_time?: string | null
          related_refs?: Json | null
          scan_run_id?: string | null
          source_folder?: string | null
          source_sent_at?: string | null
          status?: string
          task_summary?: string | null
          uncertainty?: string | null
          updated_at?: string
        }
        Update: {
          action_status?: string | null
          company_id?: string
          confidence?: number
          confidence_class?: string
          conversation_id?: string | null
          counterparty_domain?: string | null
          coverage?: string | null
          coverage_detail?: Json | null
          created_at?: string
          customer_account_id?: string | null
          customer_id?: string | null
          date_certain?: boolean
          dedupe_key?: string
          excerpt?: string | null
          history?: NonNullable<Json>
          id?: string
          internet_message_id?: string | null
          is_test?: boolean
          kind?: string | null
          link_suggestions?: Json | null
          mailbox?: string
          message_hash?: string | null
          pilot_version?: number
          promised_date?: string | null
          promised_time?: string | null
          related_refs?: Json | null
          scan_run_id?: string | null
          source_folder?: string | null
          source_sent_at?: string | null
          status?: string
          task_summary?: string | null
          uncertainty?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contract_watch_cursors: {
        Row: {
          folder: string
          folder_id: string | null
          last_ok_at: string | null
          mailbox: string
          next_url: string | null
        }
        ComputedFields: never
        Insert: {
          folder: string
          folder_id?: string | null
          last_ok_at?: string | null
          mailbox: string
          next_url?: string | null
        }
        Update: {
          folder?: string
          folder_id?: string | null
          last_ok_at?: string | null
          mailbox?: string
          next_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_watch_cursors_mailbox_fkey"
            columns: ["mailbox"]
            isOneToOne: false
            referencedRelation: "contract_watch_monitor"
            referencedColumns: ["mailbox"]
          },
        ]
      }
      contract_watch_diagnostic_runs: {
        Row: {
          app_roles: string[]
          checks: NonNullable<Json>
          id: string
          overall: string
          run_at: string
          run_by: string | null
        }
        ComputedFields: never
        Insert: {
          app_roles?: string[]
          checks?: NonNullable<Json>
          id?: string
          overall: string
          run_at?: string
          run_by?: string | null
        }
        Update: {
          app_roles?: string[]
          checks?: NonNullable<Json>
          id?: string
          overall?: string
          run_at?: string
          run_by?: string | null
        }
        Relationships: []
      }
      contract_watch_followups: {
        Row: {
          commitment_id: string
          company_id: string
          owner_id: string
          resolution: string | null
          snoozed_until: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commitment_id: string
          company_id: string
          owner_id: string
          resolution?: string | null
          snoozed_until?: string | null
          updated_at?: string
        }
        Update: {
          commitment_id?: string
          company_id?: string
          owner_id?: string
          resolution?: string | null
          snoozed_until?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_watch_followups_commitment_id_fkey"
            columns: ["commitment_id"]
            isOneToOne: true
            referencedRelation: "contract_watch_commitments"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_watch_message_queue: {
        Row: {
          conversation_id: string | null
          created_at: string
          expires_at: string
          folder: string
          graph_id: string
          id: string
          mailbox: string
          message_at: string | null
          message_key: string
          state: string
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          expires_at?: string
          folder: string
          graph_id: string
          id?: string
          mailbox: string
          message_at?: string | null
          message_key: string
          state?: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          expires_at?: string
          folder?: string
          graph_id?: string
          id?: string
          mailbox?: string
          message_at?: string | null
          message_key?: string
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_watch_message_queue_mailbox_fkey"
            columns: ["mailbox"]
            isOneToOne: false
            referencedRelation: "contract_watch_monitor"
            referencedColumns: ["mailbox"]
          },
        ]
      }
      contract_watch_monitor: {
        Row: {
          auto_enabled: boolean
          commissioned_at: string | null
          company_id: string
          failure_count: number
          last_attempt_at: string | null
          last_error: string | null
          last_ok_at: string | null
          lease_id: string | null
          lease_until: string | null
          mailbox: string
          paused_reason: string | null
          retry_at: string | null
          started_at: string
        }
        ComputedFields: never
        Insert: {
          auto_enabled?: boolean
          commissioned_at?: string | null
          company_id?: string
          failure_count?: number
          last_attempt_at?: string | null
          last_error?: string | null
          last_ok_at?: string | null
          lease_id?: string | null
          lease_until?: string | null
          mailbox: string
          paused_reason?: string | null
          retry_at?: string | null
          started_at?: string
        }
        Update: {
          auto_enabled?: boolean
          commissioned_at?: string | null
          company_id?: string
          failure_count?: number
          last_attempt_at?: string | null
          last_error?: string | null
          last_ok_at?: string | null
          lease_id?: string | null
          lease_until?: string | null
          mailbox?: string
          paused_reason?: string | null
          retry_at?: string | null
          started_at?: string
        }
        Relationships: []
      }
      contract_watch_order_drafts: {
        Row: {
          agreed_date: string | null
          agreed_time: string | null
          ai_suggestion: NonNullable<Json>
          attachment_refs: NonNullable<Json>
          commitment_id: string
          company_id: string
          contact_id: string | null
          created_at: string
          created_by: string | null
          customer_account_id: string | null
          customer_id: string | null
          description: string | null
          id: string
          sensitive_flag: boolean
          source_conversation_id: string | null
          source_internet_message_id: string | null
          source_mailbox: string | null
          status: string
          suggested_type: string
          updated_at: string
          updated_by: string | null
          version: number
          work_site: string | null
        }
        ComputedFields: never
        Insert: {
          agreed_date?: string | null
          agreed_time?: string | null
          ai_suggestion?: NonNullable<Json>
          attachment_refs?: NonNullable<Json>
          commitment_id: string
          company_id: string
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_account_id?: string | null
          customer_id?: string | null
          description?: string | null
          id?: string
          sensitive_flag?: boolean
          source_conversation_id?: string | null
          source_internet_message_id?: string | null
          source_mailbox?: string | null
          status?: string
          suggested_type?: string
          updated_at?: string
          updated_by?: string | null
          version?: number
          work_site?: string | null
        }
        Update: {
          agreed_date?: string | null
          agreed_time?: string | null
          ai_suggestion?: NonNullable<Json>
          attachment_refs?: NonNullable<Json>
          commitment_id?: string
          company_id?: string
          contact_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_account_id?: string | null
          customer_id?: string | null
          description?: string | null
          id?: string
          sensitive_flag?: boolean
          source_conversation_id?: string | null
          source_internet_message_id?: string | null
          source_mailbox?: string | null
          status?: string
          suggested_type?: string
          updated_at?: string
          updated_by?: string | null
          version?: number
          work_site?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_watch_order_drafts_commitment_id_fkey"
            columns: ["commitment_id"]
            isOneToOne: false
            referencedRelation: "contract_watch_commitments"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_watch_scan_batches: {
        Row: {
          attempts: number
          error_code: string | null
          idx: number
          next_attempt_at: string
          run_id: string
          status: string
          threads: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          error_code?: string | null
          idx: number
          next_attempt_at?: string
          run_id: string
          status?: string
          threads: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          attempts?: number
          error_code?: string | null
          idx?: number
          next_attempt_at?: string
          run_id?: string
          status?: string
          threads?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_watch_scan_batches_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "contract_watch_scan_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_watch_scan_runs: {
        Row: {
          counts: NonNullable<Json>
          discard_reasons: NonNullable<Json>
          done_batches: number
          error_code: string | null
          error_detail: string | null
          failed_batches: number
          finished_at: string | null
          heartbeat_at: string | null
          id: string
          lease_until: string | null
          mailbox: string
          mode: string
          pilot_version: number
          started_at: string
          started_by: string
          status: string
          total_batches: number | null
        }
        ComputedFields: never
        Insert: {
          counts?: NonNullable<Json>
          discard_reasons?: NonNullable<Json>
          done_batches?: number
          error_code?: string | null
          error_detail?: string | null
          failed_batches?: number
          finished_at?: string | null
          heartbeat_at?: string | null
          id?: string
          lease_until?: string | null
          mailbox: string
          mode?: string
          pilot_version?: number
          started_at?: string
          started_by: string
          status?: string
          total_batches?: number | null
        }
        Update: {
          counts?: NonNullable<Json>
          discard_reasons?: NonNullable<Json>
          done_batches?: number
          error_code?: string | null
          error_detail?: string | null
          failed_batches?: number
          finished_at?: string | null
          heartbeat_at?: string | null
          id?: string
          lease_until?: string | null
          mailbox?: string
          mode?: string
          pilot_version?: number
          started_at?: string
          started_by?: string
          status?: string
          total_batches?: number | null
        }
        Relationships: []
      }
      contract_watch_settings: {
        Row: {
          allowed_mailboxes: string[]
          consent_at: string | null
          consent_by: string | null
          consent_revoked_at: string | null
          consent_text: string | null
          dismissed_retention_days: number
          enabled: boolean
          id: boolean
          retention_days: number
          scope_verified_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          allowed_mailboxes?: string[]
          consent_at?: string | null
          consent_by?: string | null
          consent_revoked_at?: string | null
          consent_text?: string | null
          dismissed_retention_days?: number
          enabled?: boolean
          id?: boolean
          retention_days?: number
          scope_verified_at?: string | null
          updated_at?: string
        }
        Update: {
          allowed_mailboxes?: string[]
          consent_at?: string | null
          consent_by?: string | null
          consent_revoked_at?: string | null
          consent_text?: string | null
          dismissed_retention_days?: number
          enabled?: boolean
          id?: boolean
          retention_days?: number
          scope_verified_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          ai_confidence: number | null
          ai_summary_econ: string | null
          ai_summary_field: string | null
          ai_summary_pl: string | null
          company_id: string
          contract_type: string | null
          counterparty_name: string | null
          created_at: string
          created_by: string
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          end_date: string | null
          executing_company_ids: string[] | null
          id: string
          job_id: string | null
          last_analyzed_at: string | null
          last_analyzed_by: string | null
          lead_id: string | null
          penalty_rate: number | null
          penalty_type: string | null
          penalty_unit: string | null
          risk_level: string | null
          risk_score: number | null
          signed_date: string | null
          start_date: string | null
          status: string
          title: string
          updated_at: string
          warranty_months: number | null
        }
        ComputedFields: never
        Insert: {
          ai_confidence?: number | null
          ai_summary_econ?: string | null
          ai_summary_field?: string | null
          ai_summary_pl?: string | null
          company_id: string
          contract_type?: string | null
          counterparty_name?: string | null
          created_at?: string
          created_by: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          end_date?: string | null
          executing_company_ids?: string[] | null
          id?: string
          job_id?: string | null
          last_analyzed_at?: string | null
          last_analyzed_by?: string | null
          lead_id?: string | null
          penalty_rate?: number | null
          penalty_type?: string | null
          penalty_unit?: string | null
          risk_level?: string | null
          risk_score?: number | null
          signed_date?: string | null
          start_date?: string | null
          status?: string
          title: string
          updated_at?: string
          warranty_months?: number | null
        }
        Update: {
          ai_confidence?: number | null
          ai_summary_econ?: string | null
          ai_summary_field?: string | null
          ai_summary_pl?: string | null
          company_id?: string
          contract_type?: string | null
          counterparty_name?: string | null
          created_at?: string
          created_by?: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          end_date?: string | null
          executing_company_ids?: string[] | null
          id?: string
          job_id?: string | null
          last_analyzed_at?: string | null
          last_analyzed_by?: string | null
          lead_id?: string | null
          penalty_rate?: number | null
          penalty_type?: string | null
          penalty_unit?: string | null
          risk_level?: string | null
          risk_score?: number | null
          signed_date?: string | null
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
          warranty_months?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          id: string
          mime_type: string | null
          post_id: string
          sharepoint_drive_item_id: string | null
          sharepoint_web_url: string | null
          storage_path: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          post_id: string
          sharepoint_drive_item_id?: string | null
          sharepoint_web_url?: string | null
          storage_path?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          post_id?: string
          sharepoint_drive_item_id?: string | null
          sharepoint_web_url?: string | null
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_attachments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "conversation_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_email_dead_letters: {
        Row: {
          attempt_count: number
          company_id: string | null
          created_at: string
          error: string | null
          graph_message_id: string | null
          headers: Json | null
          id: string
          internet_message_id: string | null
          raw_payload: NonNullable<Json>
          status: string
          subscription_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          company_id?: string | null
          created_at?: string
          error?: string | null
          graph_message_id?: string | null
          headers?: Json | null
          id?: string
          internet_message_id?: string | null
          raw_payload: NonNullable<Json>
          status?: string
          subscription_id?: string | null
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          company_id?: string | null
          created_at?: string
          error?: string | null
          graph_message_id?: string | null
          headers?: Json | null
          id?: string
          internet_message_id?: string | null
          raw_payload?: NonNullable<Json>
          status?: string
          subscription_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_email_dead_letters_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_email_messages: {
        Row: {
          cc_emails: string[] | null
          company_id: string
          created_at: string
          direction: string
          error: string | null
          from_email: string | null
          id: string
          outlook_conversation_id: string | null
          outlook_internet_message_id: string | null
          outlook_message_id: string | null
          outlook_weblink: string | null
          post_id: string | null
          processed_at: string | null
          processing_duration_ms: number | null
          processing_status: string | null
          provider: string
          status: string
          subject: string | null
          thread_id: string
          to_emails: string[] | null
          verified: boolean | null
          webhook_received_at: string | null
        }
        ComputedFields: never
        Insert: {
          cc_emails?: string[] | null
          company_id: string
          created_at?: string
          direction: string
          error?: string | null
          from_email?: string | null
          id?: string
          outlook_conversation_id?: string | null
          outlook_internet_message_id?: string | null
          outlook_message_id?: string | null
          outlook_weblink?: string | null
          post_id?: string | null
          processed_at?: string | null
          processing_duration_ms?: number | null
          processing_status?: string | null
          provider?: string
          status?: string
          subject?: string | null
          thread_id: string
          to_emails?: string[] | null
          verified?: boolean | null
          webhook_received_at?: string | null
        }
        Update: {
          cc_emails?: string[] | null
          company_id?: string
          created_at?: string
          direction?: string
          error?: string | null
          from_email?: string | null
          id?: string
          outlook_conversation_id?: string | null
          outlook_internet_message_id?: string | null
          outlook_message_id?: string | null
          outlook_weblink?: string | null
          post_id?: string | null
          processed_at?: string | null
          processing_duration_ms?: number | null
          processing_status?: string | null
          provider?: string
          status?: string
          subject?: string | null
          thread_id?: string
          to_emails?: string[] | null
          verified?: boolean | null
          webhook_received_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_email_messages_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_email_messages_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "conversation_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_email_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "conversation_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_inbox_items: {
        Row: {
          created_at: string
          handled_at: string | null
          handled_by: string | null
          id: string
          post_id: string
          reason: string
          target_user_account_id: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          post_id: string
          reason?: string
          target_user_account_id: string
          thread_id: string
        }
        Update: {
          created_at?: string
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          post_id?: string
          reason?: string
          target_user_account_id?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_inbox_items_handled_by_fkey"
            columns: ["handled_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_inbox_items_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "conversation_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_inbox_items_target_user_account_id_fkey"
            columns: ["target_user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_inbox_items_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "conversation_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_posts: {
        Row: {
          author_id: string | null
          body_clean: string | null
          body_html: string | null
          body_raw: string | null
          body_text: string | null
          cc_emails: string[] | null
          company_id: string
          context_location_text: string | null
          context_object_ref: string | null
          context_object_type: string | null
          context_tags: string[] | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          direction: string | null
          from_email: string | null
          from_name: string | null
          id: string
          is_pinned: boolean
          outlook_message_id: string | null
          outlook_weblink: string | null
          post_type: Database["public"]["Enums"]["conversation_post_type"]
          reply_to_post_id: string | null
          sent_at: string | null
          subject: string | null
          thread_id: string
          to_emails: string[] | null
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body_clean?: string | null
          body_html?: string | null
          body_raw?: string | null
          body_text?: string | null
          cc_emails?: string[] | null
          company_id: string
          context_location_text?: string | null
          context_object_ref?: string | null
          context_object_type?: string | null
          context_tags?: string[] | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          direction?: string | null
          from_email?: string | null
          from_name?: string | null
          id?: string
          is_pinned?: boolean
          outlook_message_id?: string | null
          outlook_weblink?: string | null
          post_type?: Database["public"]["Enums"]["conversation_post_type"]
          reply_to_post_id?: string | null
          sent_at?: string | null
          subject?: string | null
          thread_id: string
          to_emails?: string[] | null
        }
        Update: {
          author_id?: string | null
          body_clean?: string | null
          body_html?: string | null
          body_raw?: string | null
          body_text?: string | null
          cc_emails?: string[] | null
          company_id?: string
          context_location_text?: string | null
          context_object_ref?: string | null
          context_object_type?: string | null
          context_tags?: string[] | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          direction?: string | null
          from_email?: string | null
          from_name?: string | null
          id?: string
          is_pinned?: boolean
          outlook_message_id?: string | null
          outlook_weblink?: string | null
          post_type?: Database["public"]["Enums"]["conversation_post_type"]
          reply_to_post_id?: string | null
          sent_at?: string | null
          subject?: string | null
          thread_id?: string
          to_emails?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_posts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_posts_reply_to_post_id_fkey"
            columns: ["reply_to_post_id"]
            isOneToOne: false
            referencedRelation: "conversation_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_posts_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "conversation_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_thread_invites: {
        Row: {
          company_id: string
          created_at: string
          expires_at: string
          id: string
          invite_token: string
          invited_by_participant_id: string
          invited_email: string
          invited_name: string | null
          status: string
          thread_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          expires_at?: string
          id?: string
          invite_token?: string
          invited_by_participant_id: string
          invited_email: string
          invited_name?: string | null
          status?: string
          thread_id: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          invite_token?: string
          invited_by_participant_id?: string
          invited_email?: string
          invited_name?: string | null
          status?: string
          thread_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_thread_invites_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_thread_invites_invited_by_participant_id_fkey"
            columns: ["invited_by_participant_id"]
            isOneToOne: false
            referencedRelation: "conversation_thread_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_thread_invites_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "conversation_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_thread_participants: {
        Row: {
          added_at: string
          added_by: string | null
          can_invite_external: boolean
          can_invite_internal: boolean
          company_id: string
          display_name: string | null
          email: string | null
          id: string
          participant_type: string
          project_id: string
          receive_email: boolean
          thread_id: string
          user_account_id: string | null
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          can_invite_external?: boolean
          can_invite_internal?: boolean
          company_id: string
          display_name?: string | null
          email?: string | null
          id?: string
          participant_type: string
          project_id: string
          receive_email?: boolean
          thread_id: string
          user_account_id?: string | null
        }
        Update: {
          added_at?: string
          added_by?: string | null
          can_invite_external?: boolean
          can_invite_internal?: boolean
          company_id?: string
          display_name?: string | null
          email?: string | null
          id?: string
          participant_type?: string
          project_id?: string
          receive_email?: boolean
          thread_id?: string
          user_account_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_thread_participants_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_thread_participants_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_thread_participants_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_thread_participants_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "conversation_threads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_thread_participants_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_threads: {
        Row: {
          allow_participants_invite: boolean
          closed_at: string | null
          closed_by: string | null
          company_id: string
          created_at: string
          created_by: string | null
          customer_account_id: string | null
          customer_id: string | null
          decision_marked_at: string | null
          decision_marked_by: string | null
          decision_summary: string | null
          deleted_at: string | null
          deleted_by: string | null
          email_enabled: boolean
          email_subject: string | null
          email_thread_id: string | null
          id: string
          inbound_token: string | null
          is_archived: boolean
          is_formal_decision: boolean
          last_activity_at: string
          last_author_name: string | null
          last_emailed_at: string | null
          lead_id: string | null
          linked_offer_id: string | null
          linked_order_id: string | null
          linked_order_line_id: string | null
          participants_only: boolean
          post_count: number
          project_id: string
          status: string
          thread_category: string
          thread_type: string
          title: string
        }
        ComputedFields: never
        Insert: {
          allow_participants_invite?: boolean
          closed_at?: string | null
          closed_by?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          customer_account_id?: string | null
          customer_id?: string | null
          decision_marked_at?: string | null
          decision_marked_by?: string | null
          decision_summary?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          email_enabled?: boolean
          email_subject?: string | null
          email_thread_id?: string | null
          id?: string
          inbound_token?: string | null
          is_archived?: boolean
          is_formal_decision?: boolean
          last_activity_at?: string
          last_author_name?: string | null
          last_emailed_at?: string | null
          lead_id?: string | null
          linked_offer_id?: string | null
          linked_order_id?: string | null
          linked_order_line_id?: string | null
          participants_only?: boolean
          post_count?: number
          project_id: string
          status?: string
          thread_category?: string
          thread_type?: string
          title: string
        }
        Update: {
          allow_participants_invite?: boolean
          closed_at?: string | null
          closed_by?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          customer_account_id?: string | null
          customer_id?: string | null
          decision_marked_at?: string | null
          decision_marked_by?: string | null
          decision_summary?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          email_enabled?: boolean
          email_subject?: string | null
          email_thread_id?: string | null
          id?: string
          inbound_token?: string | null
          is_archived?: boolean
          is_formal_decision?: boolean
          last_activity_at?: string
          last_author_name?: string | null
          last_emailed_at?: string | null
          lead_id?: string | null
          linked_offer_id?: string | null
          linked_order_id?: string | null
          linked_order_line_id?: string | null
          participants_only?: boolean
          post_count?: number
          project_id?: string
          status?: string
          thread_category?: string
          thread_type?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_threads_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_threads_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_threads_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_threads_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_threads_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_threads_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_email_sends: {
        Row: {
          body_text: string | null
          cc_emails: string[]
          company_id: string
          contact_ids: string[]
          created_at: string
          customer_account_id: string | null
          customer_id: string
          error_code: string | null
          finished_at: string | null
          graph_conversation_id: string | null
          graph_message_id: string | null
          graph_status: number | null
          id: string
          internet_message_id: string | null
          lead_id: string | null
          manual_emails: string[]
          sender_email: string | null
          sender_user_id: string
          status: string
          status_history: NonNullable<Json>
          subject: string
          thread_id: string | null
          to_emails: string[]
        }
        ComputedFields: never
        Insert: {
          body_text?: string | null
          cc_emails?: string[]
          company_id: string
          contact_ids?: string[]
          created_at?: string
          customer_account_id?: string | null
          customer_id: string
          error_code?: string | null
          finished_at?: string | null
          graph_conversation_id?: string | null
          graph_message_id?: string | null
          graph_status?: number | null
          id: string
          internet_message_id?: string | null
          lead_id?: string | null
          manual_emails?: string[]
          sender_email?: string | null
          sender_user_id: string
          status?: string
          status_history?: NonNullable<Json>
          subject: string
          thread_id?: string | null
          to_emails?: string[]
        }
        Update: {
          body_text?: string | null
          cc_emails?: string[]
          company_id?: string
          contact_ids?: string[]
          created_at?: string
          customer_account_id?: string | null
          customer_id?: string
          error_code?: string | null
          finished_at?: string | null
          graph_conversation_id?: string | null
          graph_message_id?: string | null
          graph_status?: number | null
          id?: string
          internet_message_id?: string | null
          lead_id?: string | null
          manual_emails?: string[]
          sender_email?: string | null
          sender_user_id?: string
          status?: string
          status_history?: NonNullable<Json>
          subject?: string
          thread_id?: string | null
          to_emails?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "crm_email_sends_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_email_sends_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_email_sends_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "crm_email_sends_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "conversation_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      cross_company_access_grants: {
        Row: {
          entity_id: string
          entity_type: string
          granted_at: string
          granted_by: string | null
          id: string
          reason: string
          revoked_at: string | null
          source_company_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          entity_id: string
          entity_type?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          reason?: string
          revoked_at?: string | null
          source_company_id?: string | null
          user_id: string
        }
        Update: {
          entity_id?: string
          entity_type?: string
          granted_at?: string
          granted_by?: string | null
          id?: string
          reason?: string
          revoked_at?: string | null
          source_company_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cross_company_access_grants_source_company_id_fkey"
            columns: ["source_company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_account_crm: {
        Row: {
          account_id: string
          company_id: string
          last_contact_on: string | null
          next_action: string
          next_followup_on: string | null
          owner_user_id: string | null
          priority: string
          relationship: string
          temperature: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          account_id: string
          company_id: string
          last_contact_on?: string | null
          next_action?: string
          next_followup_on?: string | null
          owner_user_id?: string | null
          priority?: string
          relationship?: string
          temperature?: string
          updated_at?: string
          version?: number
        }
        Update: {
          account_id?: string
          company_id?: string
          last_contact_on?: string | null
          next_action?: string
          next_followup_on?: string | null
          owner_user_id?: string | null
          priority?: string
          relationship?: string
          temperature?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "customer_account_crm_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: true
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_account_crm_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_account_crm_history: {
        Row: {
          account_id: string
          actor_name: string
          actor_user_id: string
          after_state: NonNullable<Json>
          before_state: Json | null
          company_id: string
          created_at: string
          id: string
          kind: string
          note: string
        }
        ComputedFields: never
        Insert: {
          account_id: string
          actor_name: string
          actor_user_id: string
          after_state: NonNullable<Json>
          before_state?: Json | null
          company_id: string
          created_at?: string
          id?: string
          kind: string
          note?: string
        }
        Update: {
          account_id?: string
          actor_name?: string
          actor_user_id?: string
          after_state?: NonNullable<Json>
          before_state?: Json | null
          company_id?: string
          created_at?: string
          id?: string
          kind?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_account_crm_history_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_account_crm_history_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_accounts: {
        Row: {
          archived_at: string | null
          city: string | null
          company_id: string | null
          created_at: string
          customer_id: string | null
          deleted_at: string | null
          deleted_by: string | null
          id: string
          name: string
          org_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          city?: string | null
          company_id?: string | null
          created_at?: string
          customer_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          name: string
          org_number?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          city?: string | null
          company_id?: string | null
          created_at?: string
          customer_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          name?: string
          org_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_accounts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_accounts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_contact_tag_relations: {
        Row: {
          contact_id: string
          created_at: string
          id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          contact_id: string
          created_at?: string
          id?: string
          tag_id: string
        }
        Update: {
          contact_id?: string
          created_at?: string
          id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_contact_tag_relations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_contact_tag_relations_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "customer_contact_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_contact_tags: {
        Row: {
          color: string
          company_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          company_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          color?: string
          company_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_contact_tags_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_contacts: {
        Row: {
          created_at: string
          customer_account_id: string | null
          customer_id: string
          email: string | null
          id: string
          is_active: boolean
          name: string
          owner_user_id: string | null
          phone: string | null
          role: string | null
          updated_at: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_account_id?: string | null
          customer_id: string
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          owner_user_id?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          customer_account_id?: string | null
          customer_id?: string
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          owner_user_id?: string | null
          phone?: string | null
          role?: string | null
          updated_at?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_contacts_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_contacts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_portal_invitations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          company_id: string
          created_at: string
          customer_id: string
          delivery_status: string
          email: string
          expires_at: string
          full_name: string | null
          id: string
          invited_by: string
          portal_role: string
          project_ids: string[]
          revoked_at: string | null
          revoked_by: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          company_id: string
          created_at?: string
          customer_id: string
          delivery_status?: string
          email: string
          expires_at: string
          full_name?: string | null
          id?: string
          invited_by: string
          portal_role?: string
          project_ids?: string[]
          revoked_at?: string | null
          revoked_by?: string | null
          token_hash: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          company_id?: string
          created_at?: string
          customer_id?: string
          delivery_status?: string
          email?: string
          expires_at?: string
          full_name?: string | null
          id?: string
          invited_by?: string
          portal_role?: string
          project_ids?: string[]
          revoked_at?: string | null
          revoked_by?: string | null
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_portal_invitations_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_portal_invitations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_portal_project_access: {
        Row: {
          account_id: string | null
          granted_at: string
          granted_by: string | null
          id: string
          portal_user_id: string
          project_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          portal_user_id: string
          project_id: string
        }
        Update: {
          account_id?: string | null
          granted_at?: string
          granted_by?: string | null
          id?: string
          portal_user_id?: string
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_portal_project_access_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_portal_project_access_portal_user_id_fkey"
            columns: ["portal_user_id"]
            isOneToOne: false
            referencedRelation: "customer_portal_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_portal_project_access_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_portal_users: {
        Row: {
          account_id: string | null
          activated_at: string | null
          auth_user_id: string | null
          company_id: string | null
          created_at: string
          customer_id: string | null
          email: string
          full_name: string | null
          id: string
          invited_at: string | null
          invited_by: string | null
          last_login_at: string | null
          phone: string | null
          portal_role: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          activated_at?: string | null
          auth_user_id?: string | null
          company_id?: string | null
          created_at?: string
          customer_id?: string | null
          email: string
          full_name?: string | null
          id?: string
          invited_at?: string | null
          invited_by?: string | null
          last_login_at?: string | null
          phone?: string | null
          portal_role?: string
          status?: string
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          activated_at?: string | null
          auth_user_id?: string | null
          company_id?: string | null
          created_at?: string
          customer_id?: string | null
          email?: string
          full_name?: string | null
          id?: string
          invited_at?: string | null
          invited_by?: string | null
          last_login_at?: string | null
          phone?: string | null
          portal_role?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_portal_users_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_portal_users_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_portal_users_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_register_history: {
        Row: {
          account_id: string | null
          actor_name: string
          actor_user_id: string | null
          after_state: Json | null
          before_state: Json | null
          company_id: string
          contact_id: string | null
          created_at: string
          customer_id: string
          id: string
          kind: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          actor_name?: string
          actor_user_id?: string | null
          after_state?: Json | null
          before_state?: Json | null
          company_id: string
          contact_id?: string | null
          created_at?: string
          customer_id: string
          id?: string
          kind: string
        }
        Update: {
          account_id?: string | null
          actor_name?: string
          actor_user_id?: string | null
          after_state?: Json | null
          before_state?: Json | null
          company_id?: string
          contact_id?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          kind?: string
        }
        Relationships: []
      }
      customer_tag_relations: {
        Row: {
          created_at: string
          customer_id: string
          id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
          tag_id: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_tag_relations_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_tag_relations_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "customer_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_tags: {
        Row: {
          color: string
          company_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          company_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          color?: string
          company_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_tags_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_value_levels: {
        Row: {
          code: string
          color: string
          company_id: string
          created_at: string
          id: string
          label: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          code: string
          color?: string
          company_id: string
          created_at?: string
          id?: string
          label: string
          sort_order?: number
        }
        Update: {
          code?: string
          color?: string
          company_id?: string
          created_at?: string
          id?: string
          label?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "customer_value_levels_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          billing_address: string | null
          billing_city: string | null
          billing_zip: string | null
          company_id: string | null
          created_at: string
          created_by: string | null
          customer_value: string | null
          deleted_at: string | null
          deleted_by: string | null
          external_tripletex_id: string | null
          id: string
          main_email: string | null
          main_phone: string | null
          name: string
          notes: string | null
          org_number: string | null
          products_of_interest: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_address?: string | null
          billing_city?: string | null
          billing_zip?: string | null
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_value?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          external_tripletex_id?: string | null
          id?: string
          main_email?: string | null
          main_phone?: string | null
          name: string
          notes?: string | null
          org_number?: string | null
          products_of_interest?: string[] | null
          updated_at?: string
        }
        Update: {
          billing_address?: string | null
          billing_city?: string | null
          billing_zip?: string | null
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          customer_value?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          external_tripletex_id?: string | null
          id?: string
          main_email?: string | null
          main_phone?: string | null
          name?: string
          notes?: string | null
          org_number?: string | null
          products_of_interest?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      dashboard_module_configs: {
        Row: {
          column_placement: string
          created_at: string
          density: string
          enabled: boolean
          filter_config: Json | null
          id: string
          module_key: string
          sort_order: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          column_placement?: string
          created_at?: string
          density?: string
          enabled?: boolean
          filter_config?: Json | null
          id?: string
          module_key: string
          sort_order?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          column_placement?: string
          created_at?: string
          density?: string
          enabled?: boolean
          filter_config?: Json | null
          id?: string
          module_key?: string
          sort_order?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      departments: {
        Row: {
          company_id: string
          created_at: string
          id: string
          is_active: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "departments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_audit_log: {
        Row: {
          action: string
          actor: string | null
          company_id: string
          created_at: string
          details: NonNullable<Json>
          entity: string
          entity_id: string | null
          id: string
          job_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string | null
          company_id: string
          created_at?: string
          details?: NonNullable<Json>
          entity: string
          entity_id?: string | null
          id?: string
          job_id?: string | null
        }
        Update: {
          action?: string
          actor?: string | null
          company_id?: string
          created_at?: string
          details?: NonNullable<Json>
          entity?: string
          entity_id?: string | null
          id?: string
          job_id?: string | null
        }
        Relationships: []
      }
      doc_company_settings: {
        Row: {
          company_id: string
          enforcement_enabled: boolean
          rules_version: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          enforcement_enabled?: boolean
          rules_version?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          company_id?: string
          enforcement_enabled?: boolean
          rules_version?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      doc_exception_approvers: {
        Row: {
          auth_user_id: string
          company_id: string
          granted_at: string
          granted_by: string
          id: string
          revoked_at: string | null
          revoked_by: string | null
        }
        ComputedFields: never
        Insert: {
          auth_user_id: string
          company_id: string
          granted_at?: string
          granted_by: string
          id?: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Update: {
          auth_user_id?: string
          company_id?: string
          granted_at?: string
          granted_by?: string
          id?: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Relationships: []
      }
      doc_folders: {
        Row: {
          created_at: string
          created_by: string | null
          has_member_override: boolean
          icon: string | null
          id: string
          name: string
          parent_folder_id: string | null
          project_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          has_member_override?: boolean
          icon?: string | null
          id?: string
          name: string
          parent_folder_id?: string | null
          project_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          has_member_override?: boolean
          icon?: string | null
          id?: string
          name?: string
          parent_folder_id?: string | null
          project_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "doc_folders_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doc_folders_parent_folder_id_fkey"
            columns: ["parent_folder_id"]
            isOneToOne: false
            referencedRelation: "doc_folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doc_folders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_job_categories: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      doc_job_profiles: {
        Row: {
          category_id: string | null
          company_id: string
          conditions: string[]
          job_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          company_id: string
          conditions?: string[]
          job_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          category_id?: string | null
          company_id?: string
          conditions?: string[]
          job_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doc_job_profiles_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "doc_job_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_job_requirements: {
        Row: {
          company_id: string
          condition: string
          created_at: string
          created_by: string | null
          id: string
          job_id: string
          kind: string
          label: string
          rule_id: string | null
          rules_version: number
          status: string
          substitute_template_id: string | null
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          condition?: string
          created_at?: string
          created_by?: string | null
          id?: string
          job_id: string
          kind: string
          label: string
          rule_id?: string | null
          rules_version: number
          status?: string
          substitute_template_id?: string | null
          template_id?: string | null
        }
        Update: {
          company_id?: string
          condition?: string
          created_at?: string
          created_by?: string | null
          id?: string
          job_id?: string
          kind?: string
          label?: string
          rule_id?: string | null
          rules_version?: number
          status?: string
          substitute_template_id?: string | null
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doc_job_requirements_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "doc_requirement_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_requirement_exceptions: {
        Row: {
          company_id: string
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          id: string
          job_id: string
          job_requirement_id: string
          kind: string
          reason: string
          requested_at: string
          requested_by: string
          rules_version: number
          status: string
          substitute_template_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          job_id: string
          job_requirement_id: string
          kind: string
          reason: string
          requested_at?: string
          requested_by: string
          rules_version: number
          status?: string
          substitute_template_id?: string | null
        }
        Update: {
          company_id?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          id?: string
          job_id?: string
          job_requirement_id?: string
          kind?: string
          reason?: string
          requested_at?: string
          requested_by?: string
          rules_version?: number
          status?: string
          substitute_template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doc_requirement_exceptions_job_requirement_id_fkey"
            columns: ["job_requirement_id"]
            isOneToOne: false
            referencedRelation: "doc_job_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      doc_requirement_rules: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          category_id: string
          company_id: string
          condition: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          kind: string
          label: string
          rule_version: number | null
          sort_order: number
          template_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          category_id: string
          company_id: string
          condition?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind: string
          label: string
          rule_version?: number | null
          sort_order?: number
          template_id?: string | null
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          category_id?: string
          company_id?: string
          condition?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          label?: string
          rule_version?: number | null
          sort_order?: number
          template_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "doc_requirement_rules_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "doc_job_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "doc_requirement_rules_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      docs_files: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          file_size: number | null
          folder_id: string | null
          id: string
          mime_type: string | null
          project_id: string
          source_meta: Json | null
          source_type: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          file_size?: number | null
          folder_id?: string | null
          id?: string
          mime_type?: string | null
          project_id: string
          source_meta?: Json | null
          source_type?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          file_size?: number | null
          folder_id?: string | null
          id?: string
          mime_type?: string | null
          project_id?: string
          source_meta?: Json | null
          source_type?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "docs_files_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "docs_files_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "doc_folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "docs_files_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      document_analyses: {
        Row: {
          analysis_type: string
          analyzed_by: string | null
          confidence: number | null
          created_at: string
          document_id: string
          id: string
          job_id: string | null
          parsed_fields: NonNullable<Json>
          raw_output: Json | null
          version: number
        }
        ComputedFields: never
        Insert: {
          analysis_type: string
          analyzed_by?: string | null
          confidence?: number | null
          created_at?: string
          document_id: string
          id?: string
          job_id?: string | null
          parsed_fields?: NonNullable<Json>
          raw_output?: Json | null
          version?: number
        }
        Update: {
          analysis_type?: string
          analyzed_by?: string | null
          confidence?: number | null
          created_at?: string
          document_id?: string
          id?: string
          job_id?: string | null
          parsed_fields?: NonNullable<Json>
          raw_output?: Json | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "document_analyses_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_analyses_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      document_category_mappings: {
        Row: {
          category_key: string
          company_id: string
          created_at: string
          display_name: string
          icon: string | null
          id: string
          read_only: boolean
          sharepoint_relative_path: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          category_key: string
          company_id: string
          created_at?: string
          display_name?: string
          icon?: string | null
          id?: string
          read_only?: boolean
          sharepoint_relative_path: string
          sort_order?: number
        }
        Update: {
          category_key?: string
          company_id?: string
          created_at?: string
          display_name?: string
          icon?: string | null
          id?: string
          read_only?: boolean
          sharepoint_relative_path?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "document_category_mappings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          ai_category: string | null
          ai_classified_at: string | null
          ai_confidence: number | null
          category: string
          client_request_id: string | null
          company_id: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          entity_id: string
          entity_type: string
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          mime_type: string
          public_url: string | null
          source_type: string
          storage_bucket: string
          updated_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          ai_category?: string | null
          ai_classified_at?: string | null
          ai_confidence?: number | null
          category?: string
          client_request_id?: string | null
          company_id?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          entity_id: string
          entity_type: string
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          mime_type?: string
          public_url?: string | null
          source_type?: string
          storage_bucket?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Update: {
          ai_category?: string | null
          ai_classified_at?: string | null
          ai_confidence?: number | null
          category?: string
          client_request_id?: string | null
          company_id?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          entity_id?: string
          entity_type?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          mime_type?: string
          public_url?: string | null
          source_type?: string
          storage_bucket?: string
          updated_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      drawing_assets: {
        Row: {
          created_at: string
          drawing_type: string | null
          extracted_text: string | null
          file_id: string | null
          id: string
          key_entities: Json | null
          project_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          drawing_type?: string | null
          extracted_text?: string | null
          file_id?: string | null
          id?: string
          key_entities?: Json | null
          project_id: string
        }
        Update: {
          created_at?: string
          drawing_type?: string | null
          extracted_text?: string | null
          file_id?: string | null
          id?: string
          key_entities?: Json | null
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "drawing_assets_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      employee_work_profiles: {
        Row: {
          active_from: string | null
          active_to: string | null
          averaging_enabled: boolean
          averaging_period_weeks: number | null
          company_id: string
          created_at: string
          daily_norm_hours: number
          external_employee_id: string | null
          fte_pct: number
          id: string
          notes: string | null
          overtime_requires_approval: boolean
          ruleset_id: string | null
          tariff_or_agreement: string | null
          updated_at: string
          user_id: string
          weekly_norm_hours: number
        }
        ComputedFields: never
        Insert: {
          active_from?: string | null
          active_to?: string | null
          averaging_enabled?: boolean
          averaging_period_weeks?: number | null
          company_id: string
          created_at?: string
          daily_norm_hours?: number
          external_employee_id?: string | null
          fte_pct?: number
          id?: string
          notes?: string | null
          overtime_requires_approval?: boolean
          ruleset_id?: string | null
          tariff_or_agreement?: string | null
          updated_at?: string
          user_id: string
          weekly_norm_hours?: number
        }
        Update: {
          active_from?: string | null
          active_to?: string | null
          averaging_enabled?: boolean
          averaging_period_weeks?: number | null
          company_id?: string
          created_at?: string
          daily_norm_hours?: number
          external_employee_id?: string | null
          fte_pct?: number
          id?: string
          notes?: string | null
          overtime_requires_approval?: boolean
          ruleset_id?: string | null
          tariff_or_agreement?: string | null
          updated_at?: string
          user_id?: string
          weekly_norm_hours?: number
        }
        Relationships: [
          {
            foreignKeyName: "employee_work_profiles_ruleset_id_fkey"
            columns: ["ruleset_id"]
            isOneToOne: false
            referencedRelation: "worktime_rulesets"
            referencedColumns: ["id"]
          },
        ]
      }
      employment_profiles: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          birth_date: string | null
          color: string | null
          company_id: string
          created_at: string
          department_id: string | null
          driver_license_classes: string | null
          hms_card_expires_at: string | null
          hms_card_number: string | null
          id: string
          include_in_hms_people: boolean
          is_plannable_resource: boolean
          is_primary: boolean
          job_role_id: string | null
          notes: string | null
          person_id: string
          relationship_type: string
          trade_certificate_type: string | null
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          birth_date?: string | null
          color?: string | null
          company_id: string
          created_at?: string
          department_id?: string | null
          driver_license_classes?: string | null
          hms_card_expires_at?: string | null
          hms_card_number?: string | null
          id?: string
          include_in_hms_people?: boolean
          is_plannable_resource?: boolean
          is_primary?: boolean
          job_role_id?: string | null
          notes?: string | null
          person_id: string
          relationship_type?: string
          trade_certificate_type?: string | null
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          birth_date?: string | null
          color?: string | null
          company_id?: string
          created_at?: string
          department_id?: string | null
          driver_license_classes?: string | null
          hms_card_expires_at?: string | null
          hms_card_number?: string | null
          id?: string
          include_in_hms_people?: boolean
          is_plannable_resource?: boolean
          is_primary?: boolean
          job_role_id?: string | null
          notes?: string | null
          person_id?: string
          relationship_type?: string
          trade_certificate_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "employment_profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_profiles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_profiles_job_role_id_fkey"
            columns: ["job_role_id"]
            isOneToOne: false
            referencedRelation: "compliance_job_roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_profiles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_profiles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      event_logs: {
        Row: {
          action_type: string
          change_summary: string | null
          event_id: string
          id: string
          metadata: Json | null
          performed_by: string | null
          performer_name: string | null
          timestamp: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          change_summary?: string | null
          event_id: string
          id?: string
          metadata?: Json | null
          performed_by?: string | null
          performer_name?: string | null
          timestamp?: string
        }
        Update: {
          action_type?: string
          change_summary?: string | null
          event_id?: string
          id?: string
          metadata?: Json | null
          performed_by?: string | null
          performer_name?: string | null
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_logs_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_recipient_delivery: {
        Row: {
          attempt_count: number
          attempted_by: string | null
          channel: string
          created_at: string
          delivery_state: string | null
          detail: string | null
          event_id: string
          graph_status: number | null
          id: string
          last_attempt_at: string
          operation_key: string | null
          reason_code: string | null
          recipient_email: string | null
          sent_at: string | null
          status: string
          technician_id: string
          technician_user_id: string | null
          verification_signal: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          attempted_by?: string | null
          channel: string
          created_at?: string
          delivery_state?: string | null
          detail?: string | null
          event_id: string
          graph_status?: number | null
          id?: string
          last_attempt_at?: string
          operation_key?: string | null
          reason_code?: string | null
          recipient_email?: string | null
          sent_at?: string | null
          status: string
          technician_id: string
          technician_user_id?: string | null
          verification_signal?: string | null
        }
        Update: {
          attempt_count?: number
          attempted_by?: string | null
          channel?: string
          created_at?: string
          delivery_state?: string | null
          detail?: string | null
          event_id?: string
          graph_status?: number | null
          id?: string
          last_attempt_at?: string
          operation_key?: string | null
          reason_code?: string | null
          recipient_email?: string | null
          sent_at?: string | null
          status?: string
          technician_id?: string
          technician_user_id?: string | null
          verification_signal?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_recipient_delivery_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_technicians: {
        Row: {
          calendar_event_id: string | null
          created_at: string
          end_at: string | null
          event_id: string
          id: string
          start_at: string | null
          technician_id: string
        }
        ComputedFields: never
        Insert: {
          calendar_event_id?: string | null
          created_at?: string
          end_at?: string | null
          event_id: string
          id?: string
          start_at?: string | null
          technician_id: string
        }
        Update: {
          calendar_event_id?: string | null
          created_at?: string
          end_at?: string | null
          event_id?: string
          id?: string
          start_at?: string | null
          technician_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_technicians_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_technicians_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          access_notes: string | null
          address: string | null
          allow_clients: boolean
          archived_at: string | null
          archived_by: string | null
          assignment_notes: string | null
          attachments: Json | null
          calendar_dirty: boolean
          calendar_last_synced_at: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          city: string | null
          classification_reason: string | null
          classification_status: string
          classified_at: string | null
          classified_by: string | null
          client_request_id: string | null
          commercial_case_id: string | null
          company_id: string | null
          contract_alert_count: number | null
          contract_risk_level: string | null
          created_at: string
          created_by: string | null
          customer: string | null
          customer_account_id: string | null
          customer_approval_status: string | null
          customer_approved_at: string | null
          customer_approved_by: string | null
          customer_id: string | null
          customer_practical_info: string | null
          customer_visible: boolean
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          description: string | null
          documentation_status: string
          editing_by: string | null
          editing_started_at: string | null
          end_time: string
          entity_type: string
          external_project_id: string | null
          external_system: string | null
          external_tripletex_id: string | null
          id: string
          internal_number: string | null
          is_framework_project: boolean
          job_number: string | null
          location_details: string | null
          map_link: string | null
          meeting_created_at: string | null
          meeting_created_by: string | null
          meeting_id: string | null
          meeting_join_url: string | null
          merged_into_project_id: string | null
          microsoft_etag: string | null
          microsoft_event_id: string | null
          next_contract_deadline: string | null
          normalized_name: string | null
          offer_id: string | null
          outlook_deleted_at: string | null
          outlook_last_synced_at: string | null
          outlook_sync_status: string
          parent_project_id: string | null
          planning_project_id: string | null
          planning_work_package_id: string | null
          postal_code: string | null
          project_aliases: string[] | null
          project_number: string | null
          project_type: string
          proposed_end: string | null
          proposed_start: string | null
          risk_tags: string[]
          sharepoint_connected_at: string | null
          sharepoint_drive_id: string | null
          sharepoint_folder_id: string | null
          sharepoint_folder_web_url: string | null
          sharepoint_project_code: string | null
          sharepoint_site_id: string | null
          site_contact_name: string | null
          site_contact_phone: string | null
          source_lead_id: string | null
          source_order_form_id: string | null
          start_time: string
          status: Database["public"]["Enums"]["job_status"]
          task_id: string | null
          technician_id: string | null
          title: string
          updated_at: string
          updated_by: string | null
          visibility_type: string
          work_package_type:
            | Database["public"]["Enums"]["work_package_type"]
            | null
        }
        ComputedFields: never
        Insert: {
          access_notes?: string | null
          address?: string | null
          allow_clients?: boolean
          archived_at?: string | null
          archived_by?: string | null
          assignment_notes?: string | null
          attachments?: Json | null
          calendar_dirty?: boolean
          calendar_last_synced_at?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          city?: string | null
          classification_reason?: string | null
          classification_status?: string
          classified_at?: string | null
          classified_by?: string | null
          client_request_id?: string | null
          commercial_case_id?: string | null
          company_id?: string | null
          contract_alert_count?: number | null
          contract_risk_level?: string | null
          created_at?: string
          created_by?: string | null
          customer?: string | null
          customer_account_id?: string | null
          customer_approval_status?: string | null
          customer_approved_at?: string | null
          customer_approved_by?: string | null
          customer_id?: string | null
          customer_practical_info?: string | null
          customer_visible?: boolean
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          documentation_status?: string
          editing_by?: string | null
          editing_started_at?: string | null
          end_time: string
          entity_type?: string
          external_project_id?: string | null
          external_system?: string | null
          external_tripletex_id?: string | null
          id?: string
          internal_number?: string | null
          is_framework_project?: boolean
          job_number?: string | null
          location_details?: string | null
          map_link?: string | null
          meeting_created_at?: string | null
          meeting_created_by?: string | null
          meeting_id?: string | null
          meeting_join_url?: string | null
          merged_into_project_id?: string | null
          microsoft_etag?: string | null
          microsoft_event_id?: string | null
          next_contract_deadline?: string | null
          normalized_name?: string | null
          offer_id?: string | null
          outlook_deleted_at?: string | null
          outlook_last_synced_at?: string | null
          outlook_sync_status?: string
          parent_project_id?: string | null
          planning_project_id?: string | null
          planning_work_package_id?: string | null
          postal_code?: string | null
          project_aliases?: string[] | null
          project_number?: string | null
          project_type?: string
          proposed_end?: string | null
          proposed_start?: string | null
          risk_tags?: string[]
          sharepoint_connected_at?: string | null
          sharepoint_drive_id?: string | null
          sharepoint_folder_id?: string | null
          sharepoint_folder_web_url?: string | null
          sharepoint_project_code?: string | null
          sharepoint_site_id?: string | null
          site_contact_name?: string | null
          site_contact_phone?: string | null
          source_lead_id?: string | null
          source_order_form_id?: string | null
          start_time: string
          status?: Database["public"]["Enums"]["job_status"]
          task_id?: string | null
          technician_id?: string | null
          title: string
          updated_at?: string
          updated_by?: string | null
          visibility_type?: string
          work_package_type?:
            | Database["public"]["Enums"]["work_package_type"]
            | null
        }
        Update: {
          access_notes?: string | null
          address?: string | null
          allow_clients?: boolean
          archived_at?: string | null
          archived_by?: string | null
          assignment_notes?: string | null
          attachments?: Json | null
          calendar_dirty?: boolean
          calendar_last_synced_at?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          city?: string | null
          classification_reason?: string | null
          classification_status?: string
          classified_at?: string | null
          classified_by?: string | null
          client_request_id?: string | null
          commercial_case_id?: string | null
          company_id?: string | null
          contract_alert_count?: number | null
          contract_risk_level?: string | null
          created_at?: string
          created_by?: string | null
          customer?: string | null
          customer_account_id?: string | null
          customer_approval_status?: string | null
          customer_approved_at?: string | null
          customer_approved_by?: string | null
          customer_id?: string | null
          customer_practical_info?: string | null
          customer_visible?: boolean
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          documentation_status?: string
          editing_by?: string | null
          editing_started_at?: string | null
          end_time?: string
          entity_type?: string
          external_project_id?: string | null
          external_system?: string | null
          external_tripletex_id?: string | null
          id?: string
          internal_number?: string | null
          is_framework_project?: boolean
          job_number?: string | null
          location_details?: string | null
          map_link?: string | null
          meeting_created_at?: string | null
          meeting_created_by?: string | null
          meeting_id?: string | null
          meeting_join_url?: string | null
          merged_into_project_id?: string | null
          microsoft_etag?: string | null
          microsoft_event_id?: string | null
          next_contract_deadline?: string | null
          normalized_name?: string | null
          offer_id?: string | null
          outlook_deleted_at?: string | null
          outlook_last_synced_at?: string | null
          outlook_sync_status?: string
          parent_project_id?: string | null
          planning_project_id?: string | null
          planning_work_package_id?: string | null
          postal_code?: string | null
          project_aliases?: string[] | null
          project_number?: string | null
          project_type?: string
          proposed_end?: string | null
          proposed_start?: string | null
          risk_tags?: string[]
          sharepoint_connected_at?: string | null
          sharepoint_drive_id?: string | null
          sharepoint_folder_id?: string | null
          sharepoint_folder_web_url?: string | null
          sharepoint_project_code?: string | null
          sharepoint_site_id?: string | null
          site_contact_name?: string | null
          site_contact_phone?: string | null
          source_lead_id?: string | null
          source_order_form_id?: string | null
          start_time?: string
          status?: Database["public"]["Enums"]["job_status"]
          task_id?: string | null
          technician_id?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
          visibility_type?: string
          work_package_type?:
            | Database["public"]["Enums"]["work_package_type"]
            | null
        }
        Relationships: [
          {
            foreignKeyName: "events_commercial_case_id_fkey"
            columns: ["commercial_case_id"]
            isOneToOne: false
            referencedRelation: "commercial_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_merged_into_project_id_fkey"
            columns: ["merged_into_project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_parent_project_id_fkey"
            columns: ["parent_project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_planning_work_package_id_fkey"
            columns: ["planning_work_package_id"]
            isOneToOne: false
            referencedRelation: "planning_work_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_source_lead_id_fkey"
            columns: ["source_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_source_order_form_id_fkey"
            columns: ["source_order_form_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "job_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      fag_answers: {
        Row: {
          answer_markdown: string
          company_id: string
          created_at: string
          created_by: string
          fag_request_id: string
          id: string
          model: string | null
          tokens_in: number | null
          tokens_out: number | null
        }
        ComputedFields: never
        Insert: {
          answer_markdown: string
          company_id: string
          created_at?: string
          created_by?: string
          fag_request_id: string
          id?: string
          model?: string | null
          tokens_in?: number | null
          tokens_out?: number | null
        }
        Update: {
          answer_markdown?: string
          company_id?: string
          created_at?: string
          created_by?: string
          fag_request_id?: string
          id?: string
          model?: string | null
          tokens_in?: number | null
          tokens_out?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "fag_answers_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fag_answers_fag_request_id_fkey"
            columns: ["fag_request_id"]
            isOneToOne: false
            referencedRelation: "fag_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      fag_company_profiles: {
        Row: {
          company_id: string
          created_at: string
          custom_system_prompt: string | null
          default_regime: string
          id: string
          primary_standards: string[]
          secondary_standards: string[]
          specialization: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          custom_system_prompt?: string | null
          default_regime?: string
          id?: string
          primary_standards?: string[]
          secondary_standards?: string[]
          specialization?: string[]
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          custom_system_prompt?: string | null
          default_regime?: string
          id?: string
          primary_standards?: string[]
          secondary_standards?: string[]
          specialization?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fag_company_profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      fag_requests: {
        Row: {
          ai_confidence: number | null
          ai_followup_questions: string[]
          ai_summary: string | null
          archived_at: string | null
          archived_by: string | null
          company_id: string
          created_at: string
          created_by_user_id: string
          deleted_at: string | null
          deleted_by: string | null
          id: string
          image_paths: string[]
          is_test: boolean
          last_activity_at: string
          linked_case_id: string | null
          linked_offer_id: string | null
          linked_project_id: string | null
          parent_request_id: string | null
          pinned_at: string | null
          priority: Database["public"]["Enums"]["fag_priority"]
          question: string
          regime: Database["public"]["Enums"]["fag_regime"]
          status: Database["public"]["Enums"]["fag_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_confidence?: number | null
          ai_followup_questions?: string[]
          ai_summary?: string | null
          archived_at?: string | null
          archived_by?: string | null
          company_id: string
          created_at?: string
          created_by_user_id: string
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          image_paths?: string[]
          is_test?: boolean
          last_activity_at?: string
          linked_case_id?: string | null
          linked_offer_id?: string | null
          linked_project_id?: string | null
          parent_request_id?: string | null
          pinned_at?: string | null
          priority?: Database["public"]["Enums"]["fag_priority"]
          question: string
          regime: Database["public"]["Enums"]["fag_regime"]
          status?: Database["public"]["Enums"]["fag_status"]
          updated_at?: string
        }
        Update: {
          ai_confidence?: number | null
          ai_followup_questions?: string[]
          ai_summary?: string | null
          archived_at?: string | null
          archived_by?: string | null
          company_id?: string
          created_at?: string
          created_by_user_id?: string
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          image_paths?: string[]
          is_test?: boolean
          last_activity_at?: string
          linked_case_id?: string | null
          linked_offer_id?: string | null
          linked_project_id?: string | null
          parent_request_id?: string | null
          pinned_at?: string | null
          priority?: Database["public"]["Enums"]["fag_priority"]
          question?: string
          regime?: Database["public"]["Enums"]["fag_regime"]
          status?: Database["public"]["Enums"]["fag_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fag_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fag_requests_parent_request_id_fkey"
            columns: ["parent_request_id"]
            isOneToOne: false
            referencedRelation: "fag_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      folder_members: {
        Row: {
          created_at: string
          folder_id: string
          id: string
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          folder_id: string
          id?: string
          user_account_id: string
        }
        Update: {
          created_at?: string
          folder_id?: string
          id?: string
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "folder_members_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "doc_folders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "folder_members_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      form_instances: {
        Row: {
          activity_id: string | null
          answers: NonNullable<Json>
          answers_revision: number
          assigned_to: string | null
          company_id: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string
          id: string
          locked_at: string | null
          locked_by: string | null
          project_id: string | null
          status: string
          template_id: string
          unlock_reason: string | null
          updated_at: string
          validated_at: string | null
          validated_by: string | null
          version_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id?: string | null
          answers?: NonNullable<Json>
          answers_revision?: number
          assigned_to?: string | null
          company_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by: string
          id?: string
          locked_at?: string | null
          locked_by?: string | null
          project_id?: string | null
          status?: string
          template_id: string
          unlock_reason?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          version_id: string
        }
        Update: {
          activity_id?: string | null
          answers?: NonNullable<Json>
          answers_revision?: number
          assigned_to?: string | null
          company_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string
          id?: string
          locked_at?: string | null
          locked_by?: string | null
          project_id?: string | null
          status?: string
          template_id?: string
          unlock_reason?: string | null
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "form_instances_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "job_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_instances_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_instances_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_instances_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "form_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_instances_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "form_template_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      form_pdf_imports: {
        Row: {
          confidence: number | null
          created_at: string
          created_by: string
          id: string
          parsed_json: NonNullable<Json>
          source_document_id: string | null
          status: string
          template_id: string | null
        }
        ComputedFields: never
        Insert: {
          confidence?: number | null
          created_at?: string
          created_by: string
          id?: string
          parsed_json?: NonNullable<Json>
          source_document_id?: string | null
          status?: string
          template_id?: string | null
        }
        Update: {
          confidence?: number | null
          created_at?: string
          created_by?: string
          id?: string
          parsed_json?: NonNullable<Json>
          source_document_id?: string | null
          status?: string
          template_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_pdf_imports_source_document_id_fkey"
            columns: ["source_document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_pdf_imports_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      form_signatures: {
        Row: {
          id: string
          instance_id: string
          ip_address: string | null
          signature_data: string
          signed_at: string
          signer_name: string
          signer_role: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          instance_id: string
          ip_address?: string | null
          signature_data: string
          signed_at?: string
          signer_name: string
          signer_role?: string | null
        }
        Update: {
          id?: string
          instance_id?: string
          ip_address?: string | null
          signature_data?: string
          signed_at?: string
          signer_name?: string
          signer_role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "form_signatures_instance_id_fkey"
            columns: ["instance_id"]
            isOneToOne: false
            referencedRelation: "form_instances"
            referencedColumns: ["id"]
          },
        ]
      }
      form_template_versions: {
        Row: {
          created_at: string
          created_by: string
          fields: NonNullable<Json>
          id: string
          rules: NonNullable<Json>
          template_id: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          fields?: NonNullable<Json>
          id?: string
          rules?: NonNullable<Json>
          template_id: string
          version_number?: number
        }
        Update: {
          created_at?: string
          created_by?: string
          fields?: NonNullable<Json>
          id?: string
          rules?: NonNullable<Json>
          template_id?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "form_template_versions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      form_templates: {
        Row: {
          active_version_id: string | null
          allowed_roles: string[]
          archived_at: string | null
          available_in_customer_portal: boolean
          available_in_documents: boolean
          available_in_my_day: boolean
          available_in_projects: boolean
          category: string | null
          company_id: string | null
          created_at: string
          created_by: string
          deleted_at: string | null
          description: string | null
          form_type: string
          id: string
          internal_only: boolean
          is_active: boolean
          is_required: boolean
          required_before_billing: boolean
          required_before_completion: boolean
          required_for_job_types: string[]
          shareable_via_link: boolean
          title: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          active_version_id?: string | null
          allowed_roles?: string[]
          archived_at?: string | null
          available_in_customer_portal?: boolean
          available_in_documents?: boolean
          available_in_my_day?: boolean
          available_in_projects?: boolean
          category?: string | null
          company_id?: string | null
          created_at?: string
          created_by: string
          deleted_at?: string | null
          description?: string | null
          form_type?: string
          id?: string
          internal_only?: boolean
          is_active?: boolean
          is_required?: boolean
          required_before_billing?: boolean
          required_before_completion?: boolean
          required_for_job_types?: string[]
          shareable_via_link?: boolean
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          active_version_id?: string | null
          allowed_roles?: string[]
          archived_at?: string | null
          available_in_customer_portal?: boolean
          available_in_documents?: boolean
          available_in_my_day?: boolean
          available_in_projects?: boolean
          category?: string | null
          company_id?: string | null
          created_at?: string
          created_by?: string
          deleted_at?: string | null
          description?: string | null
          form_type?: string
          id?: string
          internal_only?: boolean
          is_active?: boolean
          is_required?: boolean
          required_before_billing?: boolean
          required_before_completion?: boolean
          required_for_job_types?: string[]
          shareable_via_link?: boolean
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "form_templates_active_version_fkey"
            columns: ["active_version_id"]
            isOneToOne: false
            referencedRelation: "form_template_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "form_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_action_items: {
        Row: {
          alert_id: string | null
          assignee_user_id: string | null
          client_request_id: string | null
          company_id: string
          completed_at: string | null
          completed_by: string | null
          compliance_audit_id: string | null
          compliance_finding_id: string | null
          compliance_inspection_id: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          due_date: string | null
          id: string
          incident_id: string | null
          internal_review_id: string | null
          priority: string
          risk_item_id: string | null
          risk_register_id: string | null
          source_type: string | null
          status: string
          submission_id: string | null
          title: string
          updated_at: string
          year_activity_id: string | null
        }
        ComputedFields: never
        Insert: {
          alert_id?: string | null
          assignee_user_id?: string | null
          client_request_id?: string | null
          company_id: string
          completed_at?: string | null
          completed_by?: string | null
          compliance_audit_id?: string | null
          compliance_finding_id?: string | null
          compliance_inspection_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          incident_id?: string | null
          internal_review_id?: string | null
          priority?: string
          risk_item_id?: string | null
          risk_register_id?: string | null
          source_type?: string | null
          status?: string
          submission_id?: string | null
          title: string
          updated_at?: string
          year_activity_id?: string | null
        }
        Update: {
          alert_id?: string | null
          assignee_user_id?: string | null
          client_request_id?: string | null
          company_id?: string
          completed_at?: string | null
          completed_by?: string | null
          compliance_audit_id?: string | null
          compliance_finding_id?: string | null
          compliance_inspection_id?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          incident_id?: string | null
          internal_review_id?: string | null
          priority?: string
          risk_item_id?: string | null
          risk_register_id?: string | null
          source_type?: string | null
          status?: string
          submission_id?: string | null
          title?: string
          updated_at?: string
          year_activity_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_action_items_alert_fk"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "worktime_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_compliance_audit_id_fkey"
            columns: ["compliance_audit_id"]
            isOneToOne: false
            referencedRelation: "compliance_audits"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_compliance_finding_id_fkey"
            columns: ["compliance_finding_id"]
            isOneToOne: false
            referencedRelation: "compliance_findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_compliance_inspection_id_fkey"
            columns: ["compliance_inspection_id"]
            isOneToOne: false
            referencedRelation: "compliance_inspections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_incident_fk"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "hms_incidents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_internal_review_id_fkey"
            columns: ["internal_review_id"]
            isOneToOne: false
            referencedRelation: "hms_internal_reviews"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_risk_item_id_fkey"
            columns: ["risk_item_id"]
            isOneToOne: false
            referencedRelation: "hms_risk_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_risk_register_id_fkey"
            columns: ["risk_register_id"]
            isOneToOne: false
            referencedRelation: "hms_risk_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "hms_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_action_items_year_activity_id_fkey"
            columns: ["year_activity_id"]
            isOneToOne: false
            referencedRelation: "hms_year_activities"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_area_catalog: {
        Row: {
          area_key: string
          category: string
          created_at: string
          description: string | null
          is_active: boolean
          label: string
          legal_reference: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area_key: string
          category: string
          created_at?: string
          description?: string | null
          is_active?: boolean
          label: string
          legal_reference?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          area_key?: string
          category?: string
          created_at?: string
          description?: string | null
          is_active?: boolean
          label?: string
          legal_reference?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      hms_area_suggestion_rules: {
        Row: {
          area_key: string
          building_types: string[] | null
          chemicals: boolean | null
          created_at: string
          ee_waste: boolean | null
          id: string
          is_active: boolean
          min_building_age_years: number | null
          near_electrical: boolean | null
          off_hours: boolean | null
          project_kinds: string[] | null
          rule_label: string
          score: number
          updated_at: string
          work_types: string[] | null
        }
        ComputedFields: never
        Insert: {
          area_key: string
          building_types?: string[] | null
          chemicals?: boolean | null
          created_at?: string
          ee_waste?: boolean | null
          id?: string
          is_active?: boolean
          min_building_age_years?: number | null
          near_electrical?: boolean | null
          off_hours?: boolean | null
          project_kinds?: string[] | null
          rule_label: string
          score?: number
          updated_at?: string
          work_types?: string[] | null
        }
        Update: {
          area_key?: string
          building_types?: string[] | null
          chemicals?: boolean | null
          created_at?: string
          ee_waste?: boolean | null
          id?: string
          is_active?: boolean
          min_building_age_years?: number | null
          near_electrical?: boolean | null
          off_hours?: boolean | null
          project_kinds?: string[] | null
          rule_label?: string
          score?: number
          updated_at?: string
          work_types?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_area_suggestion_rules_area_key_fkey"
            columns: ["area_key"]
            isOneToOne: false
            referencedRelation: "hms_area_catalog"
            referencedColumns: ["area_key"]
          },
        ]
      }
      hms_audit_log: {
        Row: {
          action: string
          company_id: string | null
          entity_id: string | null
          entity_type: string
          id: string
          payload: Json | null
          performed_at: string
          performed_by: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          company_id?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          payload?: Json | null
          performed_at?: string
          performed_by?: string | null
        }
        Update: {
          action?: string
          company_id?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          payload?: Json | null
          performed_at?: string
          performed_by?: string | null
        }
        Relationships: []
      }
      hms_chemical_acknowledgements: {
        Row: {
          acknowledged_at: string
          chemical_id: string
          company_id: string
          confirmation_text: string | null
          full_name: string | null
          id: string
          method: string
          person_id: string | null
          recipient_id: string | null
          sds_revision_date: string | null
          sds_version: string | null
          section_ids: string[]
          section_titles: string[]
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string
          chemical_id: string
          company_id: string
          confirmation_text?: string | null
          full_name?: string | null
          id?: string
          method?: string
          person_id?: string | null
          recipient_id?: string | null
          sds_revision_date?: string | null
          sds_version?: string | null
          section_ids?: string[]
          section_titles?: string[]
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          acknowledged_at?: string
          chemical_id?: string
          company_id?: string
          confirmation_text?: string | null
          full_name?: string | null
          id?: string
          method?: string
          person_id?: string | null
          recipient_id?: string | null
          sds_revision_date?: string | null
          sds_version?: string | null
          section_ids?: string[]
          section_titles?: string[]
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_chemical_acknowledgements_chemical_id_fkey"
            columns: ["chemical_id"]
            isOneToOne: false
            referencedRelation: "hms_chemicals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_chemical_acknowledgements_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_chemical_acknowledgements_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_chemical_acknowledgements_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "hms_chemical_recipients"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_chemical_distributions: {
        Row: {
          channels: string[]
          chemical_id: string
          company_id: string
          created_at: string
          id: string
          kind: string
          message: string | null
          recipient_count: number
          sds_revision_date: string | null
          sds_version: string | null
          section_ids: string[]
          section_titles: string[]
          sent_at: string
          sent_by: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          channels?: string[]
          chemical_id: string
          company_id: string
          created_at?: string
          id?: string
          kind?: string
          message?: string | null
          recipient_count?: number
          sds_revision_date?: string | null
          sds_version?: string | null
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string
          sent_by?: string | null
          subject?: string | null
        }
        Update: {
          channels?: string[]
          chemical_id?: string
          company_id?: string
          created_at?: string
          id?: string
          kind?: string
          message?: string | null
          recipient_count?: number
          sds_revision_date?: string | null
          sds_version?: string | null
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string
          sent_by?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_chemical_distributions_chemical_id_fkey"
            columns: ["chemical_id"]
            isOneToOne: false
            referencedRelation: "hms_chemicals"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_chemical_recipients: {
        Row: {
          ack_method: string | null
          acknowledged_at: string | null
          channel: string
          chemical_id: string
          company_id: string
          created_at: string
          delivery_error: string | null
          delivery_status: string
          distribution_id: string
          email: string | null
          expires_at: string
          first_opened_at: string | null
          full_name: string | null
          id: string
          last_opened_at: string | null
          last_reminder_at: string | null
          open_count: number
          person_id: string | null
          phone: string | null
          reminder_count: number
          sds_revision_date: string | null
          sds_version: string | null
          section_ids: string[]
          section_titles: string[]
          sent_at: string | null
          share_token: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ack_method?: string | null
          acknowledged_at?: string | null
          channel?: string
          chemical_id: string
          company_id: string
          created_at?: string
          delivery_error?: string | null
          delivery_status?: string
          distribution_id: string
          email?: string | null
          expires_at?: string
          first_opened_at?: string | null
          full_name?: string | null
          id?: string
          last_opened_at?: string | null
          last_reminder_at?: string | null
          open_count?: number
          person_id?: string | null
          phone?: string | null
          reminder_count?: number
          sds_revision_date?: string | null
          sds_version?: string | null
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string | null
          share_token?: string
          user_id?: string | null
        }
        Update: {
          ack_method?: string | null
          acknowledged_at?: string | null
          channel?: string
          chemical_id?: string
          company_id?: string
          created_at?: string
          delivery_error?: string | null
          delivery_status?: string
          distribution_id?: string
          email?: string | null
          expires_at?: string
          first_opened_at?: string | null
          full_name?: string | null
          id?: string
          last_opened_at?: string | null
          last_reminder_at?: string | null
          open_count?: number
          person_id?: string | null
          phone?: string | null
          reminder_count?: number
          sds_revision_date?: string | null
          sds_version?: string | null
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string | null
          share_token?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_chemical_recipients_chemical_id_fkey"
            columns: ["chemical_id"]
            isOneToOne: false
            referencedRelation: "hms_chemicals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_chemical_recipients_distribution_id_fkey"
            columns: ["distribution_id"]
            isOneToOne: false
            referencedRelation: "hms_chemical_distributions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_chemical_recipients_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_chemical_recipients_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_chemical_sections: {
        Row: {
          chemical_id: string
          company_id: string
          created_at: string
          id: string
          section_id: string
        }
        ComputedFields: never
        Insert: {
          chemical_id: string
          company_id: string
          created_at?: string
          id?: string
          section_id: string
        }
        Update: {
          chemical_id?: string
          company_id?: string
          created_at?: string
          id?: string
          section_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_chemical_sections_chemical_id_fkey"
            columns: ["chemical_id"]
            isOneToOne: false
            referencedRelation: "hms_chemicals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_chemical_sections_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_sections"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_chemicals: {
        Row: {
          audience_tags: string[]
          category: string | null
          company_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          first_aid: string | null
          h_statements: string[]
          hms_areas: string[]
          id: string
          is_high_risk: boolean
          locations: string[]
          manufacturer: string | null
          notes: string | null
          p_statements: string[]
          pictograms: string[]
          ppe_requirements: string | null
          product_name: string
          relevant_for_all: boolean
          requires_acknowledgement: boolean
          requires_sja: boolean
          requires_special_ppe: boolean
          requires_training: boolean
          sds_filename: string | null
          sds_path: string | null
          sds_revision_date: string | null
          sds_uploaded_at: string | null
          sds_version: string | null
          status: string
          storage_requirements: string | null
          supplier: string | null
          updated_at: string
          updated_by: string | null
          usage_area: string | null
          ventilation_requirements: string | null
          waste_handling: string | null
        }
        ComputedFields: never
        Insert: {
          audience_tags?: string[]
          category?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          first_aid?: string | null
          h_statements?: string[]
          hms_areas?: string[]
          id?: string
          is_high_risk?: boolean
          locations?: string[]
          manufacturer?: string | null
          notes?: string | null
          p_statements?: string[]
          pictograms?: string[]
          ppe_requirements?: string | null
          product_name: string
          relevant_for_all?: boolean
          requires_acknowledgement?: boolean
          requires_sja?: boolean
          requires_special_ppe?: boolean
          requires_training?: boolean
          sds_filename?: string | null
          sds_path?: string | null
          sds_revision_date?: string | null
          sds_uploaded_at?: string | null
          sds_version?: string | null
          status?: string
          storage_requirements?: string | null
          supplier?: string | null
          updated_at?: string
          updated_by?: string | null
          usage_area?: string | null
          ventilation_requirements?: string | null
          waste_handling?: string | null
        }
        Update: {
          audience_tags?: string[]
          category?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          first_aid?: string | null
          h_statements?: string[]
          hms_areas?: string[]
          id?: string
          is_high_risk?: boolean
          locations?: string[]
          manufacturer?: string | null
          notes?: string | null
          p_statements?: string[]
          pictograms?: string[]
          ppe_requirements?: string | null
          product_name?: string
          relevant_for_all?: boolean
          requires_acknowledgement?: boolean
          requires_sja?: boolean
          requires_special_ppe?: boolean
          requires_training?: boolean
          sds_filename?: string | null
          sds_path?: string | null
          sds_revision_date?: string | null
          sds_uploaded_at?: string | null
          sds_version?: string | null
          status?: string
          storage_requirements?: string | null
          supplier?: string | null
          updated_at?: string
          updated_by?: string | null
          usage_area?: string | null
          ventilation_requirements?: string | null
          waste_handling?: string | null
        }
        Relationships: []
      }
      hms_document_exports: {
        Row: {
          access_level: string
          cc_emails: string[]
          client_request_id: string
          company_id: string
          created_at: string
          created_by: string
          delivery_metadata: NonNullable<Json>
          downloaded_at: string | null
          email_body_snapshot: string | null
          events: NonNullable<Json>
          files: NonNullable<Json>
          id: string
          purpose: string
          recipient_email: string | null
          send_error: string | null
          sent_at: string | null
          sent_by: string | null
          source_module: string
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          access_level?: string
          cc_emails?: string[]
          client_request_id: string
          company_id: string
          created_at?: string
          created_by?: string
          delivery_metadata?: NonNullable<Json>
          downloaded_at?: string | null
          email_body_snapshot?: string | null
          events?: NonNullable<Json>
          files?: NonNullable<Json>
          id?: string
          purpose: string
          recipient_email?: string | null
          send_error?: string | null
          sent_at?: string | null
          sent_by?: string | null
          source_module?: string
          status?: string
          subject?: string | null
        }
        Update: {
          access_level?: string
          cc_emails?: string[]
          client_request_id?: string
          company_id?: string
          created_at?: string
          created_by?: string
          delivery_metadata?: NonNullable<Json>
          downloaded_at?: string | null
          email_body_snapshot?: string | null
          events?: NonNullable<Json>
          files?: NonNullable<Json>
          id?: string
          purpose?: string
          recipient_email?: string | null
          send_error?: string | null
          sent_at?: string | null
          sent_by?: string | null
          source_module?: string
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_document_exports_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_handbook_acknowledgements: {
        Row: {
          ack_scope: string | null
          acknowledged_at: string
          company_id: string
          confirmation_text: string | null
          confirmed_via: string | null
          handbook_id: string
          id: string
          ip_address: string | null
          method: string
          person_id: string | null
          recipient_id: string | null
          resource_snapshot: Json | null
          section_id: string | null
          user_agent: string | null
          user_id: string | null
          version_id: string
        }
        ComputedFields: never
        Insert: {
          ack_scope?: string | null
          acknowledged_at?: string
          company_id: string
          confirmation_text?: string | null
          confirmed_via?: string | null
          handbook_id: string
          id?: string
          ip_address?: string | null
          method?: string
          person_id?: string | null
          recipient_id?: string | null
          resource_snapshot?: Json | null
          section_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          version_id: string
        }
        Update: {
          ack_scope?: string | null
          acknowledged_at?: string
          company_id?: string
          confirmation_text?: string | null
          confirmed_via?: string | null
          handbook_id?: string
          id?: string
          ip_address?: string | null
          method?: string
          person_id?: string | null
          recipient_id?: string | null
          resource_snapshot?: Json | null
          section_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_handbook_acknowledgements_handbook_id_fkey"
            columns: ["handbook_id"]
            isOneToOne: false
            referencedRelation: "hms_handbooks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_acknowledgements_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_acknowledgements_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_acknowledgements_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_recipients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_acknowledgements_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_acknowledgements_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_handbook_distributions: {
        Row: {
          channels: string[]
          chemical_ids: string[]
          chemical_snapshot: NonNullable<Json>
          company_id: string
          created_at: string
          handbook_id: string
          id: string
          included_resources: NonNullable<Json>
          kind: string
          message: string | null
          recipient_count: number
          scope: string
          section_ids: string[]
          section_titles: string[]
          sent_at: string
          sent_by: string | null
          subject: string | null
          version_id: string
          version_number: number | null
        }
        ComputedFields: never
        Insert: {
          channels?: string[]
          chemical_ids?: string[]
          chemical_snapshot?: NonNullable<Json>
          company_id: string
          created_at?: string
          handbook_id: string
          id?: string
          included_resources?: NonNullable<Json>
          kind?: string
          message?: string | null
          recipient_count?: number
          scope?: string
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string
          sent_by?: string | null
          subject?: string | null
          version_id: string
          version_number?: number | null
        }
        Update: {
          channels?: string[]
          chemical_ids?: string[]
          chemical_snapshot?: NonNullable<Json>
          company_id?: string
          created_at?: string
          handbook_id?: string
          id?: string
          included_resources?: NonNullable<Json>
          kind?: string
          message?: string | null
          recipient_count?: number
          scope?: string
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string
          sent_by?: string | null
          subject?: string | null
          version_id?: string
          version_number?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_handbook_distributions_handbook_id_fkey"
            columns: ["handbook_id"]
            isOneToOne: false
            referencedRelation: "hms_handbooks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_distributions_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_handbook_recipients: {
        Row: {
          ack_method: string | null
          acknowledged_at: string | null
          channel: string
          chemical_ids: string[]
          chemical_snapshot: NonNullable<Json>
          company_id: string
          created_at: string
          delivery_error: string | null
          delivery_status: string
          distribution_id: string
          email: string | null
          expires_at: string
          first_opened_at: string | null
          full_name: string | null
          handbook_id: string
          id: string
          included_resources: NonNullable<Json>
          last_opened_at: string | null
          last_reminder_at: string | null
          open_count: number
          person_id: string | null
          phone: string | null
          reminder_count: number
          section_ids: string[]
          section_titles: string[]
          sent_at: string | null
          share_token: string
          user_id: string | null
          version_id: string
        }
        ComputedFields: never
        Insert: {
          ack_method?: string | null
          acknowledged_at?: string | null
          channel?: string
          chemical_ids?: string[]
          chemical_snapshot?: NonNullable<Json>
          company_id: string
          created_at?: string
          delivery_error?: string | null
          delivery_status?: string
          distribution_id: string
          email?: string | null
          expires_at?: string
          first_opened_at?: string | null
          full_name?: string | null
          handbook_id: string
          id?: string
          included_resources?: NonNullable<Json>
          last_opened_at?: string | null
          last_reminder_at?: string | null
          open_count?: number
          person_id?: string | null
          phone?: string | null
          reminder_count?: number
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string | null
          share_token?: string
          user_id?: string | null
          version_id: string
        }
        Update: {
          ack_method?: string | null
          acknowledged_at?: string | null
          channel?: string
          chemical_ids?: string[]
          chemical_snapshot?: NonNullable<Json>
          company_id?: string
          created_at?: string
          delivery_error?: string | null
          delivery_status?: string
          distribution_id?: string
          email?: string | null
          expires_at?: string
          first_opened_at?: string | null
          full_name?: string | null
          handbook_id?: string
          id?: string
          included_resources?: NonNullable<Json>
          last_opened_at?: string | null
          last_reminder_at?: string | null
          open_count?: number
          person_id?: string | null
          phone?: string | null
          reminder_count?: number
          section_ids?: string[]
          section_titles?: string[]
          sent_at?: string | null
          share_token?: string
          user_id?: string | null
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_handbook_recipients_distribution_id_fkey"
            columns: ["distribution_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_distributions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_recipients_handbook_id_fkey"
            columns: ["handbook_id"]
            isOneToOne: false
            referencedRelation: "hms_handbooks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_recipients_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_recipients_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_recipients_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_handbook_sections: {
        Row: {
          body: string | null
          chemical_ids: string[]
          coverage_areas: string[]
          created_at: string
          heading: string
          hms_areas: string[]
          id: string
          is_mandatory: boolean
          ordering: number
          parent_id: string | null
          resource_links: NonNullable<Json>
          updated_at: string
          version_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          chemical_ids?: string[]
          coverage_areas?: string[]
          created_at?: string
          heading: string
          hms_areas?: string[]
          id?: string
          is_mandatory?: boolean
          ordering?: number
          parent_id?: string | null
          resource_links?: NonNullable<Json>
          updated_at?: string
          version_id: string
        }
        Update: {
          body?: string | null
          chemical_ids?: string[]
          coverage_areas?: string[]
          created_at?: string
          heading?: string
          hms_areas?: string[]
          id?: string
          is_mandatory?: boolean
          ordering?: number
          parent_id?: string | null
          resource_links?: NonNullable<Json>
          updated_at?: string
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_handbook_sections_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_handbook_sections_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_handbook_versions: {
        Row: {
          changelog: string | null
          company_id: string
          created_at: string
          created_by: string | null
          handbook_id: string
          id: string
          published_at: string | null
          published_by: string | null
          requires_acknowledgement: boolean
          status: string
          updated_at: string
          version_number: number
        }
        ComputedFields: never
        Insert: {
          changelog?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          handbook_id: string
          id?: string
          published_at?: string | null
          published_by?: string | null
          requires_acknowledgement?: boolean
          status?: string
          updated_at?: string
          version_number: number
        }
        Update: {
          changelog?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          handbook_id?: string
          id?: string
          published_at?: string | null
          published_by?: string | null
          requires_acknowledgement?: boolean
          status?: string
          updated_at?: string
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "hms_handbook_versions_handbook_id_fkey"
            columns: ["handbook_id"]
            isOneToOne: false
            referencedRelation: "hms_handbooks"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_handbooks: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          current_version_id: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          handbook_type: string
          id: string
          kind: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          current_version_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          handbook_type?: string
          id?: string
          kind?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          current_version_id?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          handbook_type?: string
          id?: string
          kind?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_handbooks_current_version_fk"
            columns: ["current_version_id"]
            isOneToOne: false
            referencedRelation: "hms_handbook_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_incident_comments: {
        Row: {
          attachments: Json | null
          author_id: string
          body: string
          company_id: string
          created_at: string
          id: string
          incident_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: Json | null
          author_id: string
          body: string
          company_id: string
          created_at?: string
          id?: string
          incident_id: string
        }
        Update: {
          attachments?: Json | null
          author_id?: string
          body?: string
          company_id?: string
          created_at?: string
          id?: string
          incident_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_incident_comments_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "hms_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_incident_status_log: {
        Row: {
          changed_by: string | null
          company_id: string
          created_at: string
          from_status: string | null
          id: string
          incident_id: string
          reason: string | null
          to_status: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          company_id: string
          created_at?: string
          from_status?: string | null
          id?: string
          incident_id: string
          reason?: string | null
          to_status: string
        }
        Update: {
          changed_by?: string | null
          company_id?: string
          created_at?: string
          from_status?: string | null
          id?: string
          incident_id?: string
          reason?: string | null
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_incident_status_log_incident_id_fkey"
            columns: ["incident_id"]
            isOneToOne: false
            referencedRelation: "hms_incidents"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_incidents: {
        Row: {
          assigned_to: string | null
          attachments: NonNullable<Json>
          chemical_id: string | null
          chemical_issue_type: string | null
          closed_at: string | null
          closed_by: string | null
          closed_reason: string | null
          closure_notes: string | null
          company_id: string
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          due_date: string | null
          id: string
          incident_type: string
          location: string | null
          occurred_at: string
          project_id: string | null
          proposed_action: string | null
          reported_by: string | null
          severity: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          attachments?: NonNullable<Json>
          chemical_id?: string | null
          chemical_issue_type?: string | null
          closed_at?: string | null
          closed_by?: string | null
          closed_reason?: string | null
          closure_notes?: string | null
          company_id: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          incident_type: string
          location?: string | null
          occurred_at?: string
          project_id?: string | null
          proposed_action?: string | null
          reported_by?: string | null
          severity?: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          attachments?: NonNullable<Json>
          chemical_id?: string | null
          chemical_issue_type?: string | null
          closed_at?: string | null
          closed_by?: string | null
          closed_reason?: string | null
          closure_notes?: string | null
          company_id?: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          incident_type?: string
          location?: string | null
          occurred_at?: string
          project_id?: string | null
          proposed_action?: string | null
          reported_by?: string | null
          severity?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_incidents_chemical_id_fkey"
            columns: ["chemical_id"]
            isOneToOne: false
            referencedRelation: "hms_chemicals"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_internal_reviews: {
        Row: {
          answers: NonNullable<Json>
          auto_snapshot: NonNullable<Json>
          company_id: string
          completed_at: string | null
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          id: string
          period_year: number
          previous_review_id: string | null
          signed_at: string | null
          signed_by: string | null
          status: string
          title: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          auto_snapshot?: NonNullable<Json>
          company_id: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          period_year: number
          previous_review_id?: string | null
          signed_at?: string | null
          signed_by?: string | null
          status?: string
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          answers?: NonNullable<Json>
          auto_snapshot?: NonNullable<Json>
          company_id?: string
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          id?: string
          period_year?: number
          previous_review_id?: string | null
          signed_at?: string | null
          signed_by?: string | null
          status?: string
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "hms_internal_reviews_previous_review_id_fkey"
            columns: ["previous_review_id"]
            isOneToOne: false
            referencedRelation: "hms_internal_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_readiness_overrides: {
        Row: {
          comment: string | null
          company_id: string
          created_at: string
          created_by: string | null
          decision: string
          event_id: string
          id: string
          person_id: string | null
          requirement_key: string
          requirement_label: string | null
          risk_tags: string[]
          technician_name: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          decision?: string
          event_id: string
          id?: string
          person_id?: string | null
          requirement_key: string
          requirement_label?: string | null
          risk_tags?: string[]
          technician_name?: string | null
          user_id?: string | null
        }
        Update: {
          comment?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          decision?: string
          event_id?: string
          id?: string
          person_id?: string | null
          requirement_key?: string
          requirement_label?: string | null
          risk_tags?: string[]
          technician_name?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_readiness_overrides_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_risk_assessments: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          id: string
          project_id: string | null
          status: string
          submission_id: string | null
          template_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          project_id?: string | null
          status?: string
          submission_id?: string | null
          template_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          id?: string
          project_id?: string | null
          status?: string
          submission_id?: string | null
          template_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_risk_assessments_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "hms_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_risk_assessments_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "hms_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_risk_items: {
        Row: {
          ai_generated: boolean
          assessment_id: string
          company_id: string
          consequence: number
          created_at: string
          description: string
          hms_areas: string[]
          id: string
          probability: number
          proposed_action: string | null
          score: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean
          assessment_id: string
          company_id: string
          consequence?: number
          created_at?: string
          description: string
          hms_areas?: string[]
          id?: string
          probability?: number
          proposed_action?: string | null
          score?: never
          status?: string
          updated_at?: string
        }
        Update: {
          ai_generated?: boolean
          assessment_id?: string
          company_id?: string
          consequence?: number
          created_at?: string
          description?: string
          hms_areas?: string[]
          id?: string
          probability?: number
          proposed_action?: string | null
          score?: never
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_risk_items_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "hms_risk_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_risk_register: {
        Row: {
          area: string
          chemical_ids: string[]
          company_id: string
          consequence: number
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          event_description: string | null
          existing_measures: string | null
          handbook_section_ids: string[]
          hazard: string
          hms_areas: string[]
          id: string
          new_measures: string | null
          next_review_date: string | null
          probability: number
          residual_comment: string | null
          residual_review_required: boolean
          residual_reviewed_at: string | null
          residual_reviewed_by: string | null
          responsible_user_id: string | null
          rest_konsekvens: number | null
          rest_sannsynlighet: number | null
          rest_score: number | null
          score: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          area: string
          chemical_ids?: string[]
          company_id: string
          consequence?: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          event_description?: string | null
          existing_measures?: string | null
          handbook_section_ids?: string[]
          hazard: string
          hms_areas?: string[]
          id?: string
          new_measures?: string | null
          next_review_date?: string | null
          probability?: number
          residual_comment?: string | null
          residual_review_required?: boolean
          residual_reviewed_at?: string | null
          residual_reviewed_by?: string | null
          responsible_user_id?: string | null
          rest_konsekvens?: number | null
          rest_sannsynlighet?: number | null
          rest_score?: never
          score?: never
          status?: string
          updated_at?: string
        }
        Update: {
          area?: string
          chemical_ids?: string[]
          company_id?: string
          consequence?: number
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          event_description?: string | null
          existing_measures?: string | null
          handbook_section_ids?: string[]
          hazard?: string
          hms_areas?: string[]
          id?: string
          new_measures?: string | null
          next_review_date?: string | null
          probability?: number
          residual_comment?: string | null
          residual_review_required?: boolean
          residual_reviewed_at?: string | null
          residual_reviewed_by?: string | null
          responsible_user_id?: string | null
          rest_konsekvens?: number | null
          rest_sannsynlighet?: number | null
          rest_score?: never
          score?: never
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      hms_submission_answers: {
        Row: {
          created_at: string
          id: string
          item_id: string | null
          item_key: string | null
          photos: string[] | null
          submission_id: string
          updated_at: string
          value: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          item_id?: string | null
          item_key?: string | null
          photos?: string[] | null
          submission_id: string
          updated_at?: string
          value?: Json | null
        }
        Update: {
          created_at?: string
          id?: string
          item_id?: string | null
          item_key?: string | null
          photos?: string[] | null
          submission_id?: string
          updated_at?: string
          value?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_submission_answers_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "hms_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_submission_participants: {
        Row: {
          created_at: string
          display_name: string
          id: string
          role: string | null
          signature_id: string | null
          signed_at: string | null
          submission_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          id?: string
          role?: string | null
          signature_id?: string | null
          signed_at?: string | null
          submission_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          role?: string | null
          signature_id?: string | null
          signed_at?: string | null
          submission_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_submission_participants_signature_id_fkey"
            columns: ["signature_id"]
            isOneToOne: false
            referencedRelation: "hms_submission_signatures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_submission_participants_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "hms_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_submission_signatures: {
        Row: {
          confirmation_text: string
          id: string
          ip_address: string | null
          participant_id: string | null
          role_label: string | null
          signature_data: string | null
          signature_type: string
          signed_at: string
          signer_name: string
          signer_user_id: string | null
          submission_id: string
          template_version: number
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          confirmation_text?: string
          id?: string
          ip_address?: string | null
          participant_id?: string | null
          role_label?: string | null
          signature_data?: string | null
          signature_type?: string
          signed_at?: string
          signer_name: string
          signer_user_id?: string | null
          submission_id: string
          template_version?: number
          user_agent?: string | null
        }
        Update: {
          confirmation_text?: string
          id?: string
          ip_address?: string | null
          participant_id?: string | null
          role_label?: string | null
          signature_data?: string | null
          signature_type?: string
          signed_at?: string
          signer_name?: string
          signer_user_id?: string | null
          submission_id?: string
          template_version?: number
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hms_submission_signatures_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "hms_submission_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_submission_signatures_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "hms_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_submissions: {
        Row: {
          client_request_id: string | null
          company_id: string
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          event_id: string | null
          gps_lat: number | null
          gps_lng: number | null
          hms_areas: string[]
          id: string
          kind: string | null
          location: string | null
          project_id: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_at: string | null
          submitted_by: string | null
          template_id: string | null
          template_snapshot: Json | null
          template_version: number
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_request_id?: string | null
          company_id: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          event_id?: string | null
          gps_lat?: number | null
          gps_lng?: number | null
          hms_areas?: string[]
          id?: string
          kind?: string | null
          location?: string | null
          project_id?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
          template_id?: string | null
          template_snapshot?: Json | null
          template_version?: number
          title?: string | null
          updated_at?: string
        }
        Update: {
          client_request_id?: string | null
          company_id?: string
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          event_id?: string | null
          gps_lat?: number | null
          gps_lng?: number | null
          hms_areas?: string[]
          id?: string
          kind?: string | null
          location?: string | null
          project_id?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string | null
          submitted_by?: string | null
          template_id?: string | null
          template_snapshot?: Json | null
          template_version?: number
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_submissions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "hms_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_template_items: {
        Row: {
          ai_hint: string | null
          created_at: string
          help_text: string | null
          hms_areas: string[]
          id: string
          is_required: boolean
          item_type: string
          label: string
          options: Json | null
          ordering: number
          requires_chemicals: boolean | null
          requires_ee_waste: boolean | null
          requires_min_building_age_years: number | null
          requires_near_electrical: boolean | null
          requires_off_hours: boolean | null
          section_id: string
          suggested_building_types: string[]
          suggested_project_kinds: string[]
          suggested_work_types: string[]
          template_id: string
        }
        ComputedFields: never
        Insert: {
          ai_hint?: string | null
          created_at?: string
          help_text?: string | null
          hms_areas?: string[]
          id?: string
          is_required?: boolean
          item_type: string
          label: string
          options?: Json | null
          ordering?: number
          requires_chemicals?: boolean | null
          requires_ee_waste?: boolean | null
          requires_min_building_age_years?: number | null
          requires_near_electrical?: boolean | null
          requires_off_hours?: boolean | null
          section_id: string
          suggested_building_types?: string[]
          suggested_project_kinds?: string[]
          suggested_work_types?: string[]
          template_id: string
        }
        Update: {
          ai_hint?: string | null
          created_at?: string
          help_text?: string | null
          hms_areas?: string[]
          id?: string
          is_required?: boolean
          item_type?: string
          label?: string
          options?: Json | null
          ordering?: number
          requires_chemicals?: boolean | null
          requires_ee_waste?: boolean | null
          requires_min_building_age_years?: number | null
          requires_near_electrical?: boolean | null
          requires_off_hours?: boolean | null
          section_id?: string
          suggested_building_types?: string[]
          suggested_project_kinds?: string[]
          suggested_work_types?: string[]
          template_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_template_items_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "hms_template_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_template_items_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "hms_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_template_sections: {
        Row: {
          created_at: string
          description: string | null
          id: string
          ordering: number
          template_id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          ordering?: number
          template_id: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          ordering?: number
          template_id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_template_sections_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "hms_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      hms_templates: {
        Row: {
          category: string
          company_id: string
          created_at: string
          created_by: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          hms_areas: string[]
          id: string
          is_active: boolean
          kind: string
          name: string
          requires_chemicals: boolean | null
          requires_ee_waste: boolean | null
          requires_min_building_age_years: number | null
          requires_near_electrical: boolean | null
          requires_off_hours: boolean | null
          suggested_building_types: string[]
          suggested_project_kinds: string[]
          suggested_work_types: string[]
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          category?: string
          company_id: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          hms_areas?: string[]
          id?: string
          is_active?: boolean
          kind: string
          name: string
          requires_chemicals?: boolean | null
          requires_ee_waste?: boolean | null
          requires_min_building_age_years?: number | null
          requires_near_electrical?: boolean | null
          requires_off_hours?: boolean | null
          suggested_building_types?: string[]
          suggested_project_kinds?: string[]
          suggested_work_types?: string[]
          updated_at?: string
          version?: number
        }
        Update: {
          category?: string
          company_id?: string
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          hms_areas?: string[]
          id?: string
          is_active?: boolean
          kind?: string
          name?: string
          requires_chemicals?: boolean | null
          requires_ee_waste?: boolean | null
          requires_min_building_age_years?: number | null
          requires_near_electrical?: boolean | null
          requires_off_hours?: boolean | null
          suggested_building_types?: string[]
          suggested_project_kinds?: string[]
          suggested_work_types?: string[]
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      hms_year_activities: {
        Row: {
          category: string
          comment: string | null
          company_id: string
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          custom_interval_days: number | null
          deleted_at: string | null
          deleted_by: string | null
          deputy_user_id: string | null
          documentation: string | null
          due_date: string
          frequency: string
          id: string
          linked_audit_id: string | null
          linked_risk_id: string | null
          linked_submission_id: string | null
          linked_template_id: string | null
          name: string
          previous_activity_id: string | null
          responsible_user_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          comment?: string | null
          company_id: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          custom_interval_days?: number | null
          deleted_at?: string | null
          deleted_by?: string | null
          deputy_user_id?: string | null
          documentation?: string | null
          due_date: string
          frequency?: string
          id?: string
          linked_audit_id?: string | null
          linked_risk_id?: string | null
          linked_submission_id?: string | null
          linked_template_id?: string | null
          name: string
          previous_activity_id?: string | null
          responsible_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          category?: string
          comment?: string | null
          company_id?: string
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          custom_interval_days?: number | null
          deleted_at?: string | null
          deleted_by?: string | null
          deputy_user_id?: string | null
          documentation?: string | null
          due_date?: string
          frequency?: string
          id?: string
          linked_audit_id?: string | null
          linked_risk_id?: string | null
          linked_submission_id?: string | null
          linked_template_id?: string | null
          name?: string
          previous_activity_id?: string | null
          responsible_user_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hms_year_activities_linked_risk_id_fkey"
            columns: ["linked_risk_id"]
            isOneToOne: false
            referencedRelation: "hms_risk_register"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_year_activities_linked_submission_id_fkey"
            columns: ["linked_submission_id"]
            isOneToOne: false
            referencedRelation: "hms_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hms_year_activities_previous_activity_id_fkey"
            columns: ["previous_activity_id"]
            isOneToOne: false
            referencedRelation: "hms_year_activities"
            referencedColumns: ["id"]
          },
        ]
      }
      hub_calendar_diagnostic_runs: {
        Row: {
          app_roles: string[]
          checks: NonNullable<Json>
          id: string
          overall: string
          run_at: string
          run_by: string
        }
        ComputedFields: never
        Insert: {
          app_roles?: string[]
          checks?: NonNullable<Json>
          id?: string
          overall: string
          run_at?: string
          run_by: string
        }
        Update: {
          app_roles?: string[]
          checks?: NonNullable<Json>
          id?: string
          overall?: string
          run_at?: string
          run_by?: string
        }
        Relationships: []
      }
      hub_calendar_write_pilot_runs: {
        Row: {
          cleanup_state: string
          finished_at: string | null
          graph_event_id: string | null
          id: string
          idempotency_key: string
          mailbox: string
          overall: string
          run_by: string
          started_at: string
          steps: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cleanup_state?: string
          finished_at?: string | null
          graph_event_id?: string | null
          id?: string
          idempotency_key: string
          mailbox: string
          overall?: string
          run_by: string
          started_at?: string
          steps?: NonNullable<Json>
        }
        Update: {
          cleanup_state?: string
          finished_at?: string | null
          graph_event_id?: string | null
          id?: string
          idempotency_key?: string
          mailbox?: string
          overall?: string
          run_by?: string
          started_at?: string
          steps?: NonNullable<Json>
        }
        Relationships: []
      }
      hub_outlook_event_links: {
        Row: {
          company_id: string
          conflict_reason: string | null
          created_at: string
          dedup_key: string
          hub_version: string | null
          id: string
          last_attempt_at: string | null
          last_error: string | null
          mailbox: string
          outlook_change_key: string | null
          outlook_event_id: string | null
          outlook_snapshot: Json | null
          state: string
          task_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          conflict_reason?: string | null
          created_at?: string
          dedup_key: string
          hub_version?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          mailbox: string
          outlook_change_key?: string | null
          outlook_event_id?: string | null
          outlook_snapshot?: Json | null
          state?: string
          task_id: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          conflict_reason?: string | null
          created_at?: string
          dedup_key?: string
          hub_version?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          mailbox?: string
          outlook_change_key?: string | null
          outlook_event_id?: string | null
          outlook_snapshot?: Json | null
          state?: string
          task_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      hub_outlook_sync_log: {
        Row: {
          action: string
          company_id: string | null
          created_at: string
          detail: Json | null
          direction: string
          dry_run: boolean
          id: string
          link_id: string | null
          mailbox: string | null
          task_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          company_id?: string | null
          created_at?: string
          detail?: Json | null
          direction: string
          dry_run: boolean
          id?: string
          link_id?: string | null
          mailbox?: string | null
          task_id?: string | null
        }
        Update: {
          action?: string
          company_id?: string | null
          created_at?: string
          detail?: Json | null
          direction?: string
          dry_run?: boolean
          id?: string
          link_id?: string | null
          mailbox?: string | null
          task_id?: string | null
        }
        Relationships: []
      }
      hub_outlook_sync_settings: {
        Row: {
          dry_run: boolean
          enabled: boolean
          id: boolean
          inbound_enabled: boolean
          pilot_mailboxes: string[]
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          dry_run?: boolean
          enabled?: boolean
          id?: boolean
          inbound_enabled?: boolean
          pilot_mailboxes?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          dry_run?: boolean
          enabled?: boolean
          id?: boolean
          inbound_enabled?: boolean
          pilot_mailboxes?: string[]
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      image_text_extracts: {
        Row: {
          created_at: string
          detected_entities: Json | null
          extracted_text: string | null
          file_id: string | null
          id: string
          post_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detected_entities?: Json | null
          extracted_text?: string | null
          file_id?: string | null
          id?: string
          post_id: string
        }
        Update: {
          created_at?: string
          detected_entities?: Json | null
          extracted_text?: string | null
          file_id?: string | null
          id?: string
          post_id?: string
        }
        Relationships: []
      }
      import_logs: {
        Row: {
          created_at: string
          created_count: number
          failed_count: number
          file_hash: string | null
          file_name: string
          id: string
          ignored_count: number
          import_type: string
          imported_at: string
          imported_by: string
          status: string
          summary_json: Json | null
          total_rows: number
          updated_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_count?: number
          failed_count?: number
          file_hash?: string | null
          file_name: string
          id?: string
          ignored_count?: number
          import_type: string
          imported_at?: string
          imported_by: string
          status?: string
          summary_json?: Json | null
          total_rows?: number
          updated_count?: number
        }
        Update: {
          created_at?: string
          created_count?: number
          failed_count?: number
          file_hash?: string | null
          file_name?: string
          id?: string
          ignored_count?: number
          import_type?: string
          imported_at?: string
          imported_by?: string
          status?: string
          summary_json?: Json | null
          total_rows?: number
          updated_count?: number
        }
        Relationships: []
      }
      import_results: {
        Row: {
          action_taken: string
          created_at: string
          entity_type: string
          external_key: string | null
          id: string
          import_log_id: string
          message: string | null
          raw_payload_json: Json | null
          resolved_entity_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          action_taken: string
          created_at?: string
          entity_type: string
          external_key?: string | null
          id?: string
          import_log_id: string
          message?: string | null
          raw_payload_json?: Json | null
          resolved_entity_id?: string | null
          status?: string
        }
        Update: {
          action_taken?: string
          created_at?: string
          entity_type?: string
          external_key?: string | null
          id?: string
          import_log_id?: string
          message?: string | null
          raw_payload_json?: Json | null
          resolved_entity_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "import_results_import_log_id_fkey"
            columns: ["import_log_id"]
            isOneToOne: false
            referencedRelation: "import_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      inbox_messages: {
        Row: {
          ai_category: string | null
          ai_confidence: number | null
          assigned_at: string | null
          assigned_user_id: string | null
          body_full: string | null
          body_preview: string | null
          company_id: string | null
          created_at: string
          external_id: string
          fetched_by: string | null
          from_email: string | null
          from_name: string | null
          has_attachments: boolean
          id: string
          linked_lead_id: string | null
          linked_project_id: string | null
          mailbox_address: string | null
          owner_user_id: string | null
          participant_user_ids: string[] | null
          received_at: string
          status: string
          subject: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          ai_category?: string | null
          ai_confidence?: number | null
          assigned_at?: string | null
          assigned_user_id?: string | null
          body_full?: string | null
          body_preview?: string | null
          company_id?: string | null
          created_at?: string
          external_id: string
          fetched_by?: string | null
          from_email?: string | null
          from_name?: string | null
          has_attachments?: boolean
          id?: string
          linked_lead_id?: string | null
          linked_project_id?: string | null
          mailbox_address?: string | null
          owner_user_id?: string | null
          participant_user_ids?: string[] | null
          received_at?: string
          status?: string
          subject?: string
          visibility?: string
        }
        Update: {
          ai_category?: string | null
          ai_confidence?: number | null
          assigned_at?: string | null
          assigned_user_id?: string | null
          body_full?: string | null
          body_preview?: string | null
          company_id?: string | null
          created_at?: string
          external_id?: string
          fetched_by?: string | null
          from_email?: string | null
          from_name?: string | null
          has_attachments?: boolean
          id?: string
          linked_lead_id?: string | null
          linked_project_id?: string | null
          mailbox_address?: string | null
          owner_user_id?: string | null
          participant_user_ids?: string[] | null
          received_at?: string
          status?: string
          subject?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "inbox_messages_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inbox_messages_linked_lead_id_fkey"
            columns: ["linked_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inbox_messages_linked_project_id_fkey"
            columns: ["linked_project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_companies: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          operating_profile: string
          org_number: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          operating_profile?: string
          org_number?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          operating_profile?: string
          org_number?: string | null
        }
        Relationships: []
      }
      invoice_basis: {
        Row: {
          approved_at: string
          approved_by_name: string | null
          approved_by_portal_user_id: string | null
          approved_version: number | null
          company_id: string
          created_at: string
          customer_id: string | null
          customer_name: string
          deviation_count: number | null
          deviation_notes: string | null
          id: string
          notes: string | null
          project_id: string
          report_count: number | null
          sent_to_billing_at: string | null
          sent_to_billing_by: string | null
          service_journal_id: string | null
          status: string
          technician_count: number | null
          technician_names: string[] | null
          total_hours: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at: string
          approved_by_name?: string | null
          approved_by_portal_user_id?: string | null
          approved_version?: number | null
          company_id: string
          created_at?: string
          customer_id?: string | null
          customer_name: string
          deviation_count?: number | null
          deviation_notes?: string | null
          id?: string
          notes?: string | null
          project_id: string
          report_count?: number | null
          sent_to_billing_at?: string | null
          sent_to_billing_by?: string | null
          service_journal_id?: string | null
          status?: string
          technician_count?: number | null
          technician_names?: string[] | null
          total_hours?: number | null
          updated_at?: string
        }
        Update: {
          approved_at?: string
          approved_by_name?: string | null
          approved_by_portal_user_id?: string | null
          approved_version?: number | null
          company_id?: string
          created_at?: string
          customer_id?: string | null
          customer_name?: string
          deviation_count?: number | null
          deviation_notes?: string | null
          id?: string
          notes?: string | null
          project_id?: string
          report_count?: number | null
          sent_to_billing_at?: string | null
          sent_to_billing_by?: string | null
          service_journal_id?: string | null
          status?: string
          technician_count?: number | null
          technician_names?: string[] | null
          total_hours?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_basis_approved_by_portal_user_id_fkey"
            columns: ["approved_by_portal_user_id"]
            isOneToOne: false
            referencedRelation: "customer_portal_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_basis_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_basis_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_basis_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_basis_service_journal_id_fkey"
            columns: ["service_journal_id"]
            isOneToOne: true
            referencedRelation: "service_journals"
            referencedColumns: ["id"]
          },
        ]
      }
      job_approvals: {
        Row: {
          comment: string | null
          created_at: string
          expires_at: string
          id: string
          job_id: string
          last_reminded_at: string | null
          outlook_event_id: string | null
          proposed_end: string | null
          proposed_start: string | null
          reminder_config: Json | null
          reminder_count: number
          reminder_profile: string
          reminders_paused: boolean
          responded_at: string | null
          response_required: boolean
          schedule_signature: string | null
          status: string
          technician_user_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          job_id: string
          last_reminded_at?: string | null
          outlook_event_id?: string | null
          proposed_end?: string | null
          proposed_start?: string | null
          reminder_config?: Json | null
          reminder_count?: number
          reminder_profile?: string
          reminders_paused?: boolean
          responded_at?: string | null
          response_required?: boolean
          schedule_signature?: string | null
          status?: string
          technician_user_id: string
          token?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          job_id?: string
          last_reminded_at?: string | null
          outlook_event_id?: string | null
          proposed_end?: string | null
          proposed_start?: string | null
          reminder_config?: Json | null
          reminder_count?: number
          reminder_profile?: string
          reminders_paused?: boolean
          responded_at?: string | null
          response_required?: boolean
          schedule_signature?: string | null
          status?: string
          technician_user_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_approvals_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      job_calendar_audit: {
        Row: {
          action: string
          created_at: string
          failures_count: number
          finished_at: string | null
          id: string
          job_id: string
          operation_id: string
          override_conflicts: boolean
          performed_by: string
          started_at: string
          successes_count: number
          summary: Json | null
          technicians_count: number
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          failures_count?: number
          finished_at?: string | null
          id?: string
          job_id: string
          operation_id: string
          override_conflicts?: boolean
          performed_by: string
          started_at?: string
          successes_count?: number
          summary?: Json | null
          technicians_count?: number
        }
        Update: {
          action?: string
          created_at?: string
          failures_count?: number
          finished_at?: string | null
          id?: string
          job_id?: string
          operation_id?: string
          override_conflicts?: boolean
          performed_by?: string
          started_at?: string
          successes_count?: number
          summary?: Json | null
          technicians_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "job_calendar_audit_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      job_calendar_daily_operations: {
        Row: {
          company_id: string
          created_at: string
          event_id: string
          finished_at: string | null
          graph_change_key: string | null
          graph_event_id: string | null
          http_status: number | null
          id: string
          kind: string
          mailbox: string
          operation_key: string
          payload: NonNullable<Json>
          state: string
          technician_id: string
          verification_source: string | null
          work_date: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          event_id: string
          finished_at?: string | null
          graph_change_key?: string | null
          graph_event_id?: string | null
          http_status?: number | null
          id?: string
          kind: string
          mailbox: string
          operation_key: string
          payload: NonNullable<Json>
          state?: string
          technician_id: string
          verification_source?: string | null
          work_date: string
        }
        Update: {
          company_id?: string
          created_at?: string
          event_id?: string
          finished_at?: string | null
          graph_change_key?: string | null
          graph_event_id?: string | null
          http_status?: number | null
          id?: string
          kind?: string
          mailbox?: string
          operation_key?: string
          payload?: NonNullable<Json>
          state?: string
          technician_id?: string
          verification_source?: string | null
          work_date?: string
        }
        Relationships: []
      }
      job_calendar_day_links: {
        Row: {
          created_at: string
          end_at: string
          event_id: string
          id: string
          idempotency_key: string
          last_error: string | null
          last_synced_at: string | null
          outlook_event_id: string | null
          start_at: string
          status: string
          technician_id: string
          updated_at: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_at: string
          event_id: string
          id?: string
          idempotency_key: string
          last_error?: string | null
          last_synced_at?: string | null
          outlook_event_id?: string | null
          start_at: string
          status?: string
          technician_id: string
          updated_at?: string
          work_date: string
        }
        Update: {
          created_at?: string
          end_at?: string
          event_id?: string
          id?: string
          idempotency_key?: string
          last_error?: string | null
          last_synced_at?: string | null
          outlook_event_id?: string | null
          start_at?: string
          status?: string
          technician_id?: string
          updated_at?: string
          work_date?: string
        }
        Relationships: []
      }
      job_calendar_links: {
        Row: {
          calendar_event_id: string | null
          calendar_event_url: string | null
          created_at: string
          id: string
          is_orphan: boolean
          job_id: string
          last_error: string | null
          last_operation_at: string | null
          last_operation_id: string | null
          last_sync_hash: string | null
          last_synced_at: string | null
          orphan_detected_at: string | null
          orphan_reason: string | null
          provider: string
          sync_status: string
          technician_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calendar_event_id?: string | null
          calendar_event_url?: string | null
          created_at?: string
          id?: string
          is_orphan?: boolean
          job_id: string
          last_error?: string | null
          last_operation_at?: string | null
          last_operation_id?: string | null
          last_sync_hash?: string | null
          last_synced_at?: string | null
          orphan_detected_at?: string | null
          orphan_reason?: string | null
          provider?: string
          sync_status?: string
          technician_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          calendar_event_id?: string | null
          calendar_event_url?: string | null
          created_at?: string
          id?: string
          is_orphan?: boolean
          job_id?: string
          last_error?: string | null
          last_operation_at?: string | null
          last_operation_id?: string | null
          last_sync_hash?: string | null
          last_synced_at?: string | null
          orphan_detected_at?: string | null
          orphan_reason?: string | null
          provider?: string
          sync_status?: string
          technician_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_calendar_links_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_calendar_links_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      job_calendar_one_shot_audit: {
        Row: {
          action: string
          actor: string
          created_at: string
          detail: Json | null
          http_status: number | null
          id: string
          run_id: string
          state: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          created_at?: string
          detail?: Json | null
          http_status?: number | null
          id?: string
          run_id: string
          state: string
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          detail?: Json | null
          http_status?: number | null
          id?: string
          run_id?: string
          state?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_calendar_one_shot_audit_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "job_calendar_one_shot_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_calendar_one_shot_mutations: {
        Row: {
          actor: string
          claimed_at: string
          finished_at: string | null
          graph_event_id: string
          http_status: number | null
          id: string
          if_match: string
          kind: string
          new_change_key: string | null
          outcome: string | null
          run_id: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          claimed_at?: string
          finished_at?: string | null
          graph_event_id: string
          http_status?: number | null
          id?: string
          if_match: string
          kind: string
          new_change_key?: string | null
          outcome?: string | null
          run_id: string
        }
        Update: {
          actor?: string
          claimed_at?: string
          finished_at?: string | null
          graph_event_id?: string
          http_status?: number | null
          id?: string
          if_match?: string
          kind?: string
          new_change_key?: string | null
          outcome?: string | null
          run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_calendar_one_shot_mutations_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "job_calendar_one_shot_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      job_calendar_one_shot_permits: {
        Row: {
          company_id: string
          created_at: string
          end_at: string
          event_id: string
          idempotency_key: string
          mailbox: string
          override_phrase: string
          permit_id: string
          phrase: string
          revoked_at: string | null
          start_at: string
          technician_id: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          end_at: string
          event_id: string
          idempotency_key: string
          mailbox: string
          override_phrase: string
          permit_id: string
          phrase: string
          revoked_at?: string | null
          start_at: string
          technician_id: string
          work_date: string
        }
        Update: {
          company_id?: string
          created_at?: string
          end_at?: string
          event_id?: string
          idempotency_key?: string
          mailbox?: string
          override_phrase?: string
          permit_id?: string
          phrase?: string
          revoked_at?: string | null
          start_at?: string
          technician_id?: string
          work_date?: string
        }
        Relationships: []
      }
      job_calendar_one_shot_runs: {
        Row: {
          actor: string
          calendar_signature: string | null
          company_id: string
          confirmation_text: string | null
          conflict_override_confirmed: boolean
          conflict_summary: Json | null
          consumed_at: string | null
          created_at: string
          event_id: string
          expires_at: string
          finished_at: string | null
          graph_change_key: string | null
          graph_event_id: string | null
          http_status: number | null
          id: string
          idempotency_key: string
          job_snapshot: NonNullable<Json>
          mailbox: string
          payload: NonNullable<Json>
          payload_hash: string
          resource_plan_confirmed: boolean
          schedule_signature: string
          state: string
          target_id: string
          technician_id: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          calendar_signature?: string | null
          company_id: string
          confirmation_text?: string | null
          conflict_override_confirmed?: boolean
          conflict_summary?: Json | null
          consumed_at?: string | null
          created_at?: string
          event_id: string
          expires_at?: string
          finished_at?: string | null
          graph_change_key?: string | null
          graph_event_id?: string | null
          http_status?: number | null
          id?: string
          idempotency_key?: string
          job_snapshot: NonNullable<Json>
          mailbox: string
          payload: NonNullable<Json>
          payload_hash: string
          resource_plan_confirmed?: boolean
          schedule_signature: string
          state?: string
          target_id: string
          technician_id: string
          work_date: string
        }
        Update: {
          actor?: string
          calendar_signature?: string | null
          company_id?: string
          confirmation_text?: string | null
          conflict_override_confirmed?: boolean
          conflict_summary?: Json | null
          consumed_at?: string | null
          created_at?: string
          event_id?: string
          expires_at?: string
          finished_at?: string | null
          graph_change_key?: string | null
          graph_event_id?: string | null
          http_status?: number | null
          id?: string
          idempotency_key?: string
          job_snapshot?: NonNullable<Json>
          mailbox?: string
          payload?: NonNullable<Json>
          payload_hash?: string
          resource_plan_confirmed?: boolean
          schedule_signature?: string
          state?: string
          target_id?: string
          technician_id?: string
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_calendar_one_shot_runs_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "job_outlook_app_pilot_targets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "one_shot_run_exact_permit"
            columns: [
              "idempotency_key",
              "event_id",
              "technician_id",
              "company_id",
              "mailbox",
              "work_date",
            ]
            isOneToOne: false
            referencedRelation: "job_calendar_one_shot_permits"
            referencedColumns: [
              "idempotency_key",
              "event_id",
              "technician_id",
              "company_id",
              "mailbox",
              "work_date",
            ]
          },
        ]
      }
      job_change_order_events: {
        Row: {
          actor_email: string | null
          actor_name: string | null
          actor_type: string
          change_order_id: string
          created_at: string
          event_message: string | null
          event_type: string
          id: string
          job_id: string
        }
        ComputedFields: never
        Insert: {
          actor_email?: string | null
          actor_name?: string | null
          actor_type?: string
          change_order_id: string
          created_at?: string
          event_message?: string | null
          event_type: string
          id?: string
          job_id: string
        }
        Update: {
          actor_email?: string | null
          actor_name?: string | null
          actor_type?: string
          change_order_id?: string
          created_at?: string
          event_message?: string | null
          event_type?: string
          id?: string
          job_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_change_order_events_change_order_id_fkey"
            columns: ["change_order_id"]
            isOneToOne: false
            referencedRelation: "job_change_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_change_order_events_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      job_change_orders: {
        Row: {
          amount_ex_vat: number
          amount_inc_vat: number | null
          approval_expires_at: string | null
          approval_method: string | null
          approval_token_hash: string | null
          approved_by_email: string | null
          approved_by_name: string | null
          cost_labor_hours: number | null
          cost_labor_rate: number
          cost_material: number | null
          cost_total: number | null
          created_at: string
          created_by: string
          currency: string
          customer_email: string | null
          customer_name: string | null
          description: string
          id: string
          job_id: string
          linked_risk_id: string | null
          margin_amount: number | null
          reason_type: string
          responded_at: string | null
          response_message: string | null
          schedule_impact: string | null
          sent_at: string | null
          status: string
          title: string
          updated_at: string
          vat_rate: number
        }
        ComputedFields: never
        Insert: {
          amount_ex_vat?: number
          amount_inc_vat?: never
          approval_expires_at?: string | null
          approval_method?: string | null
          approval_token_hash?: string | null
          approved_by_email?: string | null
          approved_by_name?: string | null
          cost_labor_hours?: number | null
          cost_labor_rate?: number
          cost_material?: number | null
          cost_total?: never
          created_at?: string
          created_by: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          description: string
          id?: string
          job_id: string
          linked_risk_id?: string | null
          margin_amount?: never
          reason_type?: string
          responded_at?: string | null
          response_message?: string | null
          schedule_impact?: string | null
          sent_at?: string | null
          status?: string
          title: string
          updated_at?: string
          vat_rate?: number
        }
        Update: {
          amount_ex_vat?: number
          amount_inc_vat?: never
          approval_expires_at?: string | null
          approval_method?: string | null
          approval_token_hash?: string | null
          approved_by_email?: string | null
          approved_by_name?: string | null
          cost_labor_hours?: number | null
          cost_labor_rate?: number
          cost_material?: number | null
          cost_total?: never
          created_at?: string
          created_by?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          description?: string
          id?: string
          job_id?: string
          linked_risk_id?: string | null
          margin_amount?: never
          reason_type?: string
          responded_at?: string | null
          response_message?: string | null
          schedule_impact?: string | null
          sent_at?: string | null
          status?: string
          title?: string
          updated_at?: string
          vat_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "job_change_orders_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_change_orders_linked_risk_id_fkey"
            columns: ["linked_risk_id"]
            isOneToOne: false
            referencedRelation: "job_risk_items"
            referencedColumns: ["id"]
          },
        ]
      }
      job_document_links: {
        Row: {
          company_id: string
          created_at: string
          file_size: number | null
          id: string
          item_id: string
          job_id: string
          mime_type: string | null
          name: string
          source: string
          uploaded_by: string | null
          web_url: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          file_size?: number | null
          id?: string
          item_id: string
          job_id: string
          mime_type?: string | null
          name: string
          source?: string
          uploaded_by?: string | null
          web_url?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          file_size?: number | null
          id?: string
          item_id?: string
          job_id?: string
          mime_type?: string | null
          name?: string
          source?: string
          uploaded_by?: string | null
          web_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_document_links_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_document_links_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      job_email_attempts: {
        Row: {
          created_at: string
          event_id: string
          finished_at: string | null
          graph_status: number | null
          operation_key: string
          outcome: string
          reason_code: string | null
          technician_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          finished_at?: string | null
          graph_status?: number | null
          operation_key: string
          outcome?: string
          reason_code?: string | null
          technician_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          finished_at?: string | null
          graph_status?: number | null
          operation_key?: string
          outcome?: string
          reason_code?: string | null
          technician_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_email_attempts_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "job_email_attempts_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      job_outlook_app_links: {
        Row: {
          adopted_from_day_link_id: string | null
          attempt_count: number
          company_id: string
          created_at: string
          dedup_key: string
          event_id: string
          hub_version: string | null
          id: string
          last_attempt_at: string | null
          last_error: string | null
          mailbox: string
          outlook_change_key: string | null
          outlook_event_id: string | null
          state: string
          technician_id: string
          updated_at: string
          work_date: string | null
        }
        ComputedFields: never
        Insert: {
          adopted_from_day_link_id?: string | null
          attempt_count?: number
          company_id: string
          created_at?: string
          dedup_key: string
          event_id: string
          hub_version?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          mailbox: string
          outlook_change_key?: string | null
          outlook_event_id?: string | null
          state?: string
          technician_id: string
          updated_at?: string
          work_date?: string | null
        }
        Update: {
          adopted_from_day_link_id?: string | null
          attempt_count?: number
          company_id?: string
          created_at?: string
          dedup_key?: string
          event_id?: string
          hub_version?: string | null
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          mailbox?: string
          outlook_change_key?: string | null
          outlook_event_id?: string | null
          state?: string
          technician_id?: string
          updated_at?: string
          work_date?: string | null
        }
        Relationships: []
      }
      job_outlook_app_log: {
        Row: {
          action: string
          company_id: string | null
          created_at: string
          detail: Json | null
          direction: string
          dry_run: boolean
          event_id: string | null
          id: string
          link_id: string | null
          mailbox: string | null
          technician_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          company_id?: string | null
          created_at?: string
          detail?: Json | null
          direction: string
          dry_run: boolean
          event_id?: string | null
          id?: string
          link_id?: string | null
          mailbox?: string | null
          technician_id?: string | null
        }
        Update: {
          action?: string
          company_id?: string | null
          created_at?: string
          detail?: Json | null
          direction?: string
          dry_run?: boolean
          event_id?: string | null
          id?: string
          link_id?: string | null
          mailbox?: string | null
          technician_id?: string | null
        }
        Relationships: []
      }
      job_outlook_app_pilot_actions: {
        Row: {
          action: string
          actor: string
          created_at: string
          id: string
          idempotency_key: string | null
          queue_id: string | null
          result: NonNullable<Json>
          target_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor: string
          created_at?: string
          id?: string
          idempotency_key?: string | null
          queue_id?: string | null
          result?: NonNullable<Json>
          target_id?: string | null
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          id?: string
          idempotency_key?: string | null
          queue_id?: string | null
          result?: NonNullable<Json>
          target_id?: string | null
        }
        Relationships: []
      }
      job_outlook_app_pilot_targets: {
        Row: {
          approved_by: string
          company_id: string
          created_at: string
          event_id: string
          expires_at: string
          id: string
          mailbox: string
          note: string | null
          revoked_at: string | null
          revoked_by: string | null
          technician_id: string
          work_date: string
        }
        ComputedFields: never
        Insert: {
          approved_by: string
          company_id: string
          created_at?: string
          event_id: string
          expires_at: string
          id?: string
          mailbox: string
          note?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          technician_id: string
          work_date: string
        }
        Update: {
          approved_by?: string
          company_id?: string
          created_at?: string
          event_id?: string
          expires_at?: string
          id?: string
          mailbox?: string
          note?: string | null
          revoked_at?: string | null
          revoked_by?: string | null
          technician_id?: string
          work_date?: string
        }
        Relationships: []
      }
      job_outlook_app_queue: {
        Row: {
          attempts: number
          company_id: string | null
          created_at: string
          event_id: string
          id: string
          max_attempts: number
          processed_at: string | null
          reason: string
          release_key: string | null
          released_at: string | null
          released_by: string | null
          result: string | null
          status: string
          technician_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          company_id?: string | null
          created_at?: string
          event_id: string
          id?: string
          max_attempts?: number
          processed_at?: string | null
          reason: string
          release_key?: string | null
          released_at?: string | null
          released_by?: string | null
          result?: string | null
          status?: string
          technician_id: string
        }
        Update: {
          attempts?: number
          company_id?: string | null
          created_at?: string
          event_id?: string
          id?: string
          max_attempts?: number
          processed_at?: string | null
          reason?: string
          release_key?: string | null
          released_at?: string | null
          released_by?: string | null
          result?: string | null
          status?: string
          technician_id?: string
        }
        Relationships: []
      }
      job_outlook_app_sync_settings: {
        Row: {
          dry_run: boolean
          enabled: boolean
          id: boolean
          pilot_mailboxes: string[]
          scope_verified_at: string | null
          scope_verified_by: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          dry_run?: boolean
          enabled?: boolean
          id?: boolean
          pilot_mailboxes?: string[]
          scope_verified_at?: string | null
          scope_verified_by?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          dry_run?: boolean
          enabled?: boolean
          id?: boolean
          pilot_mailboxes?: string[]
          scope_verified_at?: string | null
          scope_verified_by?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      job_participants: {
        Row: {
          created_at: string
          id: string
          job_id: string
          role_label: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          role_label?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          role_label?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_participants_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      job_risk_items: {
        Row: {
          category: string
          created_at: string
          id: string
          job_id: string
          label: string
          severity: string
          source_type: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          id?: string
          job_id: string
          label: string
          severity?: string
          source_type?: string
          status?: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          id?: string
          job_id?: string
          label?: string
          severity?: string
          source_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_risk_items_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      job_summaries: {
        Row: {
          created_at: string
          id: string
          is_locked: boolean
          job_id: string
          key_numbers: Json | null
          source: string
          summary_text: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_locked?: boolean
          job_id: string
          key_numbers?: Json | null
          source?: string
          summary_text?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_locked?: boolean
          job_id?: string
          key_numbers?: Json | null
          source?: string
          summary_text?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "job_summaries_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: true
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      job_task_notes: {
        Row: {
          created_at: string
          created_by: string | null
          file_mime_type: string | null
          file_name: string | null
          file_path: string | null
          id: string
          note_text: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          file_mime_type?: string | null
          file_name?: string | null
          file_path?: string | null
          id?: string
          note_text?: string | null
          task_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          file_mime_type?: string | null
          file_name?: string | null
          file_path?: string | null
          id?: string
          note_text?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_task_notes_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "job_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      job_tasks: {
        Row: {
          assigned_technician_ids: string[] | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          description: string | null
          end_time: string | null
          id: string
          job_id: string
          scheduled_date: string | null
          sort_order: number
          start_time: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_technician_ids?: string[] | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_time?: string | null
          id?: string
          job_id: string
          scheduled_date?: string | null
          sort_order?: number
          start_time?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          assigned_technician_ids?: string[] | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_time?: string | null
          id?: string
          job_id?: string
          scheduled_date?: string | null
          sort_order?: number
          start_time?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_tasks_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_calendar_links: {
        Row: {
          attendee_emails: string[] | null
          created_at: string
          created_by: string | null
          event_end: string | null
          event_location: string | null
          event_start: string | null
          event_subject: string | null
          id: string
          last_synced_at: string | null
          lead_id: string
          outlook_event_id: string
        }
        ComputedFields: never
        Insert: {
          attendee_emails?: string[] | null
          created_at?: string
          created_by?: string | null
          event_end?: string | null
          event_location?: string | null
          event_start?: string | null
          event_subject?: string | null
          id?: string
          last_synced_at?: string | null
          lead_id: string
          outlook_event_id: string
        }
        Update: {
          attendee_emails?: string[] | null
          created_at?: string
          created_by?: string | null
          event_end?: string | null
          event_location?: string | null
          event_start?: string | null
          event_subject?: string | null
          id?: string
          last_synced_at?: string | null
          lead_id?: string
          outlook_event_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_calendar_links_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_history: {
        Row: {
          action: string
          created_at: string
          description: string | null
          id: string
          lead_id: string
          metadata: Json | null
          performed_by: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          description?: string | null
          id?: string
          lead_id: string
          metadata?: Json | null
          performed_by?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          description?: string | null
          id?: string
          lead_id?: string
          metadata?: Json | null
          performed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_participants: {
        Row: {
          created_at: string
          id: string
          lead_id: string
          notify_enabled: boolean
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          lead_id: string
          notify_enabled?: boolean
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          lead_id?: string
          notify_enabled?: boolean
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_participants_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          assigned_owner_user_id: string | null
          commercial_case_id: string | null
          company_id: string | null
          company_name: string
          contact_name: string | null
          created_at: string
          customer_account_id: string | null
          customer_contact_id: string | null
          customer_id: string | null
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          email: string | null
          estimated_value: number | null
          expected_close_date: string | null
          id: string
          lead_ref_code: string | null
          next_action_date: string | null
          next_action_note: string | null
          next_action_type:
            | Database["public"]["Enums"]["lead_next_action_type"]
            | null
          notes: string | null
          owner_id: string | null
          phone: string | null
          probability: number | null
          source: string | null
          status: Database["public"]["Enums"]["lead_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          assigned_owner_user_id?: string | null
          commercial_case_id?: string | null
          company_id?: string | null
          company_name: string
          contact_name?: string | null
          created_at?: string
          customer_account_id?: string | null
          customer_contact_id?: string | null
          customer_id?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          email?: string | null
          estimated_value?: number | null
          expected_close_date?: string | null
          id?: string
          lead_ref_code?: string | null
          next_action_date?: string | null
          next_action_note?: string | null
          next_action_type?:
            | Database["public"]["Enums"]["lead_next_action_type"]
            | null
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          probability?: number | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          assigned_owner_user_id?: string | null
          commercial_case_id?: string | null
          company_id?: string | null
          company_name?: string
          contact_name?: string | null
          created_at?: string
          customer_account_id?: string | null
          customer_contact_id?: string | null
          customer_id?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          email?: string | null
          estimated_value?: number | null
          expected_close_date?: string | null
          id?: string
          lead_ref_code?: string | null
          next_action_date?: string | null
          next_action_note?: string | null
          next_action_type?:
            | Database["public"]["Enums"]["lead_next_action_type"]
            | null
          notes?: string | null
          owner_id?: string | null
          phone?: string | null
          probability?: number | null
          source?: string | null
          status?: Database["public"]["Enums"]["lead_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "leads_commercial_case_id_fkey"
            columns: ["commercial_case_id"]
            isOneToOne: false
            referencedRelation: "commercial_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_customer_account_id_fkey"
            columns: ["customer_account_id"]
            isOneToOne: false
            referencedRelation: "customer_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_customer_contact_id_fkey"
            columns: ["customer_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      legacy_admin_company_exclusions: {
        Row: {
          auth_user_id: string
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          reason: string
          revoked_at: string | null
          revoked_by: string | null
        }
        ComputedFields: never
        Insert: {
          auth_user_id: string
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          reason: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Update: {
          auth_user_id?: string
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          reason?: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "legacy_admin_company_exclusions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      legacy_admin_global_retention: {
        Row: {
          auth_user_id: string
          created_at: string
          id: string
          reason: string
          revoked_at: string | null
          revoked_by: string | null
        }
        ComputedFields: never
        Insert: {
          auth_user_id: string
          created_at?: string
          id?: string
          reason: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Update: {
          auth_user_id?: string
          created_at?: string
          id?: string
          reason?: string
          revoked_at?: string | null
          revoked_by?: string | null
        }
        Relationships: []
      }
      m365_communication_queue: {
        Row: {
          attempt_count: number
          claimed_revision: number | null
          event_id: string
          id: string
          operation: string
          reason_code: string | null
          revision: number
          status: string
          technician_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          claimed_revision?: number | null
          event_id: string
          id?: string
          operation: string
          reason_code?: string | null
          revision?: number
          status?: string
          technician_id: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          claimed_revision?: number | null
          event_id?: string
          id?: string
          operation?: string
          reason_code?: string | null
          revision?: number
          status?: string
          technician_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "m365_communication_queue_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      m365_organizer_links: {
        Row: {
          event_id: string
          graph_event_id: string | null
          id: string
          last_error: string | null
          mailbox: string
          response_status: string | null
          state: string
          technician_id: string
          transaction_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          graph_event_id?: string | null
          id?: string
          last_error?: string | null
          mailbox?: string
          response_status?: string | null
          state?: string
          technician_id: string
          transaction_id?: string
          updated_at?: string
        }
        Update: {
          event_id?: string
          graph_event_id?: string | null
          id?: string
          last_error?: string | null
          mailbox?: string
          response_status?: string | null
          state?: string
          technician_id?: string
          transaction_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "m365_organizer_links_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      mailboxes: {
        Row: {
          address: string
          created_at: string
          display_name: string
          graph_delta_link: string | null
          id: string
          is_enabled: boolean
          last_sync_at: string | null
          last_sync_count: number | null
          last_sync_error: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          created_at?: string
          display_name?: string
          graph_delta_link?: string | null
          id?: string
          is_enabled?: boolean
          last_sync_at?: string | null
          last_sync_count?: number | null
          last_sync_error?: string | null
        }
        Update: {
          address?: string
          created_at?: string
          display_name?: string
          graph_delta_link?: string | null
          id?: string
          is_enabled?: boolean
          last_sync_at?: string | null
          last_sync_count?: number | null
          last_sync_error?: string | null
        }
        Relationships: []
      }
      material_activity_log: {
        Row: {
          actor_id: string | null
          actor_name: string | null
          actor_type: string
          created_at: string
          event_type: string
          id: string
          material_list_id: string
          message: string
          metadata: Json | null
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_name?: string | null
          actor_type?: string
          created_at?: string
          event_type: string
          id?: string
          material_list_id: string
          message: string
          metadata?: Json | null
        }
        Update: {
          actor_id?: string | null
          actor_name?: string | null
          actor_type?: string
          created_at?: string
          event_type?: string
          id?: string
          material_list_id?: string
          message?: string
          metadata?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "material_activity_log_material_list_id_fkey"
            columns: ["material_list_id"]
            isOneToOne: false
            referencedRelation: "material_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      material_external_suggestions: {
        Row: {
          comment: string | null
          created_at: string
          description: string | null
          elnr: string | null
          id: string
          material_list_id: string
          provided_by: string | null
          quantity: number
          review_comment: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          share_token: string | null
          status: string
          suggested_by_email: string | null
          suggested_by_name: string | null
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          description?: string | null
          elnr?: string | null
          id?: string
          material_list_id: string
          provided_by?: string | null
          quantity?: number
          review_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          share_token?: string | null
          status?: string
          suggested_by_email?: string | null
          suggested_by_name?: string | null
          unit?: string
          updated_at?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          description?: string | null
          elnr?: string | null
          id?: string
          material_list_id?: string
          provided_by?: string | null
          quantity?: number
          review_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          share_token?: string | null
          status?: string
          suggested_by_email?: string | null
          suggested_by_name?: string | null
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_external_suggestions_material_list_id_fkey"
            columns: ["material_list_id"]
            isOneToOne: false
            referencedRelation: "material_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      material_list_items: {
        Row: {
          ai_component_reference: string | null
          ai_confidence: string | null
          ai_reason: string | null
          ai_source_file: string | null
          ai_source_label: string | null
          ai_source_page: string | null
          ai_source_type: string | null
          comment: string | null
          created_at: string
          description: string
          elnr: string | null
          id: string
          manufacturer: string | null
          material_list_id: string
          procurement_id: string | null
          provided_by: string | null
          quantity_ordered: number
          quantity_picked: number
          quantity_received: number
          quantity_returned: number
          quantity_used: number
          return_overridden: boolean
          sort_order: number
          source: string
          supplier: string | null
          supplier_sku: string | null
          unit: string
          unit_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_component_reference?: string | null
          ai_confidence?: string | null
          ai_reason?: string | null
          ai_source_file?: string | null
          ai_source_label?: string | null
          ai_source_page?: string | null
          ai_source_type?: string | null
          comment?: string | null
          created_at?: string
          description: string
          elnr?: string | null
          id?: string
          manufacturer?: string | null
          material_list_id: string
          procurement_id?: string | null
          provided_by?: string | null
          quantity_ordered?: number
          quantity_picked?: number
          quantity_received?: number
          quantity_returned?: number
          quantity_used?: number
          return_overridden?: boolean
          sort_order?: number
          source?: string
          supplier?: string | null
          supplier_sku?: string | null
          unit?: string
          unit_price?: number | null
          updated_at?: string
        }
        Update: {
          ai_component_reference?: string | null
          ai_confidence?: string | null
          ai_reason?: string | null
          ai_source_file?: string | null
          ai_source_label?: string | null
          ai_source_page?: string | null
          ai_source_type?: string | null
          comment?: string | null
          created_at?: string
          description?: string
          elnr?: string | null
          id?: string
          manufacturer?: string | null
          material_list_id?: string
          procurement_id?: string | null
          provided_by?: string | null
          quantity_ordered?: number
          quantity_picked?: number
          quantity_received?: number
          quantity_returned?: number
          quantity_used?: number
          return_overridden?: boolean
          sort_order?: number
          source?: string
          supplier?: string | null
          supplier_sku?: string | null
          unit?: string
          unit_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_list_items_material_list_id_fkey"
            columns: ["material_list_id"]
            isOneToOne: false
            referencedRelation: "material_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      material_lists: {
        Row: {
          approved_by: string | null
          company_id: string
          completed_at: string | null
          consumption_registered_at: string | null
          crate_location: string | null
          created_at: string
          created_by: string | null
          delivered_to_job_at: string | null
          delivered_to_job_by: string | null
          dispatched_at: string | null
          dispatched_by: string | null
          id: string
          job_id: string | null
          notes: string | null
          order_id: string | null
          ordered_at: string | null
          picked_at: string | null
          picked_by: string | null
          picked_comment: string | null
          received_at: string | null
          sent_with_installer_at: string | null
          share_token: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_by?: string | null
          company_id: string
          completed_at?: string | null
          consumption_registered_at?: string | null
          crate_location?: string | null
          created_at?: string
          created_by?: string | null
          delivered_to_job_at?: string | null
          delivered_to_job_by?: string | null
          dispatched_at?: string | null
          dispatched_by?: string | null
          id?: string
          job_id?: string | null
          notes?: string | null
          order_id?: string | null
          ordered_at?: string | null
          picked_at?: string | null
          picked_by?: string | null
          picked_comment?: string | null
          received_at?: string | null
          sent_with_installer_at?: string | null
          share_token?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_by?: string | null
          company_id?: string
          completed_at?: string | null
          consumption_registered_at?: string | null
          crate_location?: string | null
          created_at?: string
          created_by?: string | null
          delivered_to_job_at?: string | null
          delivered_to_job_by?: string | null
          dispatched_at?: string | null
          dispatched_by?: string | null
          id?: string
          job_id?: string | null
          notes?: string | null
          order_id?: string | null
          ordered_at?: string | null
          picked_at?: string | null
          picked_by?: string | null
          picked_comment?: string | null
          received_at?: string | null
          sent_with_installer_at?: string | null
          share_token?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_lists_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_lists_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "material_lists_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      material_procurements: {
        Row: {
          comment: string | null
          created_at: string
          delivery_location: string | null
          delivery_method: string | null
          expected_delivery_at: string | null
          id: string
          material_list_id: string
          ordered_at: string | null
          ordered_by: string | null
          received_at: string | null
          received_by: string | null
          status: string
          supplier: string | null
          supplier_order_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          delivery_location?: string | null
          delivery_method?: string | null
          expected_delivery_at?: string | null
          id?: string
          material_list_id: string
          ordered_at?: string | null
          ordered_by?: string | null
          received_at?: string | null
          received_by?: string | null
          status?: string
          supplier?: string | null
          supplier_order_number?: string | null
          updated_at?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          delivery_location?: string | null
          delivery_method?: string | null
          expected_delivery_at?: string | null
          id?: string
          material_list_id?: string
          ordered_at?: string | null
          ordered_by?: string | null
          received_at?: string | null
          received_by?: string | null
          status?: string
          supplier?: string | null
          supplier_order_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_procurements_material_list_id_fkey"
            columns: ["material_list_id"]
            isOneToOne: false
            referencedRelation: "material_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      material_products: {
        Row: {
          active: boolean
          category: string | null
          comment: string | null
          company_id: string
          created_at: string
          description: string
          elnr: string | null
          id: string
          supplier: string | null
          supplier_sku: string | null
          unit: string
          unit_price: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string | null
          comment?: string | null
          company_id: string
          created_at?: string
          description: string
          elnr?: string | null
          id?: string
          supplier?: string | null
          supplier_sku?: string | null
          unit?: string
          unit_price?: number | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string | null
          comment?: string | null
          company_id?: string
          created_at?: string
          description?: string
          elnr?: string | null
          id?: string
          supplier?: string | null
          supplier_sku?: string | null
          unit?: string
          unit_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_products_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      material_template_items: {
        Row: {
          comment: string | null
          created_at: string
          description: string
          elnr: string | null
          id: string
          quantity: number
          sort_order: number
          supplier: string | null
          template_id: string
          unit: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          description: string
          elnr?: string | null
          id?: string
          quantity?: number
          sort_order?: number
          supplier?: string | null
          template_id: string
          unit?: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          description?: string
          elnr?: string | null
          id?: string
          quantity?: number
          sort_order?: number
          supplier?: string | null
          template_id?: string
          unit?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_template_items_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "material_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      material_templates: {
        Row: {
          active: boolean
          category: string | null
          company_id: string
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category?: string | null
          company_id: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          category?: string | null
          company_id?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "material_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      media_annotations: {
        Row: {
          annotated_file_id: string | null
          annotation_json: NonNullable<Json>
          created_at: string
          created_by: string | null
          doc_type: string | null
          file_id: string | null
          id: string
          linked_object_label: string | null
          linked_object_ref: string | null
          linked_object_type: string | null
          post_id: string
        }
        ComputedFields: never
        Insert: {
          annotated_file_id?: string | null
          annotation_json?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          doc_type?: string | null
          file_id?: string | null
          id?: string
          linked_object_label?: string | null
          linked_object_ref?: string | null
          linked_object_type?: string | null
          post_id: string
        }
        Update: {
          annotated_file_id?: string | null
          annotation_json?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          doc_type?: string | null
          file_id?: string | null
          id?: string
          linked_object_label?: string | null
          linked_object_ref?: string | null
          linked_object_type?: string | null
          post_id?: string
        }
        Relationships: []
      }
      message_action_suggestions: {
        Row: {
          clicked_action_type: string | null
          clicked_at: string | null
          created_at: string
          dismissed_at: string | null
          id: string
          post_id: string
          suggested_actions: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          clicked_action_type?: string | null
          clicked_at?: string | null
          created_at?: string
          dismissed_at?: string | null
          id?: string
          post_id: string
          suggested_actions?: NonNullable<Json>
        }
        Update: {
          clicked_action_type?: string | null
          clicked_at?: string | null
          created_at?: string
          dismissed_at?: string | null
          id?: string
          post_id?: string
          suggested_actions?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "message_action_suggestions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "conversation_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          post_id: string
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          post_id: string
          user_account_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          post_id?: string
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reactions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "conversation_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_reactions_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reads: {
        Row: {
          id: string
          post_id: string
          read_at: string
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          post_id: string
          read_at?: string
          user_account_id: string
        }
        Update: {
          id?: string
          post_id?: string
          read_at?: string
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reads_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "conversation_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_reads_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      microsoft_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          refresh_token: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          refresh_token?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          refresh_token?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      module_settings: {
        Row: {
          created_at: string
          id: string
          is_enabled: boolean
          label: string
          module_key: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          label: string
          module_key: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          label?: string
          module_key?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      module_user_overrides: {
        Row: {
          created_at: string
          id: string
          is_hidden: boolean
          module_key: string
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_hidden?: boolean
          module_key: string
          user_account_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_hidden?: boolean
          module_key?: string
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "module_user_overrides_module_key_fkey"
            columns: ["module_key"]
            isOneToOne: false
            referencedRelation: "module_settings"
            referencedColumns: ["module_key"]
          },
          {
            foreignKeyName: "module_user_overrides_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      ms_graph_subscriptions: {
        Row: {
          change_type: string
          client_state: string
          company_id: string
          created_at: string
          error_message: string | null
          expiration_at: string
          id: string
          last_checked_at: string | null
          last_error: string | null
          last_renewed_at: string | null
          mailbox_email: string | null
          notification_url: string
          resource: string
          status: string
          subscription_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          change_type?: string
          client_state: string
          company_id: string
          created_at?: string
          error_message?: string | null
          expiration_at: string
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          last_renewed_at?: string | null
          mailbox_email?: string | null
          notification_url: string
          resource: string
          status?: string
          subscription_id: string
          updated_at?: string
        }
        Update: {
          change_type?: string
          client_state?: string
          company_id?: string
          created_at?: string
          error_message?: string | null
          expiration_at?: string
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          last_renewed_at?: string | null
          mailbox_email?: string | null
          notification_url?: string
          resource?: string
          status?: string
          subscription_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ms_graph_subscriptions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          actor_name: string | null
          actor_user_id: string | null
          approval_transition_key: string | null
          company_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          event_id: string | null
          id: string
          link_url: string | null
          message: string | null
          priority: string
          push_sent_at: string | null
          push_status: string
          read: boolean
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          actor_name?: string | null
          actor_user_id?: string | null
          approval_transition_key?: string | null
          company_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_id?: string | null
          id?: string
          link_url?: string | null
          message?: string | null
          priority?: string
          push_sent_at?: string | null
          push_status?: string
          read?: boolean
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          actor_name?: string | null
          actor_user_id?: string | null
          approval_transition_key?: string | null
          company_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          event_id?: string | null
          id?: string
          link_url?: string | null
          message?: string | null
          priority?: string
          push_sent_at?: string | null
          push_status?: string
          read?: boolean
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      objects_catalog: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          label: string
          meta: Json | null
          object_type: string
          project_id: string
          synonyms: string[] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          meta?: Json | null
          object_type?: string
          project_id: string
          synonyms?: string[] | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          meta?: Json | null
          object_type?: string
          project_id?: string
          synonyms?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "objects_catalog_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      offer_activity_events: {
        Row: {
          actor_id: string | null
          actor_type: Database["public"]["Enums"]["offer_activity_actor_type"]
          company_id: string | null
          event_at: string
          event_type: Database["public"]["Enums"]["offer_activity_event_type"]
          id: string
          meta: Json | null
          offer_id: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          actor_type?: Database["public"]["Enums"]["offer_activity_actor_type"]
          company_id?: string | null
          event_at?: string
          event_type: Database["public"]["Enums"]["offer_activity_event_type"]
          id?: string
          meta?: Json | null
          offer_id: string
        }
        Update: {
          actor_id?: string | null
          actor_type?: Database["public"]["Enums"]["offer_activity_actor_type"]
          company_id?: string | null
          event_at?: string
          event_type?: Database["public"]["Enums"]["offer_activity_event_type"]
          id?: string
          meta?: Json | null
          offer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "offer_activity_events_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_activity_events_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
        ]
      }
      offer_comments: {
        Row: {
          author_id: string | null
          calculation_id: string
          comment_type: string
          company_id: string | null
          content: string
          created_at: string
          id: string
          metadata: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          calculation_id: string
          comment_type?: string
          company_id?: string | null
          content: string
          created_at?: string
          id?: string
          metadata?: Json | null
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          calculation_id?: string
          comment_type?: string
          company_id?: string | null
          content?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "offer_comments_calculation_id_fkey"
            columns: ["calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_comments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      offer_followup_tasks: {
        Row: {
          assigned_to: string | null
          company_id: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          customer_name: string | null
          description: string | null
          due_date: string | null
          id: string
          lead_id: string | null
          meta: Json | null
          offer_id: string
          priority: Database["public"]["Enums"]["offer_followup_priority"]
          snoozed_until: string | null
          status: Database["public"]["Enums"]["offer_followup_status"]
          task_type: Database["public"]["Enums"]["offer_followup_type"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          company_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          customer_name?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          lead_id?: string | null
          meta?: Json | null
          offer_id: string
          priority?: Database["public"]["Enums"]["offer_followup_priority"]
          snoozed_until?: string | null
          status?: Database["public"]["Enums"]["offer_followup_status"]
          task_type: Database["public"]["Enums"]["offer_followup_type"]
          title: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          company_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          customer_name?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          lead_id?: string | null
          meta?: Json | null
          offer_id?: string
          priority?: Database["public"]["Enums"]["offer_followup_priority"]
          snoozed_until?: string | null
          status?: Database["public"]["Enums"]["offer_followup_status"]
          task_type?: Database["public"]["Enums"]["offer_followup_type"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "offer_followup_tasks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_followup_tasks_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
        ]
      }
      offers: {
        Row: {
          accepted_at: string | null
          accepted_comment: string | null
          accepted_email: string | null
          accepted_ip: string | null
          accepted_name: string | null
          archived_at: string | null
          archived_by: string | null
          calculation_id: string
          company_id: string | null
          content_hash: string | null
          created_at: string
          created_by: string
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          external_tripletex_number: string | null
          generated_html_snapshot: string | null
          generated_pdf_url: string | null
          id: string
          lead_id: string | null
          offer_number: string
          public_token: string | null
          rejected_at: string | null
          rejected_comment: string | null
          sent_at: string | null
          sent_to_email: string | null
          source_case_id: string | null
          source_case_item_id: string | null
          status: Database["public"]["Enums"]["offer_status"]
          total_ex_vat: number
          total_inc_vat: number
          valid_until: string | null
          version: number
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_comment?: string | null
          accepted_email?: string | null
          accepted_ip?: string | null
          accepted_name?: string | null
          archived_at?: string | null
          archived_by?: string | null
          calculation_id: string
          company_id?: string | null
          content_hash?: string | null
          created_at?: string
          created_by: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          external_tripletex_number?: string | null
          generated_html_snapshot?: string | null
          generated_pdf_url?: string | null
          id?: string
          lead_id?: string | null
          offer_number: string
          public_token?: string | null
          rejected_at?: string | null
          rejected_comment?: string | null
          sent_at?: string | null
          sent_to_email?: string | null
          source_case_id?: string | null
          source_case_item_id?: string | null
          status?: Database["public"]["Enums"]["offer_status"]
          total_ex_vat?: number
          total_inc_vat?: number
          valid_until?: string | null
          version?: number
        }
        Update: {
          accepted_at?: string | null
          accepted_comment?: string | null
          accepted_email?: string | null
          accepted_ip?: string | null
          accepted_name?: string | null
          archived_at?: string | null
          archived_by?: string | null
          calculation_id?: string
          company_id?: string | null
          content_hash?: string | null
          created_at?: string
          created_by?: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          external_tripletex_number?: string | null
          generated_html_snapshot?: string | null
          generated_pdf_url?: string | null
          id?: string
          lead_id?: string | null
          offer_number?: string
          public_token?: string | null
          rejected_at?: string | null
          rejected_comment?: string | null
          sent_at?: string | null
          sent_to_email?: string | null
          source_case_id?: string | null
          source_case_item_id?: string | null
          status?: Database["public"]["Enums"]["offer_status"]
          total_ex_vat?: number
          total_inc_vat?: number
          valid_until?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "offers_calculation_id_fkey"
            columns: ["calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_source_case_id_fkey"
            columns: ["source_case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_source_case_item_id_fkey"
            columns: ["source_case_item_id"]
            isOneToOne: false
            referencedRelation: "case_items"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_activity_log: {
        Row: {
          created_at: string
          created_by: string | null
          event_type: string
          id: string
          payload: Json | null
          submission_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          event_type: string
          id?: string
          payload?: Json | null
          submission_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          event_type?: string
          id?: string
          payload?: Json | null
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_form_activity_log_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_catalog_settings: {
        Row: {
          company_id: string
          contact_info: string | null
          help_text: string | null
          id: string
          is_active: boolean | null
          subtitle: string | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          contact_info?: string | null
          help_text?: string | null
          id?: string
          is_active?: boolean | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          company_id?: string
          contact_info?: string | null
          help_text?: string | null
          id?: string
          is_active?: boolean | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_catalog_settings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_categories: {
        Row: {
          company_id: string
          created_at: string | null
          description: string | null
          id: string
          is_active: boolean | null
          name: string
          show_in_catalog: boolean
          slug: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          show_in_catalog?: boolean
          slug: string
          sort_order?: number | null
        }
        Update: {
          company_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          show_in_catalog?: boolean
          slug?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_categories_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_comments: {
        Row: {
          author_name: string | null
          body: string
          comment_type: string
          created_at: string
          created_by: string | null
          id: string
          is_customer_reply: boolean | null
          submission_id: string
          visibility: string | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          body: string
          comment_type?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_customer_reply?: boolean | null
          submission_id: string
          visibility?: string | null
        }
        Update: {
          author_name?: string | null
          body?: string
          comment_type?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_customer_reply?: boolean | null
          submission_id?: string
          visibility?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_comments_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_field_requests: {
        Row: {
          answer_value: Json | null
          answered_at: string | null
          created_at: string
          field_key: string | null
          field_label: string
          field_type: string
          id: string
          is_free_text: boolean
          options: Json | null
          request_batch_id: string
          requested_at: string
          requested_by: string | null
          requested_by_name: string | null
          status: string
          submission_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_value?: Json | null
          answered_at?: string | null
          created_at?: string
          field_key?: string | null
          field_label: string
          field_type?: string
          id?: string
          is_free_text?: boolean
          options?: Json | null
          request_batch_id: string
          requested_at?: string
          requested_by?: string | null
          requested_by_name?: string | null
          status?: string
          submission_id: string
          updated_at?: string
        }
        Update: {
          answer_value?: Json | null
          answered_at?: string | null
          created_at?: string
          field_key?: string | null
          field_label?: string
          field_type?: string
          id?: string
          is_free_text?: boolean
          options?: Json | null
          request_batch_id?: string
          requested_at?: string
          requested_by?: string | null
          requested_by_name?: string | null
          status?: string
          submission_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_form_field_requests_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_message_reads: {
        Row: {
          id: string
          message_id: string
          participant_id: string
          read_at: string
          reader_type: string
          submission_id: string
          tracking_token_hash: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          message_id: string
          participant_id: string
          read_at?: string
          reader_type: string
          submission_id: string
          tracking_token_hash?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          message_id?: string
          participant_id?: string
          read_at?: string
          reader_type?: string
          submission_id?: string
          tracking_token_hash?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_message_reads_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "order_form_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_message_reads_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "order_form_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_message_reads_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_messages: {
        Row: {
          addressed_to_participant_id: string | null
          body: string
          client_request_id: string | null
          created_at: string
          customer_share_confirmed: boolean
          email_notification_sent: boolean
          email_notification_sent_at: string | null
          id: string
          is_visible_to_customer: boolean
          message_type: string
          notify_technicians: boolean
          recipient_participant_ids: string[] | null
          replied_at: string | null
          requires_reply: boolean
          review_status: string | null
          reviewed_at: string | null
          reviewed_by_user_id: string | null
          sender_company_id: string | null
          sender_company_name: string | null
          sender_name: string | null
          sender_participant_id: string | null
          sender_role: string | null
          sender_type: string
          sender_user_id: string | null
          source: string
          submission_id: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          addressed_to_participant_id?: string | null
          body: string
          client_request_id?: string | null
          created_at?: string
          customer_share_confirmed?: boolean
          email_notification_sent?: boolean
          email_notification_sent_at?: string | null
          id?: string
          is_visible_to_customer?: boolean
          message_type?: string
          notify_technicians?: boolean
          recipient_participant_ids?: string[] | null
          replied_at?: string | null
          requires_reply?: boolean
          review_status?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          sender_company_id?: string | null
          sender_company_name?: string | null
          sender_name?: string | null
          sender_participant_id?: string | null
          sender_role?: string | null
          sender_type: string
          sender_user_id?: string | null
          source?: string
          submission_id: string
          visibility?: string
        }
        Update: {
          addressed_to_participant_id?: string | null
          body?: string
          client_request_id?: string | null
          created_at?: string
          customer_share_confirmed?: boolean
          email_notification_sent?: boolean
          email_notification_sent_at?: string | null
          id?: string
          is_visible_to_customer?: boolean
          message_type?: string
          notify_technicians?: boolean
          recipient_participant_ids?: string[] | null
          replied_at?: string | null
          requires_reply?: boolean
          review_status?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          sender_company_id?: string | null
          sender_company_name?: string | null
          sender_name?: string | null
          sender_participant_id?: string | null
          sender_role?: string | null
          sender_type?: string
          sender_user_id?: string | null
          source?: string
          submission_id?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_form_messages_addressed_to_participant_id_fkey"
            columns: ["addressed_to_participant_id"]
            isOneToOne: false
            referencedRelation: "order_form_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_messages_sender_participant_id_fkey"
            columns: ["sender_participant_id"]
            isOneToOne: false
            referencedRelation: "order_form_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_messages_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_participants: {
        Row: {
          added_at: string
          added_by: string | null
          added_source: string
          auto_roles: string[]
          can_reply: boolean
          created_at: string
          created_by: string | null
          display_name: string | null
          email: string | null
          id: string
          inbound_token: string | null
          is_active: boolean
          is_visible_to_customer: boolean
          last_seen_at: string | null
          last_seen_message_id: string | null
          name: string
          participant_type: string
          phone: string | null
          receives_notifications: boolean
          removed_at: string | null
          removed_by: string | null
          role_label: string | null
          submission_id: string
          technician_id: string | null
          user_id: string | null
          visibility: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          added_by?: string | null
          added_source?: string
          auto_roles?: string[]
          can_reply?: boolean
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          inbound_token?: string | null
          is_active?: boolean
          is_visible_to_customer?: boolean
          last_seen_at?: string | null
          last_seen_message_id?: string | null
          name: string
          participant_type?: string
          phone?: string | null
          receives_notifications?: boolean
          removed_at?: string | null
          removed_by?: string | null
          role_label?: string | null
          submission_id: string
          technician_id?: string | null
          user_id?: string | null
          visibility?: string
        }
        Update: {
          added_at?: string
          added_by?: string | null
          added_source?: string
          auto_roles?: string[]
          can_reply?: boolean
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          inbound_token?: string | null
          is_active?: boolean
          is_visible_to_customer?: boolean
          last_seen_at?: string | null
          last_seen_message_id?: string | null
          name?: string
          participant_type?: string
          phone?: string | null
          receives_notifications?: boolean
          removed_at?: string | null
          removed_by?: string | null
          role_label?: string | null
          submission_id?: string
          technician_id?: string | null
          user_id?: string | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_form_participants_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_submission_attachments: {
        Row: {
          category: string | null
          deleted_at: string | null
          deleted_by: string | null
          deleted_reason: string | null
          description: string | null
          display_name: string | null
          field_key: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          message_id: string | null
          mime_type: string | null
          original_filename: string | null
          renamed_at: string | null
          renamed_by: string | null
          submission_id: string
          uploaded_at: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          deleted_reason?: string | null
          description?: string | null
          display_name?: string | null
          field_key?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          message_id?: string | null
          mime_type?: string | null
          original_filename?: string | null
          renamed_at?: string | null
          renamed_by?: string | null
          submission_id: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Update: {
          category?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          deleted_reason?: string | null
          description?: string | null
          display_name?: string | null
          field_key?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          message_id?: string | null
          mime_type?: string | null
          original_filename?: string | null
          renamed_at?: string | null
          renamed_by?: string | null
          submission_id?: string
          uploaded_at?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_submission_attachments_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_submission_values: {
        Row: {
          created_at: string
          field_key: string
          id: string
          submission_id: string
          value: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          field_key: string
          id?: string
          submission_id: string
          value?: Json | null
        }
        Update: {
          created_at?: string
          field_key?: string
          id?: string
          submission_id?: string
          value?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_submission_values_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "order_form_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_submissions: {
        Row: {
          assigned_to: string | null
          auto_notify_on_status_change: boolean | null
          awaiting_customer_reply: boolean
          channel: string | null
          closed_at: string | null
          closed_by: string | null
          commercial_case_id: string | null
          company_id: string
          confirmation_sent_at: string | null
          converted_to_id: string | null
          converted_to_type: string | null
          created_at: string
          customer_last_reply_at: string | null
          customer_last_viewed_at: string | null
          deleted_at: string | null
          deleted_by: string | null
          external_status: string | null
          external_status_updated_at: string | null
          id: string
          inbound_token: string
          last_activity_at: string | null
          last_admin_message_at: string | null
          last_customer_message_at: string | null
          linked_case_id: string | null
          linked_customer_id: string | null
          linked_event_id: string | null
          linked_project_id: string | null
          notification_error: string | null
          notification_recipient_email: string | null
          notification_recipient_name: string | null
          notification_recipient_phone: string | null
          notification_recipient_source: string | null
          notification_sent_at: string | null
          open_request_message_id: string | null
          priority: string
          public_tracking_token: string | null
          quality_issues: Json | null
          quality_score: string | null
          requester_type: string
          source: string
          source_lead_id: string | null
          status: string
          submission_no: string
          submitted_at: string
          submitted_by: string | null
          submitter_email: string | null
          submitter_name: string | null
          submitter_user_id: string | null
          summary: Json | null
          template_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          auto_notify_on_status_change?: boolean | null
          awaiting_customer_reply?: boolean
          channel?: string | null
          closed_at?: string | null
          closed_by?: string | null
          commercial_case_id?: string | null
          company_id: string
          confirmation_sent_at?: string | null
          converted_to_id?: string | null
          converted_to_type?: string | null
          created_at?: string
          customer_last_reply_at?: string | null
          customer_last_viewed_at?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          external_status?: string | null
          external_status_updated_at?: string | null
          id?: string
          inbound_token: string
          last_activity_at?: string | null
          last_admin_message_at?: string | null
          last_customer_message_at?: string | null
          linked_case_id?: string | null
          linked_customer_id?: string | null
          linked_event_id?: string | null
          linked_project_id?: string | null
          notification_error?: string | null
          notification_recipient_email?: string | null
          notification_recipient_name?: string | null
          notification_recipient_phone?: string | null
          notification_recipient_source?: string | null
          notification_sent_at?: string | null
          open_request_message_id?: string | null
          priority?: string
          public_tracking_token?: string | null
          quality_issues?: Json | null
          quality_score?: string | null
          requester_type?: string
          source?: string
          source_lead_id?: string | null
          status?: string
          submission_no?: string
          submitted_at?: string
          submitted_by?: string | null
          submitter_email?: string | null
          submitter_name?: string | null
          submitter_user_id?: string | null
          summary?: Json | null
          template_id: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          auto_notify_on_status_change?: boolean | null
          awaiting_customer_reply?: boolean
          channel?: string | null
          closed_at?: string | null
          closed_by?: string | null
          commercial_case_id?: string | null
          company_id?: string
          confirmation_sent_at?: string | null
          converted_to_id?: string | null
          converted_to_type?: string | null
          created_at?: string
          customer_last_reply_at?: string | null
          customer_last_viewed_at?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          external_status?: string | null
          external_status_updated_at?: string | null
          id?: string
          inbound_token?: string
          last_activity_at?: string | null
          last_admin_message_at?: string | null
          last_customer_message_at?: string | null
          linked_case_id?: string | null
          linked_customer_id?: string | null
          linked_event_id?: string | null
          linked_project_id?: string | null
          notification_error?: string | null
          notification_recipient_email?: string | null
          notification_recipient_name?: string | null
          notification_recipient_phone?: string | null
          notification_recipient_source?: string | null
          notification_sent_at?: string | null
          open_request_message_id?: string | null
          priority?: string
          public_tracking_token?: string | null
          quality_issues?: Json | null
          quality_score?: string | null
          requester_type?: string
          source?: string
          source_lead_id?: string | null
          status?: string
          submission_no?: string
          submitted_at?: string
          submitted_by?: string | null
          submitter_email?: string | null
          submitter_name?: string | null
          submitter_user_id?: string | null
          summary?: Json | null
          template_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_form_submissions_commercial_case_id_fkey"
            columns: ["commercial_case_id"]
            isOneToOne: false
            referencedRelation: "commercial_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_submissions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_submissions_linked_case_id_fkey"
            columns: ["linked_case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_submissions_linked_event_id_fkey"
            columns: ["linked_event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_submissions_open_request_message_id_fkey"
            columns: ["open_request_message_id"]
            isOneToOne: false
            referencedRelation: "order_form_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_submissions_source_lead_id_fkey"
            columns: ["source_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_submissions_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "order_form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_template_fields: {
        Row: {
          conditional_logic: Json | null
          created_at: string
          default_value: Json | null
          field_key: string
          field_type: string
          field_width: string
          help_text: string | null
          id: string
          is_active: boolean
          is_readonly: boolean
          is_required: boolean
          label: string
          options: Json | null
          placeholder: string | null
          section_id: string
          sort_order: number
          template_id: string
          validation: Json | null
        }
        ComputedFields: never
        Insert: {
          conditional_logic?: Json | null
          created_at?: string
          default_value?: Json | null
          field_key: string
          field_type: string
          field_width?: string
          help_text?: string | null
          id?: string
          is_active?: boolean
          is_readonly?: boolean
          is_required?: boolean
          label: string
          options?: Json | null
          placeholder?: string | null
          section_id: string
          sort_order?: number
          template_id: string
          validation?: Json | null
        }
        Update: {
          conditional_logic?: Json | null
          created_at?: string
          default_value?: Json | null
          field_key?: string
          field_type?: string
          field_width?: string
          help_text?: string | null
          id?: string
          is_active?: boolean
          is_readonly?: boolean
          is_required?: boolean
          label?: string
          options?: Json | null
          placeholder?: string | null
          section_id?: string
          sort_order?: number
          template_id?: string
          validation?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_template_fields_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "order_form_template_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_template_fields_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "order_form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_template_sections: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          sort_order: number
          template_id: string
          title: string
          visibility_rules: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          sort_order?: number
          template_id: string
          title: string
          visibility_rules?: Json | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          sort_order?: number
          template_id?: string
          title?: string
          visibility_rules?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "order_form_template_sections_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "order_form_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      order_form_templates: {
        Row: {
          audience_type: string
          category: string | null
          category_id: string | null
          company_id: string
          confirmation_text: string | null
          created_at: string
          created_by: string | null
          default_handling_rule: string | null
          default_priority: string | null
          default_status: string | null
          deleted_at: string | null
          deleted_by: string | null
          description: string | null
          external_help_text: string | null
          external_title: string | null
          id: string
          internal_help_text: string | null
          internal_title: string | null
          is_active: boolean
          name: string
          on_submit_action: string
          requires_login: boolean
          send_email_to: string[] | null
          show_in_catalog: boolean
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience_type?: string
          category?: string | null
          category_id?: string | null
          company_id: string
          confirmation_text?: string | null
          created_at?: string
          created_by?: string | null
          default_handling_rule?: string | null
          default_priority?: string | null
          default_status?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          external_help_text?: string | null
          external_title?: string | null
          id?: string
          internal_help_text?: string | null
          internal_title?: string | null
          is_active?: boolean
          name: string
          on_submit_action?: string
          requires_login?: boolean
          send_email_to?: string[] | null
          show_in_catalog?: boolean
          slug: string
          updated_at?: string
        }
        Update: {
          audience_type?: string
          category?: string | null
          category_id?: string | null
          company_id?: string
          confirmation_text?: string | null
          created_at?: string
          created_by?: string | null
          default_handling_rule?: string | null
          default_priority?: string | null
          default_status?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          description?: string | null
          external_help_text?: string | null
          external_title?: string | null
          id?: string
          internal_help_text?: string | null
          internal_title?: string | null
          is_active?: boolean
          name?: string
          on_submit_action?: string
          requires_login?: boolean
          send_email_to?: string[] | null
          show_in_catalog?: boolean
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_form_templates_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "order_form_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_form_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      order_lines: {
        Row: {
          calculation_id: string
          created_at: string
          description: string
          discount_percent: number
          id: string
          line_type: string
          quantity: number
          sort_order: number
          suggested_by_ai: boolean
          total_ex_vat: number | null
          total_inc_vat: number | null
          unit: string | null
          unit_price: number
          updated_at: string
          vat_rate: number
        }
        ComputedFields: never
        Insert: {
          calculation_id: string
          created_at?: string
          description?: string
          discount_percent?: number
          id?: string
          line_type?: string
          quantity?: number
          sort_order?: number
          suggested_by_ai?: boolean
          total_ex_vat?: never
          total_inc_vat?: never
          unit?: string | null
          unit_price?: number
          updated_at?: string
          vat_rate?: number
        }
        Update: {
          calculation_id?: string
          created_at?: string
          description?: string
          discount_percent?: number
          id?: string
          line_type?: string
          quantity?: number
          sort_order?: number
          suggested_by_ai?: boolean
          total_ex_vat?: never
          total_inc_vat?: never
          unit?: string | null
          unit_price?: number
          updated_at?: string
          vat_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_lines_calculation_id_fkey"
            columns: ["calculation_id"]
            isOneToOne: false
            referencedRelation: "calculations"
            referencedColumns: ["id"]
          },
        ]
      }
      order_message_technician_notifications: {
        Row: {
          attempts: number
          company_id: string
          created_at: string
          created_by: string | null
          event_id: string | null
          finished_at: string | null
          graph_status: number | null
          id: string
          message_id: string
          participant_id: string | null
          reason: string | null
          recipient_email: string | null
          recipient_key: string | null
          status: string
          submission_id: string
          technician_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          company_id: string
          created_at?: string
          created_by?: string | null
          event_id?: string | null
          finished_at?: string | null
          graph_status?: number | null
          id?: string
          message_id: string
          participant_id?: string | null
          reason?: string | null
          recipient_email?: string | null
          recipient_key?: string | null
          status?: string
          submission_id: string
          technician_id?: string | null
        }
        Update: {
          attempts?: number
          company_id?: string
          created_at?: string
          created_by?: string | null
          event_id?: string | null
          finished_at?: string | null
          graph_status?: number | null
          id?: string
          message_id?: string
          participant_id?: string | null
          reason?: string | null
          recipient_email?: string | null
          recipient_key?: string | null
          status?: string
          submission_id?: string
          technician_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_message_technician_notifications_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "order_form_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_message_technician_notifications_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "order_form_participants"
            referencedColumns: ["id"]
          },
        ]
      }
      order_notification_subscriptions: {
        Row: {
          company_id: string
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
          updated_by: string | null
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
          user_account_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          updated_by?: string | null
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_notification_subscriptions_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_notification_subscriptions_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      outlook_link_review_audit: {
        Row: {
          created_at: string
          decided_by: string
          decision: string
          id: string
          previous_match_reason: string | null
          previous_match_state: string | null
          project_id: string | null
          schedule_block_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_by: string
          decision: string
          id?: string
          previous_match_reason?: string | null
          previous_match_state?: string | null
          project_id?: string | null
          schedule_block_id: string
        }
        Update: {
          created_at?: string
          decided_by?: string
          decision?: string
          id?: string
          previous_match_reason?: string | null
          previous_match_state?: string | null
          project_id?: string | null
          schedule_block_id?: string
        }
        Relationships: []
      }
      overtime_approvals: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          approved_hours: number
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          period_end: string
          period_start: string
          reason: string | null
          reason_type: string | null
          status: string
          updated_at: string
          user_id: string
          worktime_entry_id: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          approved_hours?: number
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          period_end: string
          period_start: string
          reason?: string | null
          reason_type?: string | null
          status?: string
          updated_at?: string
          user_id: string
          worktime_entry_id?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          approved_hours?: number
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          period_end?: string
          period_start?: string
          reason?: string | null
          reason_type?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          worktime_entry_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "overtime_approvals_worktime_entry_id_fkey"
            columns: ["worktime_entry_id"]
            isOneToOne: false
            referencedRelation: "worktime_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      people: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          is_active: boolean
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          is_active?: boolean
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          phone?: string | null
        }
        Relationships: []
      }
      permissions: {
        Row: {
          description: string | null
          id: string
          key: string
          module: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          key: string
          module: string
        }
        Update: {
          description?: string | null
          id?: string
          key?: string
          module?: string
        }
        Relationships: []
      }
      person_customer_authorizations: {
        Row: {
          authorization_status: string
          created_at: string
          customer_name: string
          id: string
          interview_date: string | null
          notes: string | null
          person_id: string
          project_id: string | null
          updated_at: string
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          authorization_status?: string
          created_at?: string
          customer_name: string
          id?: string
          interview_date?: string | null
          notes?: string | null
          person_id: string
          project_id?: string | null
          updated_at?: string
          valid_until?: string | null
        }
        Update: {
          authorization_status?: string
          created_at?: string
          customer_name?: string
          id?: string
          interview_date?: string | null
          notes?: string | null
          person_id?: string
          project_id?: string | null
          updated_at?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "person_customer_authorizations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_customer_authorizations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_customer_authorizations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      person_security_profiles: {
        Row: {
          clearance_level: string | null
          clearance_status: string
          clearance_valid_until: string | null
          created_at: string
          id: string
          nda_status: string
          person_id: string
          pob_status: string
          sensitive_note: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          clearance_level?: string | null
          clearance_status?: string
          clearance_valid_until?: string | null
          created_at?: string
          id?: string
          nda_status?: string
          person_id: string
          pob_status?: string
          sensitive_note?: string | null
          updated_at?: string
        }
        Update: {
          clearance_level?: string | null
          clearance_status?: string
          clearance_valid_until?: string | null
          created_at?: string
          id?: string
          nda_status?: string
          person_id?: string
          pob_status?: string
          sensitive_note?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "person_security_profiles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "person_security_profiles_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_activity: {
        Row: {
          action: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          performed_by: string | null
          performed_by_name: string | null
          planning_project_id: string
          summary: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          performed_by?: string | null
          performed_by_name?: string | null
          planning_project_id: string
          summary: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          performed_by?: string | null
          performed_by_name?: string | null
          planning_project_id?: string
          summary?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_activity_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_company_access: {
        Row: {
          company_id: string
          created_at: string
          granted_by: string | null
          id: string
          note: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          granted_by?: string | null
          id?: string
          note?: string | null
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          granted_by?: string | null
          id?: string
          note?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_company_access_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_contacts: {
        Row: {
          company_name: string | null
          contact_type: string
          created_at: string
          created_by: string | null
          department_name: string | null
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          planning_project_id: string
          role: string | null
        }
        ComputedFields: never
        Insert: {
          company_name?: string | null
          contact_type?: string
          created_at?: string
          created_by?: string | null
          department_name?: string | null
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          planning_project_id: string
          role?: string | null
        }
        Update: {
          company_name?: string | null
          contact_type?: string
          created_at?: string
          created_by?: string | null
          department_name?: string | null
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          planning_project_id?: string
          role?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_contacts_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_external_login_links: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          participant_id: string
          token_hash: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          participant_id: string
          token_hash: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          participant_id?: string
          token_hash?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_external_login_links_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "planning_external_participants"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_external_participants: {
        Row: {
          accepted_at: string | null
          access_level: string
          company_name: string
          created_at: string
          created_by: string
          deleted_at: string | null
          deleted_by: string | null
          email: string
          external_person_id: string | null
          id: string
          invite_expires_at: string | null
          invite_hash: string | null
          name: string
          participant_type: string
          planning_project_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          access_level?: string
          company_name?: string
          created_at?: string
          created_by: string
          deleted_at?: string | null
          deleted_by?: string | null
          email: string
          external_person_id?: string | null
          id?: string
          invite_expires_at?: string | null
          invite_hash?: string | null
          name: string
          participant_type: string
          planning_project_id: string
          status?: string
        }
        Update: {
          accepted_at?: string | null
          access_level?: string
          company_name?: string
          created_at?: string
          created_by?: string
          deleted_at?: string | null
          deleted_by?: string | null
          email?: string
          external_person_id?: string | null
          id?: string
          invite_expires_at?: string | null
          invite_hash?: string | null
          name?: string
          participant_type?: string
          planning_project_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_external_participants_external_person_id_fkey"
            columns: ["external_person_id"]
            isOneToOne: false
            referencedRelation: "planning_external_people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_external_participants_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_external_people: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      planning_external_portal_sessions: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          person_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          person_id: string
          token_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          person_id?: string
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_external_portal_sessions_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "planning_external_people"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_external_refs: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          planning_project_id: string
          reference: string | null
          system: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          planning_project_id: string
          reference?: string | null
          system: string
          url?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          planning_project_id?: string
          reference?: string | null
          system?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_external_refs_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_external_sessions: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          participant_id: string
          portal_session_id: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          participant_id: string
          portal_session_id?: string | null
          token_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          participant_id?: string
          portal_session_id?: string | null
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_external_sessions_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "planning_external_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_external_sessions_portal_session_id_fkey"
            columns: ["portal_session_id"]
            isOneToOne: false
            referencedRelation: "planning_external_portal_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_files: {
        Row: {
          category: string
          company_id: string | null
          created_at: string
          department_id: string | null
          display_name: string
          file_size: number | null
          id: string
          mime_type: string | null
          original_file_name: string
          planning_project_id: string
          revision: number
          shared_visibility: string
          storage_bucket: string
          storage_path: string
          supersedes_file_id: string | null
          uploaded_by: string | null
          uploaded_by_name: string | null
          visibility: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          company_id?: string | null
          created_at?: string
          department_id?: string | null
          display_name: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          original_file_name: string
          planning_project_id: string
          revision?: number
          shared_visibility?: string
          storage_bucket?: string
          storage_path: string
          supersedes_file_id?: string | null
          uploaded_by?: string | null
          uploaded_by_name?: string | null
          visibility?: string
        }
        Update: {
          category?: string
          company_id?: string | null
          created_at?: string
          department_id?: string | null
          display_name?: string
          file_size?: number | null
          id?: string
          mime_type?: string | null
          original_file_name?: string
          planning_project_id?: string
          revision?: number
          shared_visibility?: string
          storage_bucket?: string
          storage_path?: string
          supersedes_file_id?: string | null
          uploaded_by?: string | null
          uploaded_by_name?: string | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_files_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_files_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_files_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_files_supersedes_file_id_fkey"
            columns: ["supersedes_file_id"]
            isOneToOne: false
            referencedRelation: "planning_files"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_members: {
        Row: {
          company_id: string | null
          created_at: string
          created_by: string | null
          department_id: string | null
          id: string
          member_type: string
          person_id: string | null
          planning_project_id: string
          role: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          department_id?: string | null
          id?: string
          member_type?: string
          person_id?: string | null
          planning_project_id: string
          role?: string
          user_id?: string | null
        }
        Update: {
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          department_id?: string | null
          id?: string
          member_type?: string
          person_id?: string | null
          planning_project_id?: string
          role?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_members_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_members_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_members_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_members_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_members_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_messages: {
        Row: {
          attachments: NonNullable<Json>
          author_company: string | null
          author_department: string | null
          author_id: string | null
          author_name: string | null
          body: string
          channel: string
          client_request_id: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          external_author_id: string | null
          id: string
          is_important: boolean
          mentioned_department_ids: string[]
          mentioned_user_ids: string[]
          planning_project_id: string
          recipient_snapshot: NonNullable<Json>
          reply_to_id: string | null
          visibility: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          author_company?: string | null
          author_department?: string | null
          author_id?: string | null
          author_name?: string | null
          body: string
          channel?: string
          client_request_id?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          external_author_id?: string | null
          id?: string
          is_important?: boolean
          mentioned_department_ids?: string[]
          mentioned_user_ids?: string[]
          planning_project_id: string
          recipient_snapshot?: NonNullable<Json>
          reply_to_id?: string | null
          visibility?: string
        }
        Update: {
          attachments?: NonNullable<Json>
          author_company?: string | null
          author_department?: string | null
          author_id?: string | null
          author_name?: string | null
          body?: string
          channel?: string
          client_request_id?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          external_author_id?: string | null
          id?: string
          is_important?: boolean
          mentioned_department_ids?: string[]
          mentioned_user_ids?: string[]
          planning_project_id?: string
          recipient_snapshot?: NonNullable<Json>
          reply_to_id?: string | null
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_messages_external_author_id_fkey"
            columns: ["external_author_id"]
            isOneToOne: false
            referencedRelation: "planning_external_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_messages_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "planning_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_project_channels: {
        Row: {
          channel: string
          id: string
          planning_project_id: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          id?: string
          planning_project_id: string
        }
        Update: {
          channel?: string
          id?: string
          planning_project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_project_channels_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_projects: {
        Row: {
          billing_model: string | null
          budget_value: number | null
          company_id: string | null
          completed_at: string | null
          contract_form: string
          contract_value: number | null
          created_at: string
          created_by: string | null
          customer_contact_id: string | null
          customer_id: string | null
          customer_reference: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          description: string | null
          economic_state: string
          estimated_hours: number | null
          estimated_material_cost: number | null
          expected_end: string | null
          expected_start: string | null
          financial_project_id: string | null
          hourly_rate: number | null
          id: string
          invoice_recipient: string | null
          invoicing_company_id: string | null
          linked_event_id: string | null
          name: string
          owner_user_id: string | null
          period_label: string | null
          project_manager_person_id: string | null
          ready_for_invoicing_at: string | null
          ready_for_invoicing_by: string | null
          status: string
          updated_at: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          billing_model?: string | null
          budget_value?: number | null
          company_id?: string | null
          completed_at?: string | null
          contract_form?: string
          contract_value?: number | null
          created_at?: string
          created_by?: string | null
          customer_contact_id?: string | null
          customer_id?: string | null
          customer_reference?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          economic_state?: string
          estimated_hours?: number | null
          estimated_material_cost?: number | null
          expected_end?: string | null
          expected_start?: string | null
          financial_project_id?: string | null
          hourly_rate?: number | null
          id?: string
          invoice_recipient?: string | null
          invoicing_company_id?: string | null
          linked_event_id?: string | null
          name: string
          owner_user_id?: string | null
          period_label?: string | null
          project_manager_person_id?: string | null
          ready_for_invoicing_at?: string | null
          ready_for_invoicing_by?: string | null
          status?: string
          updated_at?: string
          visibility?: string
        }
        Update: {
          billing_model?: string | null
          budget_value?: number | null
          company_id?: string | null
          completed_at?: string | null
          contract_form?: string
          contract_value?: number | null
          created_at?: string
          created_by?: string | null
          customer_contact_id?: string | null
          customer_id?: string | null
          customer_reference?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          department_id?: string | null
          description?: string | null
          economic_state?: string
          estimated_hours?: number | null
          estimated_material_cost?: number | null
          expected_end?: string | null
          expected_start?: string | null
          financial_project_id?: string | null
          hourly_rate?: number | null
          id?: string
          invoice_recipient?: string | null
          invoicing_company_id?: string | null
          linked_event_id?: string | null
          name?: string
          owner_user_id?: string | null
          period_label?: string | null
          project_manager_person_id?: string | null
          ready_for_invoicing_at?: string | null
          ready_for_invoicing_by?: string | null
          status?: string
          updated_at?: string
          visibility?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_projects_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_projects_customer_contact_id_fkey"
            columns: ["customer_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_projects_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_projects_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_projects_financial_project_id_fkey"
            columns: ["financial_project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_projects_invoicing_company_id_fkey"
            columns: ["invoicing_company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_projects_linked_event_id_fkey"
            columns: ["linked_event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_tasks: {
        Row: {
          assignee_person_id: string | null
          company_id: string | null
          completed_at: string | null
          completed_by: string | null
          created_at: string
          created_by: string | null
          department_id: string | null
          description: string | null
          due_date: string | null
          external_assignee_id: string | null
          id: string
          planning_project_id: string
          shared_visibility: string
          status: string
          title: string
          updated_at: string
          work_package_id: string | null
        }
        ComputedFields: never
        Insert: {
          assignee_person_id?: string | null
          company_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          department_id?: string | null
          description?: string | null
          due_date?: string | null
          external_assignee_id?: string | null
          id?: string
          planning_project_id: string
          shared_visibility?: string
          status?: string
          title: string
          updated_at?: string
          work_package_id?: string | null
        }
        Update: {
          assignee_person_id?: string | null
          company_id?: string | null
          completed_at?: string | null
          completed_by?: string | null
          created_at?: string
          created_by?: string | null
          department_id?: string | null
          description?: string | null
          due_date?: string | null
          external_assignee_id?: string | null
          id?: string
          planning_project_id?: string
          shared_visibility?: string
          status?: string
          title?: string
          updated_at?: string
          work_package_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "planning_tasks_assignee_person_id_fkey"
            columns: ["assignee_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_tasks_assignee_person_id_fkey"
            columns: ["assignee_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_tasks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_tasks_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_tasks_external_assignee_id_fkey"
            columns: ["external_assignee_id"]
            isOneToOne: false
            referencedRelation: "planning_external_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_tasks_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_tasks_work_package_id_fkey"
            columns: ["work_package_id"]
            isOneToOne: false
            referencedRelation: "planning_work_packages"
            referencedColumns: ["id"]
          },
        ]
      }
      planning_work_packages: {
        Row: {
          agreed_price: number | null
          assignment_state: string
          billing_from_company_id: string | null
          billing_to_company_id: string | null
          comment: string | null
          created_at: string
          created_by: string | null
          description: string | null
          estimated_hours: number | null
          external_vendor_name: string | null
          hourly_rate: number | null
          id: string
          linked_event_id: string | null
          name: string
          planned_end: string | null
          planned_start: string | null
          planning_project_id: string
          price_form: string
          resource_count: number | null
          responsible_company_id: string | null
          responsible_department_id: string | null
          responsible_person_id: string | null
          shared_visibility: string
          sort_order: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agreed_price?: number | null
          assignment_state?: string
          billing_from_company_id?: string | null
          billing_to_company_id?: string | null
          comment?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          estimated_hours?: number | null
          external_vendor_name?: string | null
          hourly_rate?: number | null
          id?: string
          linked_event_id?: string | null
          name: string
          planned_end?: string | null
          planned_start?: string | null
          planning_project_id: string
          price_form?: string
          resource_count?: number | null
          responsible_company_id?: string | null
          responsible_department_id?: string | null
          responsible_person_id?: string | null
          shared_visibility?: string
          sort_order?: number
          status?: string
          updated_at?: string
        }
        Update: {
          agreed_price?: number | null
          assignment_state?: string
          billing_from_company_id?: string | null
          billing_to_company_id?: string | null
          comment?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          estimated_hours?: number | null
          external_vendor_name?: string | null
          hourly_rate?: number | null
          id?: string
          linked_event_id?: string | null
          name?: string
          planned_end?: string | null
          planned_start?: string | null
          planning_project_id?: string
          price_form?: string
          resource_count?: number | null
          responsible_company_id?: string | null
          responsible_department_id?: string | null
          responsible_person_id?: string | null
          shared_visibility?: string
          sort_order?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "planning_work_packages_billing_from_company_id_fkey"
            columns: ["billing_from_company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_work_packages_billing_to_company_id_fkey"
            columns: ["billing_to_company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_work_packages_linked_event_id_fkey"
            columns: ["linked_event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_work_packages_planning_project_id_fkey"
            columns: ["planning_project_id"]
            isOneToOne: false
            referencedRelation: "planning_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_work_packages_responsible_company_id_fkey"
            columns: ["responsible_company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_work_packages_responsible_department_id_fkey"
            columns: ["responsible_department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_work_packages_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planning_work_packages_responsible_person_id_fkey"
            columns: ["responsible_person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_notification_preferences: {
        Row: {
          channel_email: boolean
          channel_portal: boolean
          channel_sms: boolean
          created_at: string
          id: string
          notify_new_document: boolean
          notify_new_message: boolean
          notify_new_report: boolean
          notify_pending_approval: boolean
          notify_project_update: boolean
          notify_weekly_summary: boolean
          portal_user_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          channel_email?: boolean
          channel_portal?: boolean
          channel_sms?: boolean
          created_at?: string
          id?: string
          notify_new_document?: boolean
          notify_new_message?: boolean
          notify_new_report?: boolean
          notify_pending_approval?: boolean
          notify_project_update?: boolean
          notify_weekly_summary?: boolean
          portal_user_id: string
          updated_at?: string
        }
        Update: {
          channel_email?: boolean
          channel_portal?: boolean
          channel_sms?: boolean
          created_at?: string
          id?: string
          notify_new_document?: boolean
          notify_new_message?: boolean
          notify_new_report?: boolean
          notify_pending_approval?: boolean
          notify_project_update?: boolean
          notify_weekly_summary?: boolean
          portal_user_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_notification_preferences_portal_user_id_fkey"
            columns: ["portal_user_id"]
            isOneToOne: true
            referencedRelation: "customer_portal_users"
            referencedColumns: ["id"]
          },
        ]
      }
      portal_notifications: {
        Row: {
          body_preview: string | null
          channel: string
          created_at: string
          entity_id: string
          entity_type: string
          error_message: string | null
          id: string
          notification_type: string
          portal_link: string | null
          portal_user_id: string
          read_at: string | null
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          body_preview?: string | null
          channel?: string
          created_at?: string
          entity_id: string
          entity_type?: string
          error_message?: string | null
          id?: string
          notification_type: string
          portal_link?: string | null
          portal_user_id: string
          read_at?: string | null
          status?: string
          subject: string
        }
        Update: {
          body_preview?: string | null
          channel?: string
          created_at?: string
          entity_id?: string
          entity_type?: string
          error_message?: string | null
          id?: string
          notification_type?: string
          portal_link?: string | null
          portal_user_id?: string
          read_at?: string | null
          status?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "portal_notifications_portal_user_id_fkey"
            columns: ["portal_user_id"]
            isOneToOne: false
            referencedRelation: "customer_portal_users"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          company_id: string | null
          created_at: string
          created_by: string | null
          default_unit: string
          default_unit_price: number
          default_vat_rate: number
          description: string | null
          id: string
          is_active: boolean
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          default_unit?: string
          default_unit_price?: number
          default_vat_rate?: number
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          company_id?: string | null
          created_at?: string
          created_by?: string | null
          default_unit?: string
          default_unit_price?: number
          default_vat_rate?: number
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      project_members: {
        Row: {
          created_at: string
          id: string
          member_type: string
          project_id: string
          role: string
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          member_type?: string
          project_id: string
          role?: string
          user_account_id: string
        }
        Update: {
          created_at?: string
          id?: string
          member_type?: string
          project_id?: string
          role?: string
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_members_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      project_security_requirements: {
        Row: {
          created_at: string
          customer_name: string | null
          deadline: string | null
          id: string
          notes: string | null
          project_id: string
          requires_clearance: boolean
          requires_customer_authorization: boolean
          requires_nda: boolean
          requires_pob: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name?: string | null
          deadline?: string | null
          id?: string
          notes?: string | null
          project_id: string
          requires_clearance?: boolean
          requires_customer_authorization?: boolean
          requires_nda?: boolean
          requires_pob?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          deadline?: string | null
          id?: string
          notes?: string | null
          project_id?: string
          requires_clearance?: boolean
          requires_customer_authorization?: boolean
          requires_nda?: boolean
          requires_pob?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_security_requirements_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      project_sharepoint_category_mappings: {
        Row: {
          category_key: string
          created_at: string
          display_name: string
          drive_id: string
          folder_id: string
          folder_path: string
          folder_web_url: string | null
          id: string
          project_id: string
          site_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_key: string
          created_at?: string
          display_name: string
          drive_id: string
          folder_id: string
          folder_path: string
          folder_web_url?: string | null
          id?: string
          project_id: string
          site_id?: string | null
          updated_at?: string
        }
        Update: {
          category_key?: string
          created_at?: string
          display_name?: string
          drive_id?: string
          folder_id?: string
          folder_path?: string
          folder_web_url?: string | null
          id?: string
          project_id?: string
          site_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_sharepoint_category_mappings_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      project_spaces: {
        Row: {
          created_at: string
          id: string
          is_enabled: boolean
          project_id: string
          space_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          project_id: string
          space_key: string
        }
        Update: {
          created_at?: string
          id?: string
          is_enabled?: boolean
          project_id?: string
          space_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_spaces_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      regulation_queries: {
        Row: {
          actions: Json | null
          answer_detail: string | null
          answer_summary: string | null
          company_id: string | null
          context_json: Json | null
          context_text: string | null
          created_at: string
          created_by: string
          id: string
          is_orphan: boolean
          orphan_detected_at: string | null
          orphan_reason: string | null
          parent_id: string | null
          pinned: boolean
          pitfalls: Json | null
          question: string
          references_to_check: string[] | null
          review_comment: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewed_status: string
          scope_id: string | null
          scope_type: Database["public"]["Enums"]["regulation_scope_type"]
          suggested_calc_lines: Json | null
          suggested_reservations: string[] | null
          tags: string[] | null
          topic: Database["public"]["Enums"]["regulation_topic"]
          usage_count: number
          usefulness_rating: number | null
        }
        ComputedFields: never
        Insert: {
          actions?: Json | null
          answer_detail?: string | null
          answer_summary?: string | null
          company_id?: string | null
          context_json?: Json | null
          context_text?: string | null
          created_at?: string
          created_by: string
          id?: string
          is_orphan?: boolean
          orphan_detected_at?: string | null
          orphan_reason?: string | null
          parent_id?: string | null
          pinned?: boolean
          pitfalls?: Json | null
          question: string
          references_to_check?: string[] | null
          review_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_status?: string
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["regulation_scope_type"]
          suggested_calc_lines?: Json | null
          suggested_reservations?: string[] | null
          tags?: string[] | null
          topic?: Database["public"]["Enums"]["regulation_topic"]
          usage_count?: number
          usefulness_rating?: number | null
        }
        Update: {
          actions?: Json | null
          answer_detail?: string | null
          answer_summary?: string | null
          company_id?: string | null
          context_json?: Json | null
          context_text?: string | null
          created_at?: string
          created_by?: string
          id?: string
          is_orphan?: boolean
          orphan_detected_at?: string | null
          orphan_reason?: string | null
          parent_id?: string | null
          pinned?: boolean
          pitfalls?: Json | null
          question?: string
          references_to_check?: string[] | null
          review_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_status?: string
          scope_id?: string | null
          scope_type?: Database["public"]["Enums"]["regulation_scope_type"]
          suggested_calc_lines?: Json | null
          suggested_reservations?: string[] | null
          tags?: string[] | null
          topic?: Database["public"]["Enums"]["regulation_topic"]
          usage_count?: number
          usefulness_rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "regulation_queries_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "regulation_queries_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "regulation_queries"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          allowed: boolean
          id: string
          permission_key: string
          role_id: string
        }
        ComputedFields: never
        Insert: {
          allowed?: boolean
          id?: string
          permission_key: string
          role_id: string
        }
        Update: {
          allowed?: boolean
          id?: string
          permission_key?: string
          role_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_system_role: boolean
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_system_role?: boolean
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_system_role?: boolean
          name?: string
        }
        Relationships: []
      }
      schedule_blocks: {
        Row: {
          ai_confidence: number | null
          ai_match_reason: string | null
          calendar_id: string | null
          client_request_id: string | null
          company_id: string
          created_at: string
          deleted_at: string | null
          deleted_reason: string | null
          description: string | null
          end_at: string
          id: string
          is_all_day: boolean
          is_organizer: boolean | null
          is_private: boolean
          job_id: string | null
          last_modified: string | null
          location: string | null
          match_confidence: number | null
          match_reason: string | null
          match_state: string
          mcs_block_id: string | null
          outlook_etag: string | null
          outlook_event_id: string | null
          outlook_ical_uid: string | null
          outlook_location: string | null
          outlook_organizer: string | null
          outlook_preview: string | null
          outlook_response_status: string | null
          outlook_sensitivity: string | null
          outlook_series_master_id: string | null
          outlook_show_as: string | null
          outlook_subject: string | null
          outlook_weblink: string | null
          project_id: string | null
          source: string
          start_at: string
          suggested_project_id: string | null
          technician_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_confidence?: number | null
          ai_match_reason?: string | null
          calendar_id?: string | null
          client_request_id?: string | null
          company_id: string
          created_at?: string
          deleted_at?: string | null
          deleted_reason?: string | null
          description?: string | null
          end_at: string
          id?: string
          is_all_day?: boolean
          is_organizer?: boolean | null
          is_private?: boolean
          job_id?: string | null
          last_modified?: string | null
          location?: string | null
          match_confidence?: number | null
          match_reason?: string | null
          match_state?: string
          mcs_block_id?: string | null
          outlook_etag?: string | null
          outlook_event_id?: string | null
          outlook_ical_uid?: string | null
          outlook_location?: string | null
          outlook_organizer?: string | null
          outlook_preview?: string | null
          outlook_response_status?: string | null
          outlook_sensitivity?: string | null
          outlook_series_master_id?: string | null
          outlook_show_as?: string | null
          outlook_subject?: string | null
          outlook_weblink?: string | null
          project_id?: string | null
          source?: string
          start_at: string
          suggested_project_id?: string | null
          technician_id: string
          title?: string
          updated_at?: string
        }
        Update: {
          ai_confidence?: number | null
          ai_match_reason?: string | null
          calendar_id?: string | null
          client_request_id?: string | null
          company_id?: string
          created_at?: string
          deleted_at?: string | null
          deleted_reason?: string | null
          description?: string | null
          end_at?: string
          id?: string
          is_all_day?: boolean
          is_organizer?: boolean | null
          is_private?: boolean
          job_id?: string | null
          last_modified?: string | null
          location?: string | null
          match_confidence?: number | null
          match_reason?: string | null
          match_state?: string
          mcs_block_id?: string | null
          outlook_etag?: string | null
          outlook_event_id?: string | null
          outlook_ical_uid?: string | null
          outlook_location?: string | null
          outlook_organizer?: string | null
          outlook_preview?: string | null
          outlook_response_status?: string | null
          outlook_sensitivity?: string | null
          outlook_series_master_id?: string | null
          outlook_show_as?: string | null
          outlook_subject?: string | null
          outlook_weblink?: string | null
          project_id?: string | null
          source?: string
          start_at?: string
          suggested_project_id?: string | null
          technician_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedule_blocks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_blocks_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_blocks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_blocks_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      schedule_sync_runs: {
        Row: {
          continuation_token: string | null
          errors: string[] | null
          events_fetched: number
          finished_at: string | null
          id: string
          needs_confirmation: number
          run_id: string
          started_at: string
          status: string
          techs_processed: number
          upserts: number
        }
        ComputedFields: never
        Insert: {
          continuation_token?: string | null
          errors?: string[] | null
          events_fetched?: number
          finished_at?: string | null
          id?: string
          needs_confirmation?: number
          run_id: string
          started_at?: string
          status?: string
          techs_processed?: number
          upserts?: number
        }
        Update: {
          continuation_token?: string | null
          errors?: string[] | null
          events_fetched?: number
          finished_at?: string | null
          id?: string
          needs_confirmation?: number
          run_id?: string
          started_at?: string
          status?: string
          techs_processed?: number
          upserts?: number
        }
        Relationships: []
      }
      schedule_sync_state: {
        Row: {
          calendar_id: string
          consecutive_failures: number
          created_at: string
          delta_link: string | null
          id: string
          last_error_at: string | null
          last_error_code: string | null
          last_status: string | null
          last_synced_at: string | null
          privacy_version: number
          technician_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calendar_id: string
          consecutive_failures?: number
          created_at?: string
          delta_link?: string | null
          id?: string
          last_error_at?: string | null
          last_error_code?: string | null
          last_status?: string | null
          last_synced_at?: string | null
          privacy_version?: number
          technician_id: string
          updated_at?: string
        }
        Update: {
          calendar_id?: string
          consecutive_failures?: number
          created_at?: string
          delta_link?: string | null
          id?: string
          last_error_at?: string | null
          last_error_code?: string | null
          last_status?: string | null
          last_synced_at?: string | null
          privacy_version?: number
          technician_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "schedule_sync_state_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      security_audit_log: {
        Row: {
          action: string
          actor_user_id: string | null
          created_at: string
          id: string
          metadata: Json | null
          target_id: string
          target_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id: string
          target_type: string
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          target_id?: string
          target_type?: string
        }
        Relationships: []
      }
      security_company_backfill_log: {
        Row: {
          company_id: string
          created_at: string
          id: number
          row_id: string
          source: string
          table_name: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: number
          row_id: string
          source: string
          table_name: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: number
          row_id?: string
          source?: string
          table_name?: string
        }
        Relationships: []
      }
      service_jobs: {
        Row: {
          address: string | null
          case_id: string | null
          client_request_id: string | null
          company_id: string
          created_at: string
          created_by: string | null
          description: string | null
          ends_at: string
          id: string
          project_id: string | null
          starts_at: string
          status: string
          technician_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          case_id?: string | null
          client_request_id?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at: string
          id?: string
          project_id?: string | null
          starts_at: string
          status?: string
          technician_id: string
          title?: string
          updated_at?: string
        }
        Update: {
          address?: string | null
          case_id?: string | null
          client_request_id?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string
          id?: string
          project_id?: string | null
          starts_at?: string
          status?: string
          technician_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_jobs_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_jobs_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_jobs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_jobs_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      service_journal_shares: {
        Row: {
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          journal_id: string
          pin_hash: string | null
          token: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          journal_id: string
          pin_hash?: string | null
          token?: string
          view_count?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          journal_id?: string
          pin_hash?: string | null
          token?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_journal_shares_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_journal_shares_journal_id_fkey"
            columns: ["journal_id"]
            isOneToOne: false
            referencedRelation: "service_journals"
            referencedColumns: ["id"]
          },
        ]
      }
      service_journals: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          approved_by_portal_user_id: string | null
          approved_version: number | null
          billing_status: string
          company_id: string | null
          content: NonNullable<Json>
          created_at: string
          created_by: string | null
          id: string
          locked_at: string | null
          pdf_storage_path: string | null
          project_id: string
          report_type: string
          section_visibility: Json | null
          sent_at: string | null
          sent_to_email: string | null
          signatures: Json | null
          status: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          approved_by_portal_user_id?: string | null
          approved_version?: number | null
          billing_status?: string
          company_id?: string | null
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          locked_at?: string | null
          pdf_storage_path?: string | null
          project_id: string
          report_type?: string
          section_visibility?: Json | null
          sent_at?: string | null
          sent_to_email?: string | null
          signatures?: Json | null
          status?: string
          updated_at?: string
          version?: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          approved_by_portal_user_id?: string | null
          approved_version?: number | null
          billing_status?: string
          company_id?: string | null
          content?: NonNullable<Json>
          created_at?: string
          created_by?: string | null
          id?: string
          locked_at?: string | null
          pdf_storage_path?: string | null
          project_id?: string
          report_type?: string
          section_visibility?: Json | null
          sent_at?: string | null
          sent_to_email?: string | null
          signatures?: Json | null
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_journals_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_journals_approved_by_portal_user_id_fkey"
            columns: ["approved_by_portal_user_id"]
            isOneToOne: false
            referencedRelation: "customer_portal_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_journals_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_journals_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_journals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      space_members: {
        Row: {
          added_by: string | null
          created_at: string
          id: string
          role: string
          space_id: string
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          id?: string
          role?: string
          space_id: string
          user_account_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          id?: string
          role?: string
          space_id?: string
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "space_members_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "space_members_space_id_fkey"
            columns: ["space_id"]
            isOneToOne: false
            referencedRelation: "project_spaces"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "space_members_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      superoffice_settings: {
        Row: {
          auto_assign_enabled: boolean
          auto_assign_sales_user_id: string | null
          auto_assign_service_user_id: string | null
          auto_triage_enabled: boolean
          catchall_enabled: boolean
          catchall_mailbox_address: string | null
          company_id: string
          default_case_scope: string
          default_case_status: string
          default_mailbox_address: string | null
          default_priority: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_assign_enabled?: boolean
          auto_assign_sales_user_id?: string | null
          auto_assign_service_user_id?: string | null
          auto_triage_enabled?: boolean
          catchall_enabled?: boolean
          catchall_mailbox_address?: string | null
          company_id: string
          default_case_scope?: string
          default_case_status?: string
          default_mailbox_address?: string | null
          default_priority?: string
          updated_at?: string
        }
        Update: {
          auto_assign_enabled?: boolean
          auto_assign_sales_user_id?: string | null
          auto_assign_service_user_id?: string | null
          auto_triage_enabled?: boolean
          catchall_enabled?: boolean
          catchall_mailbox_address?: string | null
          company_id?: string
          default_case_scope?: string
          default_case_status?: string
          default_mailbox_address?: string | null
          default_priority?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "superoffice_settings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      system_sender_test_runs: {
        Row: {
          actor: string
          claimed_at: string
          finished_at: string | null
          http_status: number | null
          id: string
          outcome: string | null
          recipient: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          claimed_at?: string
          finished_at?: string | null
          http_status?: number | null
          id?: string
          outcome?: string | null
          recipient: string
        }
        Update: {
          actor?: string
          claimed_at?: string
          finished_at?: string | null
          http_status?: number | null
          id?: string
          outcome?: string | null
          recipient?: string
        }
        Relationships: []
      }
      task_assignees: {
        Row: {
          calendar_event_id: string | null
          created_at: string
          id: string
          notified_at: string | null
          removed_at: string | null
          role: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calendar_event_id?: string | null
          created_at?: string
          id?: string
          notified_at?: string | null
          removed_at?: string | null
          role?: string
          task_id: string
          user_id: string
        }
        Update: {
          calendar_event_id?: string | null
          created_at?: string
          id?: string
          notified_at?: string | null
          removed_at?: string | null
          role?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_assignees_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_attachments: {
        Row: {
          created_at: string
          document_id: string
          id: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_id: string
          id?: string
          task_id: string
        }
        Update: {
          created_at?: string
          document_id?: string
          id?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_attachments_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_attachments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_message_attachments: {
        Row: {
          company_id: string
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          message_id: string
          mime_type: string | null
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          message_id: string
          mime_type?: string | null
          uploaded_by?: string | null
        }
        Update: {
          company_id?: string
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          message_id?: string
          mime_type?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_message_attachments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_message_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "task_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      task_messages: {
        Row: {
          author_email: string | null
          author_name: string | null
          author_user_id: string | null
          body: string | null
          body_html: string | null
          company_id: string
          created_at: string
          deleted_at: string | null
          direction: string | null
          edited_at: string | null
          email_status: string | null
          external_in_reply_to: string | null
          external_message_id: string | null
          external_references: string[] | null
          id: string
          inbound_received_at: string | null
          message_type: string
          metadata: NonNullable<Json>
          priority: string
          raw_headers: Json | null
          recipients: Json | null
          reply_to_address: string | null
          reply_to_message_id: string | null
          subject: string | null
          task_id: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          author_email?: string | null
          author_name?: string | null
          author_user_id?: string | null
          body?: string | null
          body_html?: string | null
          company_id: string
          created_at?: string
          deleted_at?: string | null
          direction?: string | null
          edited_at?: string | null
          email_status?: string | null
          external_in_reply_to?: string | null
          external_message_id?: string | null
          external_references?: string[] | null
          id?: string
          inbound_received_at?: string | null
          message_type?: string
          metadata?: NonNullable<Json>
          priority?: string
          raw_headers?: Json | null
          recipients?: Json | null
          reply_to_address?: string | null
          reply_to_message_id?: string | null
          subject?: string | null
          task_id: string
          thread_id: string
        }
        Update: {
          author_email?: string | null
          author_name?: string | null
          author_user_id?: string | null
          body?: string | null
          body_html?: string | null
          company_id?: string
          created_at?: string
          deleted_at?: string | null
          direction?: string | null
          edited_at?: string | null
          email_status?: string | null
          external_in_reply_to?: string | null
          external_message_id?: string | null
          external_references?: string[] | null
          id?: string
          inbound_received_at?: string | null
          message_type?: string
          metadata?: NonNullable<Json>
          priority?: string
          raw_headers?: Json | null
          recipients?: Json | null
          reply_to_address?: string | null
          reply_to_message_id?: string | null
          subject?: string | null
          task_id?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_messages_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_messages_reply_to_message_id_fkey"
            columns: ["reply_to_message_id"]
            isOneToOne: false
            referencedRelation: "task_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_messages_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "task_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      task_thread_digest_deliveries: {
        Row: {
          company_id: string | null
          digest_type: string
          id: string
          item_count: number
          metadata: Json | null
          sent_at: string
          summary_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          digest_type?: string
          id?: string
          item_count?: number
          metadata?: Json | null
          sent_at?: string
          summary_date: string
          user_id: string
        }
        Update: {
          company_id?: string | null
          digest_type?: string
          id?: string
          item_count?: number
          metadata?: Json | null
          sent_at?: string
          summary_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_thread_digest_deliveries_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      task_thread_escalations: {
        Row: {
          created_at: string
          id: string
          last_reminded_at: string
          message_id: string
          reminder_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_reminded_at?: string
          message_id: string
          reminder_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_reminded_at?: string
          message_id?: string
          reminder_count?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_thread_escalations_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "task_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      task_thread_reads: {
        Row: {
          created_at: string
          id: string
          last_read_at: string
          last_read_message_id: string | null
          thread_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          last_read_at?: string
          last_read_message_id?: string | null
          thread_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_read_at?: string
          last_read_message_id?: string | null
          thread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_thread_reads_last_read_message_id_fkey"
            columns: ["last_read_message_id"]
            isOneToOne: false
            referencedRelation: "task_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_thread_reads_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "task_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      task_threads: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          last_message_at: string | null
          task_id: string
          thread_token: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          task_id: string
          thread_token?: string | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          task_id?: string
          thread_token?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_threads_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_threads_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: true
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          ai_confidence: number | null
          ai_rationale: string | null
          ai_suggested: boolean
          assigned_user_id: string | null
          calendar_event_id: string | null
          calendar_provider: string | null
          client_request_id: string | null
          company_id: string
          created_at: string
          created_by: string
          description: string | null
          due_at: string | null
          estimated_minutes: number | null
          id: string
          linked_lead_id: string | null
          linked_offer_id: string | null
          linked_project_id: string | null
          linked_work_order_id: string | null
          owner_user_id: string | null
          planned_end_at: string | null
          planned_start_at: string | null
          priority: string
          source_case_id: string | null
          source_case_item_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_confidence?: number | null
          ai_rationale?: string | null
          ai_suggested?: boolean
          assigned_user_id?: string | null
          calendar_event_id?: string | null
          calendar_provider?: string | null
          client_request_id?: string | null
          company_id: string
          created_at?: string
          created_by: string
          description?: string | null
          due_at?: string | null
          estimated_minutes?: number | null
          id?: string
          linked_lead_id?: string | null
          linked_offer_id?: string | null
          linked_project_id?: string | null
          linked_work_order_id?: string | null
          owner_user_id?: string | null
          planned_end_at?: string | null
          planned_start_at?: string | null
          priority?: string
          source_case_id?: string | null
          source_case_item_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          ai_confidence?: number | null
          ai_rationale?: string | null
          ai_suggested?: boolean
          assigned_user_id?: string | null
          calendar_event_id?: string | null
          calendar_provider?: string | null
          client_request_id?: string | null
          company_id?: string
          created_at?: string
          created_by?: string
          description?: string | null
          due_at?: string | null
          estimated_minutes?: number | null
          id?: string
          linked_lead_id?: string | null
          linked_offer_id?: string | null
          linked_project_id?: string | null
          linked_work_order_id?: string | null
          owner_user_id?: string | null
          planned_end_at?: string | null
          planned_start_at?: string | null
          priority?: string
          source_case_id?: string | null
          source_case_item_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_source_case_id_fkey"
            columns: ["source_case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_source_case_item_id_fkey"
            columns: ["source_case_item_id"]
            isOneToOne: false
            referencedRelation: "case_items"
            referencedColumns: ["id"]
          },
        ]
      }
      technicians: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          avatar_id: string | null
          birth_date: string | null
          color: string | null
          created_at: string
          deleted_at: string | null
          deleted_by: string | null
          driver_license_classes: string | null
          email: string
          hms_card_expires_at: string | null
          hms_card_number: string | null
          id: string
          is_plannable_resource: boolean
          microsoft_user_id: string | null
          name: string
          notes: string | null
          trade_certificate_type: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_by?: string | null
          avatar_id?: string | null
          birth_date?: string | null
          color?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          driver_license_classes?: string | null
          email: string
          hms_card_expires_at?: string | null
          hms_card_number?: string | null
          id?: string
          is_plannable_resource?: boolean
          microsoft_user_id?: string | null
          name: string
          notes?: string | null
          trade_certificate_type?: string | null
          user_id: string
        }
        Update: {
          archived_at?: string | null
          archived_by?: string | null
          avatar_id?: string | null
          birth_date?: string | null
          color?: string | null
          created_at?: string
          deleted_at?: string | null
          deleted_by?: string | null
          driver_license_classes?: string | null
          email?: string
          hms_card_expires_at?: string | null
          hms_card_number?: string | null
          id?: string
          is_plannable_resource?: boolean
          microsoft_user_id?: string | null
          name?: string
          notes?: string | null
          trade_certificate_type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tenant_settings: {
        Row: {
          id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      tripletex_connections: {
        Row: {
          capabilities: string[]
          company_id: string
          created_at: string
          disabled_reason: string | null
          enabled_at: string | null
          enabled_by: string | null
          environment: string
          expected_tripletex_company_id: number | null
          id: string
          last_health_at: string | null
          last_health_request_id: string | null
          last_health_status: string | null
          mode: string
          secret_name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          capabilities?: string[]
          company_id: string
          created_at?: string
          disabled_reason?: string | null
          enabled_at?: string | null
          enabled_by?: string | null
          environment: string
          expected_tripletex_company_id?: number | null
          id?: string
          last_health_at?: string | null
          last_health_request_id?: string | null
          last_health_status?: string | null
          mode?: string
          secret_name: string
          updated_at?: string
        }
        Update: {
          capabilities?: string[]
          company_id?: string
          created_at?: string
          disabled_reason?: string | null
          enabled_at?: string | null
          enabled_by?: string | null
          environment?: string
          expected_tripletex_company_id?: number | null
          id?: string
          last_health_at?: string | null
          last_health_request_id?: string | null
          last_health_status?: string | null
          mode?: string
          secret_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tripletex_connections_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      tripletex_health_checks: {
        Row: {
          checked_at: string
          checked_by: string | null
          company_id: number | null
          company_name: string | null
          environment: string
          http_status: number | null
          id: string
          latency_ms: number | null
          message: string | null
          project_sample_count: number | null
          request_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          checked_by?: string | null
          company_id?: number | null
          company_name?: string | null
          environment?: string
          http_status?: number | null
          id?: string
          latency_ms?: number | null
          message?: string | null
          project_sample_count?: number | null
          request_id?: string | null
          status: string
        }
        Update: {
          checked_at?: string
          checked_by?: string | null
          company_id?: number | null
          company_name?: string | null
          environment?: string
          http_status?: number | null
          id?: string
          latency_ms?: number | null
          message?: string | null
          project_sample_count?: number | null
          request_id?: string | null
          status?: string
        }
        Relationships: []
      }
      tripletex_import_runs: {
        Row: {
          company_id: string
          counts: NonNullable<Json>
          created_at: string
          error_message: string | null
          finished_at: string | null
          id: string
          mode: string
          preview_payload: Json | null
          source_filename: string | null
          started_at: string
          started_by: string | null
          status: string
          total_rows: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          counts?: NonNullable<Json>
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: string
          mode: string
          preview_payload?: Json | null
          source_filename?: string | null
          started_at?: string
          started_by?: string | null
          status?: string
          total_rows?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          counts?: NonNullable<Json>
          created_at?: string
          error_message?: string | null
          finished_at?: string | null
          id?: string
          mode?: string
          preview_payload?: Json | null
          source_filename?: string | null
          started_at?: string
          started_by?: string | null
          status?: string
          total_rows?: number
          updated_at?: string
        }
        Relationships: []
      }
      tripletex_links: {
        Row: {
          company_id: string
          connection_id: string | null
          created_at: string
          created_by: string | null
          environment: string
          id: string
          last_verified_at: string | null
          link_source: string
          mcs_entity_id: string
          mcs_entity_type: string
          status: string
          tripletex_company_id: number
          tripletex_id: number | null
          tripletex_name: string | null
          tripletex_number: string | null
          tripletex_version: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          connection_id?: string | null
          created_at?: string
          created_by?: string | null
          environment: string
          id?: string
          last_verified_at?: string | null
          link_source: string
          mcs_entity_id: string
          mcs_entity_type: string
          status?: string
          tripletex_company_id: number
          tripletex_id?: number | null
          tripletex_name?: string | null
          tripletex_number?: string | null
          tripletex_version?: number | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          connection_id?: string | null
          created_at?: string
          created_by?: string | null
          environment?: string
          id?: string
          last_verified_at?: string | null
          link_source?: string
          mcs_entity_id?: string
          mcs_entity_type?: string
          status?: string
          tripletex_company_id?: number
          tripletex_id?: number | null
          tripletex_name?: string | null
          tripletex_number?: string | null
          tripletex_version?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tripletex_links_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "tripletex_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      tripletex_operations: {
        Row: {
          actor: string | null
          attempts: number
          connection_id: string
          created_at: string
          error_code: string | null
          http_status: number | null
          id: string
          idempotency_key: string
          mcs_entity_id: string | null
          mcs_entity_type: string | null
          operation: string
          payload_hash: string | null
          request_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor?: string | null
          attempts?: number
          connection_id: string
          created_at?: string
          error_code?: string | null
          http_status?: number | null
          id?: string
          idempotency_key: string
          mcs_entity_id?: string | null
          mcs_entity_type?: string | null
          operation: string
          payload_hash?: string | null
          request_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          actor?: string | null
          attempts?: number
          connection_id?: string
          created_at?: string
          error_code?: string | null
          http_status?: number | null
          id?: string
          idempotency_key?: string
          mcs_entity_id?: string | null
          mcs_entity_type?: string | null
          operation?: string
          payload_hash?: string | null
          request_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tripletex_operations_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "tripletex_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      tripletex_project_mappings: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          last_imported_at: string | null
          last_payload_hash: string | null
          mcs_project_id: string
          tripletex_project_id: string
          tripletex_project_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          last_imported_at?: string | null
          last_payload_hash?: string | null
          mcs_project_id: string
          tripletex_project_id: string
          tripletex_project_number?: string | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          last_imported_at?: string | null
          last_payload_hash?: string | null
          mcs_project_id?: string
          tripletex_project_id?: string
          tripletex_project_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tripletex_project_mappings_mcs_project_id_fkey"
            columns: ["mcs_project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      user_accounts: {
        Row: {
          auth_user_id: string
          company_id: string
          created_at: string
          id: string
          is_active: boolean
          link_source: string
          person_id: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          auth_user_id: string
          company_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          link_source?: string
          person_id: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          auth_user_id?: string
          company_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          link_source?: string
          person_id?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_accounts_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_accounts_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_accounts_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
      user_documents: {
        Row: {
          ai_processed_at: string | null
          category: string
          confidence_json: Json | null
          confirmed_at: string | null
          confirmed_by: string | null
          confirmed_fields_json: Json | null
          created_at: string
          doc_type: string
          expires_at: string | null
          extracted_fields_json: Json | null
          file_name: string
          file_path: string
          id: string
          uploaded_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_processed_at?: string | null
          category?: string
          confidence_json?: Json | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_fields_json?: Json | null
          created_at?: string
          doc_type?: string
          expires_at?: string | null
          extracted_fields_json?: Json | null
          file_name: string
          file_path: string
          id?: string
          uploaded_by?: string | null
          user_id: string
        }
        Update: {
          ai_processed_at?: string | null
          category?: string
          confidence_json?: Json | null
          confirmed_at?: string | null
          confirmed_by?: string | null
          confirmed_fields_json?: Json | null
          created_at?: string
          doc_type?: string
          expires_at?: string | null
          extracted_fields_json?: Json | null
          file_name?: string
          file_path?: string
          id?: string
          uploaded_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_documents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      user_memberships: {
        Row: {
          company_id: string
          created_at: string
          department_id: string | null
          id: string
          is_active: boolean
          role_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          department_id?: string | null
          id?: string
          is_active?: boolean
          role_id?: string | null
          user_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          department_id?: string | null
          id?: string
          is_active?: boolean
          role_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_memberships_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_memberships_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_memberships_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_permission_overrides: {
        Row: {
          allowed: boolean
          id: string
          permission_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowed: boolean
          id?: string
          permission_key: string
          user_id: string
        }
        Update: {
          allowed?: boolean
          id?: string
          permission_key?: string
          user_id?: string
        }
        Relationships: []
      }
      user_permission_overrides_v2: {
        Row: {
          created_at: string
          id: string
          mode: string
          permission_key: string
          scope_company_id: string | null
          scope_department_id: string | null
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          mode?: string
          permission_key: string
          scope_company_id?: string | null
          scope_department_id?: string | null
          user_account_id: string
        }
        Update: {
          created_at?: string
          id?: string
          mode?: string
          permission_key?: string
          scope_company_id?: string | null
          scope_department_id?: string | null
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_permission_overrides_v2_scope_company_id_fkey"
            columns: ["scope_company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_permission_overrides_v2_scope_department_id_fkey"
            columns: ["scope_department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_permission_overrides_v2_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_role_assignments: {
        Row: {
          created_at: string
          id: string
          role_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_role_assignments_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      user_roles_v2: {
        Row: {
          created_at: string
          id: string
          role_id: string
          scope_company_id: string | null
          scope_department_id: string | null
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role_id: string
          scope_company_id?: string | null
          scope_department_id?: string | null
          user_account_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role_id?: string
          scope_company_id?: string | null
          scope_department_id?: string | null
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_v2_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "roles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_v2_scope_company_id_fkey"
            columns: ["scope_company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_v2_scope_department_id_fkey"
            columns: ["scope_department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_v2_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_scopes: {
        Row: {
          company_id: string
          created_at: string
          department_id: string | null
          id: string
          user_account_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          department_id?: string | null
          id?: string
          user_account_id: string
        }
        Update: {
          company_id?: string
          created_at?: string
          department_id?: string | null
          id?: string
          user_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_scopes_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_scopes_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_scopes_user_account_id_fkey"
            columns: ["user_account_id"]
            isOneToOne: false
            referencedRelation: "user_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      work_orders: {
        Row: {
          case_id: string | null
          company_id: string
          created_at: string
          created_by: string | null
          description: string | null
          ends_at: string
          id: string
          project_id: string | null
          starts_at: string
          status: string
          technician_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          case_id?: string | null
          company_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at: string
          id?: string
          project_id?: string | null
          starts_at: string
          status?: string
          technician_id: string
          title?: string
          updated_at?: string
        }
        Update: {
          case_id?: string | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string
          id?: string
          project_id?: string | null
          starts_at?: string
          status?: string
          technician_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      worktime_alert_actions: {
        Row: {
          action: string
          alert_id: string
          created_at: string
          id: string
          notes: string | null
          performed_by: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          alert_id: string
          created_at?: string
          id?: string
          notes?: string | null
          performed_by?: string | null
        }
        Update: {
          action?: string
          alert_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          performed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "worktime_alert_actions_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "worktime_alerts"
            referencedColumns: ["id"]
          },
        ]
      }
      worktime_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          assigned_to: string | null
          company_id: string
          consequence: string
          created_at: string
          explanation: string | null
          id: string
          period_end: string
          period_start: string
          possible_company_consequence: string | null
          recommended_action: string | null
          resolution_comment: string | null
          resolved_at: string | null
          resolved_by: string | null
          rule_key: string
          severity: string
          source_import_batch_id: string | null
          status: string
          suggested_action: string
          threshold: number
          title: string | null
          updated_at: string
          user_id: string
          value: number
          why: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          assigned_to?: string | null
          company_id: string
          consequence: string
          created_at?: string
          explanation?: string | null
          id?: string
          period_end: string
          period_start: string
          possible_company_consequence?: string | null
          recommended_action?: string | null
          resolution_comment?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          rule_key: string
          severity?: string
          source_import_batch_id?: string | null
          status?: string
          suggested_action: string
          threshold: number
          title?: string | null
          updated_at?: string
          user_id: string
          value: number
          why: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          assigned_to?: string | null
          company_id?: string
          consequence?: string
          created_at?: string
          explanation?: string | null
          id?: string
          period_end?: string
          period_start?: string
          possible_company_consequence?: string | null
          recommended_action?: string | null
          resolution_comment?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          rule_key?: string
          severity?: string
          source_import_batch_id?: string | null
          status?: string
          suggested_action?: string
          threshold?: number
          title?: string | null
          updated_at?: string
          user_id?: string
          value?: number
          why?: string
        }
        Relationships: [
          {
            foreignKeyName: "worktime_alerts_source_import_batch_id_fkey"
            columns: ["source_import_batch_id"]
            isOneToOne: false
            referencedRelation: "worktime_import_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      worktime_entries: {
        Row: {
          activity: string | null
          adjustment_reason: string | null
          approved_at: string | null
          approved_by: string | null
          batch_id: string | null
          break_minutes: number
          company_id: string
          created_at: string
          created_manually: boolean
          description: string | null
          employee_name: string | null
          end_at: string | null
          external_employee_id: string | null
          hours: number
          hours_overtime: number
          id: string
          manually_adjusted: boolean
          ordinary_hours: number
          project_external_ref: string | null
          project_id: string | null
          project_number_raw: string | null
          raw_payload: Json | null
          source_external_id: string | null
          source_hash: string
          source_system: string
          start_at: string | null
          status: string
          time_type: string | null
          total_hours: number
          updated_at: string
          user_id: string | null
          work_date: string
        }
        ComputedFields: never
        Insert: {
          activity?: string | null
          adjustment_reason?: string | null
          approved_at?: string | null
          approved_by?: string | null
          batch_id?: string | null
          break_minutes?: number
          company_id: string
          created_at?: string
          created_manually?: boolean
          description?: string | null
          employee_name?: string | null
          end_at?: string | null
          external_employee_id?: string | null
          hours?: number
          hours_overtime?: number
          id?: string
          manually_adjusted?: boolean
          ordinary_hours?: number
          project_external_ref?: string | null
          project_id?: string | null
          project_number_raw?: string | null
          raw_payload?: Json | null
          source_external_id?: string | null
          source_hash: string
          source_system?: string
          start_at?: string | null
          status?: string
          time_type?: string | null
          total_hours?: number
          updated_at?: string
          user_id?: string | null
          work_date: string
        }
        Update: {
          activity?: string | null
          adjustment_reason?: string | null
          approved_at?: string | null
          approved_by?: string | null
          batch_id?: string | null
          break_minutes?: number
          company_id?: string
          created_at?: string
          created_manually?: boolean
          description?: string | null
          employee_name?: string | null
          end_at?: string | null
          external_employee_id?: string | null
          hours?: number
          hours_overtime?: number
          id?: string
          manually_adjusted?: boolean
          ordinary_hours?: number
          project_external_ref?: string | null
          project_id?: string | null
          project_number_raw?: string | null
          raw_payload?: Json | null
          source_external_id?: string | null
          source_hash?: string
          source_system?: string
          start_at?: string | null
          status?: string
          time_type?: string | null
          total_hours?: number
          updated_at?: string
          user_id?: string | null
          work_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "worktime_entries_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "worktime_import_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      worktime_import_batches: {
        Row: {
          company_id: string
          created_at: string
          error_message: string | null
          filename: string | null
          finished_at: string | null
          id: string
          imported_by: string | null
          mapping: Json | null
          new_rows: number | null
          skipped_rows: number | null
          source_system: string
          status: string
          total_rows: number | null
          unchanged_rows: number | null
          updated_rows: number | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          error_message?: string | null
          filename?: string | null
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          mapping?: Json | null
          new_rows?: number | null
          skipped_rows?: number | null
          source_system?: string
          status?: string
          total_rows?: number | null
          unchanged_rows?: number | null
          updated_rows?: number | null
        }
        Update: {
          company_id?: string
          created_at?: string
          error_message?: string | null
          filename?: string | null
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          mapping?: Json | null
          new_rows?: number | null
          skipped_rows?: number | null
          source_system?: string
          status?: string
          total_rows?: number | null
          unchanged_rows?: number | null
          updated_rows?: number | null
        }
        Relationships: []
      }
      worktime_rule_checks: {
        Row: {
          checked_at: string
          company_id: string
          id: string
          period_end: string
          period_start: string
          rule_key: string
          status: string
          threshold: number
          user_id: string
          value: number
        }
        ComputedFields: never
        Insert: {
          checked_at?: string
          company_id: string
          id?: string
          period_end: string
          period_start: string
          rule_key: string
          status: string
          threshold: number
          user_id: string
          value: number
        }
        Update: {
          checked_at?: string
          company_id?: string
          id?: string
          period_end?: string
          period_start?: string
          rule_key?: string
          status?: string
          threshold?: number
          user_id?: string
          value?: number
        }
        Relationships: []
      }
      worktime_rulesets: {
        Row: {
          active_from: string | null
          active_to: string | null
          company_id: string
          created_at: string
          description: string | null
          id: string
          is_default: boolean
          name: string
          rules: NonNullable<Json>
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          active_from?: string | null
          active_to?: string | null
          company_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          name: string
          rules?: NonNullable<Json>
          updated_at?: string
          version?: number
        }
        Update: {
          active_from?: string | null
          active_to?: string | null
          company_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_default?: boolean
          name?: string
          rules?: NonNullable<Json>
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
    }
    Views: {
      technicians_v: {
        Row: {
          archived_at: string | null
          archived_by: string | null
          birth_date: string | null
          color: string | null
          company_id: string | null
          created_at: string | null
          department_id: string | null
          driver_license_classes: string | null
          email: string | null
          hms_card_expires_at: string | null
          hms_card_number: string | null
          id: string | null
          is_plannable_resource: boolean | null
          name: string | null
          notes: string | null
          trade_certificate_type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "employment_profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employment_profiles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      v_compliance_competence_status: {
        Row: {
          category: string | null
          company_id: string | null
          competence_type_id: string | null
          days_to_expiry: number | null
          expires_at: string | null
          has_document: boolean | null
          id: string | null
          person_id: string | null
          requires_document: boolean | null
          status: string | null
          type_name: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "compliance_competences_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "internal_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_competences_competence_type_id_fkey"
            columns: ["competence_type_id"]
            isOneToOne: false
            referencedRelation: "compliance_competence_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_competences_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "people"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "compliance_competences_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "technicians_v"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _access_matrix: {
        Args: { _account?: string }
        Returns: {
          allowed: boolean
          auth_user_id: string
          company_id: string
          module_key: string
          server_allowed: boolean
          source: string
          user_account_id: string
        }[]
      }
      _central_calendar_eligible: {
        Args: { _company: string; _tech: string }
        Returns: string
      }
      _notif_admin_user_ids: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      _ofp_apply_auto: {
        Args: {
          _email: string
          _label: string
          _name: string
          _role: string
          _shared: boolean
          _sid: string
          _tid: string
          _type: string
          _uid: string
        }
        Returns: undefined
      }
      _ofp_safe_sync: { Args: { _sid: string }; Returns: undefined }
      _register_actor: { Args: Record<PropertyKey, never>; Returns: string }
      accept_portal_invitation: { Args: { _token: string }; Returns: Json }
      access_snapshot_diff: {
        Args: { _after: string; _before: string }
        Returns: {
          after_allowed: boolean
          after_source: string
          before_allowed: boolean
          before_source: string
          company_id: string
          module_key: string
          user_account_id: string
        }[]
      }
      account_auth_user: { Args: { _account: string }; Returns: string }
      activate_central_calendar: {
        Args: { _company: string; _phrase: string; _tech: string }
        Returns: string
      }
      activate_central_calendar_batch: {
        Args: { _company: string; _phrase: string; _techs: string[] }
        Returns: number
      }
      activity_entity_company: {
        Args: { _commercial_case: string; _id: string; _type: string }
        Returns: string
      }
      admin_effective_module_access: {
        Args: { _account: string }
        Returns: {
          allowed: boolean
          company_id: string
          module_key: string
          server_allowed: boolean
          source: string
        }[]
      }
      admin_organization_inventory: {
        Args: { _kind: string; _offset?: number }
        Returns: Json
      }
      admin_tier_shadow_diff: {
        Args: Record<PropertyKey, never>
        Returns: {
          auth_user_id: string
          company_admin_after: string[]
          full_name: string
          is_admin_now: boolean
          legacy_admin: boolean
          legacy_super_admin: boolean
          member_of: string[]
          superadmin_after: boolean
          v1_manage_users: boolean
        }[]
      }
      admin_user_access_context: { Args: { _account: string }; Returns: Json }
      answer_field_request_by_token: {
        Args: {
          _request_id: string
          _submitter_name?: string
          _token: string
          _value: Json
        }
        Returns: Json
      }
      apply_duplicate_schedule_blocks_cleanup: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      approve_central_calendar_conflict: {
        Args: { _review: string }
        Returns: boolean
      }
      approve_doc_rule: { Args: { _rule_id: string }; Returns: Json }
      assess_person_requirement: {
        Args: {
          _client_request_id?: string
          _company_id: string
          _person_id: string
          _reason: string
          _requirement_id: string
          _revoke_id?: string
          _valid_until?: string
        }
        Returns: string
      }
      assignment_schedule_signature: {
        Args: { _event: string; _user: string }
        Returns: string
      }
      attach_competence_document: {
        Args: {
          _actor: string
          _client_request_id: string
          _competence_id: string
          _file_name: string
          _file_size: number
          _path: string
        }
        Returns: string
      }
      backfill_commercial_cases_for_active: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      bootstrap_central_calendar: {
        Args: { _company: string; _phrase: string; _tech: string }
        Returns: string
      }
      calculation_company_id: { Args: { _id: string }; Returns: string }
      can_access_conversation_post: {
        Args: { _post_id: string }
        Returns: boolean
      }
      can_access_dle_package_file: {
        Args: { _package: string }
        Returns: boolean
      }
      can_access_document_export: { Args: { _id: string }; Returns: boolean }
      can_access_order_company: {
        Args: { _company_id: string; _uid: string }
        Returns: boolean
      }
      can_access_orders_module: { Args: { _uid: string }; Returns: boolean }
      can_access_record: {
        Args: {
          _record_company_id: string
          _record_created_by: string
          _record_department_id: string
          _record_id: string
          _user_id: string
        }
        Returns: boolean
      }
      can_access_record_v2: {
        Args: {
          _auth_user_id: string
          _record_company_id: string
          _record_created_by: string
          _record_department_id: string
          _record_id: string
        }
        Returns: boolean
      }
      can_generate_offer_pdf: {
        Args: { _calculation_id: string; _preview?: boolean }
        Returns: boolean
      }
      can_plan_for_company: {
        Args: { _company_id: string; _uid: string }
        Returns: boolean
      }
      can_read_job_attachment: {
        Args: { _name: string; _owner: string }
        Returns: boolean
      }
      can_view_planning_finance: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      can_write_job_attachment: { Args: { _name: string }; Returns: boolean }
      central_calendar_api_smoke_proven: {
        Args: { _company: string }
        Returns: boolean
      }
      central_calendar_automatic_pilot_proven: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      central_calendar_mailbox_active: {
        Args: {
          _changed: string
          _company: string
          _day: string
          _mailbox: string
          _tech: string
        }
        Returns: boolean
      }
      central_calendar_status: {
        Args: { _company: string }
        Returns: {
          event_id: string
          has_outlook_copy: boolean
          last_operation: string
          link_state: string
          mailbox: string
          technician_id: string
          updated_at: string
          work_date: string
        }[]
      }
      check_permission: {
        Args: { _perm: string; _user_id: string }
        Returns: boolean
      }
      check_permission_v2: {
        Args: { _auth_user_id: string; _perm: string }
        Returns: boolean
      }
      check_permission_v2_company: {
        Args: { _auth_user_id: string; _company_id: string; _perm: string }
        Returns: boolean
      }
      check_required_forms: {
        Args: { _project_id: string; _rule: string }
        Returns: Json
      }
      claim_calendar_sync: {
        Args: {
          _job_id: string
          _lock_window_seconds?: number
          _operation_id: string
          _provider: string
          _technician_id: string
          _user_id: string
        }
        Returns: Json
      }
      claim_central_calendar_day: {
        Args: {
          _change_key: string
          _company: string
          _day: string
          _end: string
          _event: string
          _graph_id: string
          _key: string
          _kind: string
          _mailbox: string
          _payload: Json
          _start: string
          _tech: string
        }
        Returns: string
      }
      claim_job_calendar_one_shot: {
        Args: {
          _actor: string
          _calendar_signature: string
          _confirm: string
          _hash: string
          _override: boolean
          _resource_plan_confirmed: boolean
          _run: string
        }
        Returns: boolean
      }
      claim_job_email_attempt: {
        Args: {
          _event: string
          _key: string
          _retry?: boolean
          _technician: string
        }
        Returns: boolean
      }
      cleanup_empty_calculations: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      company_role_permission: {
        Args: { _company: string; _perm: string; _uid: string }
        Returns: boolean
      }
      company_tripletex_integrated: {
        Args: { _company_id: string }
        Returns: boolean
      }
      competence_document_can_manage: {
        Args: { _actor: string; _competence_id: string }
        Returns: string
      }
      competence_document_can_view: {
        Args: { _actor: string; _competence_id: string }
        Returns: boolean
      }
      complete_form_instance: {
        Args: { _expected_revision: number; _id: string }
        Returns: Json
      }
      complete_person_import: {
        Args: { _actor: string; _auth_user: string; _row: Json }
        Returns: Json
      }
      compliance_active_requirement_assessment: {
        Args: {
          _company_id: string
          _person_id: string
          _requirement_id: string
        }
        Returns: {
          assessed_at: string
          assessed_by: string
          assessor_name: string
          client_request_id: string
          company_id: string
          competence_type_id: string
          decision: string
          employment_context: NonNullable<Json>
          id: string
          person_id: string
          reason: string
          requirement_id: string
          requirement_updated_at: string
          revoked_assessment_id: string | null
          valid_until: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "compliance_requirement_assessments"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      compliance_competence_status: {
        Args: {
          _expires_at: string
          _has_document: boolean
          _requires_document: boolean
        }
        Returns: string
      }
      compliance_effective_requirements: {
        Args: { _company_id: string; _person_id?: string }
        Returns: {
          competence_type_id: string
          document_required: boolean
          person_id: string
          reason: string
          required: boolean
          requirement_id: string
          source_label: string
          source_scope: string
          validity_months: number
          warning_days: number
        }[]
      }
      compliance_requirement_impact: {
        Args: { _company_id: string }
        Returns: {
          affected_people: number
          requirement_id: string
        }[]
      }
      compliance_requirement_status: {
        Args: { _company_id: string; _person_id?: string }
        Returns: {
          competence_id: string
          competence_type_id: string
          days_until: number
          document_required: boolean
          expires_at: string
          has_document: boolean
          person_id: string
          reason: string
          required: boolean
          requirement_id: string
          source_label: string
          source_scope: string
          status: string
          validity_months: number
          warning_days: number
        }[]
      }
      compliance_requirement_status_details: {
        Args: { _company_id: string; _person_id?: string }
        Returns: Json[]
      }
      compute_submission_summary: {
        Args: { _submission_id: string }
        Returns: Json
      }
      confirm_person_login_link: {
        Args: { _person_id: string }
        Returns: undefined
      }
      contract_watch_update: {
        Args: {
          _action: string
          _consent_text?: string
          _dismissed?: number
          _retention?: number
        }
        Returns: Json
      }
      conversation_thread_company_id: { Args: { _id: string }; Returns: string }
      convert_offer_to_project: {
        Args: {
          _mode: string
          _offer_id: string
          _project_id: string
          _request_id: string
          _title: string
        }
        Returns: Json
      }
      create_material_suggestion: {
        Args: {
          p_comment: string
          p_description: string
          p_elnr: string
          p_email: string
          p_name: string
          p_provided_by: string
          p_quantity: number
          p_token: string
          p_unit: string
        }
        Returns: string
      }
      create_portal_invitation: {
        Args: {
          _customer_id: string
          _email: string
          _full_name: string
          _portal_role: string
          _project_ids: string[]
        }
        Returns: Json
      }
      create_standalone_resource_task: {
        Args: {
          p_address?: string
          p_client_request_id: string
          p_company_id: string
          p_customer?: string
          p_dates: Json
          p_description?: string
          p_notify?: boolean
          p_technician_ids: string[]
          p_title: string
        }
        Returns: Json
      }
      create_work_visit_on_project: {
        Args: {
          p_client_request_id: string
          p_end: string
          p_extra?: Json
          p_parent_id: string
          p_start: string
          p_technician_ids: string[]
          p_title: string
        }
        Returns: Json
      }
      create_work_visits_on_project_batch:
        | {
            Args: {
              p_client_request_id: string
              p_dates: Json
              p_extra?: Json
              p_parent_id: string
              p_technician_ids: string[]
              p_title: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_dates: string[]
              p_end_time: string
              p_overnight?: boolean
              p_root_id: string
              p_start_time: string
              p_technician_ids: string[]
              p_title?: string
            }
            Returns: Json
          }
      crm_account_list: { Args: { _company_id: string }; Returns: Json }
      crm_account_owners: {
        Args: { _company_id: string }
        Returns: {
          name: string
          user_id: string
        }[]
      }
      crm_email_prepare: {
        Args: {
          _account_id: string
          _company_id: string
          _contact_ids: string[]
          _customer_id: string
          _lead_id: string
        }
        Returns: Json
      }
      customer_company_id: { Args: { _id: string }; Returns: string }
      customer_register_get: {
        Args: { _company_id: string; _customer_id: string }
        Returns: Json
      }
      customer_register_save_account: {
        Args: {
          _account_id: string
          _archived: boolean
          _city: string
          _company_id: string
          _confirm_duplicate: boolean
          _customer_id: string
          _name: string
          _org_number: string
          _request_id: string
        }
        Returns: Json
      }
      customer_register_save_contact: {
        Args: {
          _company_id: string
          _confirm_duplicate: boolean
          _contact_id: string
          _customer_id: string
          _request_id: string
          _state: Json
        }
        Returns: Json
      }
      customer_timeline: {
        Args: {
          _account_id?: string
          _company_id: string
          _customer_id: string
        }
        Returns: Json
      }
      cw_draft_prepare: { Args: { _commitment_id: string }; Returns: string }
      cw_draft_save: {
        Args: { _id: string; _patch: Json; _version: number }
        Returns: number
      }
      cw_followup: {
        Args: { _action: string; _id: string }
        Returns: undefined
      }
      cw_is_monitor_owner: { Args: { _uid: string }; Returns: boolean }
      cw_link_customer: {
        Args: { _commitment_id: string; _customer_id: string }
        Returns: undefined
      }
      cw_monitor_baseline_ok: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      cw_monitor_claim: { Args: { _lease: string }; Returns: boolean }
      cw_monitor_commit_page: {
        Args: {
          _expected: string
          _folder: string
          _folder_id: string
          _lease: string
          _messages: Json
          _next: string
        }
        Returns: undefined
      }
      cw_monitor_status: { Args: Record<PropertyKey, never>; Returns: Json }
      cw_monitor_stop: { Args: Record<PropertyKey, never>; Returns: undefined }
      deactivate_conversation_participant: {
        Args: { _participant_id: string }
        Returns: undefined
      }
      decide_doc_exception: {
        Args: { _approve: boolean; _exception_id: string; _note: string }
        Returns: undefined
      }
      doc_audit: {
        Args: {
          _action: string
          _company: string
          _details: Json
          _entity: string
          _entity_id: string
          _job: string
        }
        Returns: undefined
      }
      doc_can_manage: { Args: { _company: string }; Returns: boolean }
      doc_can_view: { Args: { _company: string }; Returns: boolean }
      doc_can_view_job: { Args: { _job: string }; Returns: boolean }
      document_company_id: { Args: { _id: string }; Returns: string }
      dry_run_duplicate_schedule_blocks: {
        Args: Record<PropertyKey, never>
        Returns: {
          count: number
          duplicate_ids: string[]
          duplicate_key: string
          end_at: string
          job_id: string
          keep_id: string
          project_id: string
          source: string
          start_at: string
          technician_id: string
        }[]
      }
      edit_resource_job_plan: {
        Args: {
          _end: string
          _event: string
          _expected_end: string
          _expected_start: string
          _expected_technicians: string[]
          _start: string
          _technicians: string[]
        }
        Returns: Json
      }
      event_company_id: { Args: { _event_id: string }; Returns: string }
      event_module_access: {
        Args: { _event: string; _level?: string; _uid: string }
        Returns: boolean
      }
      event_technician_company_access: {
        Args: { _auth_user_id: string; _event_id: string }
        Returns: boolean
      }
      fag_request_company_id: { Args: { _id: string }; Returns: string }
      find_work_visit_conflicts: {
        Args: {
          p_end: string
          p_exclude_event_id?: string
          p_start: string
          p_technician_ids: string[]
        }
        Returns: {
          conflict_end: string
          conflict_start: string
          event_id: string
          event_title: string
          technician_id: string
          technician_name: string
        }[]
      }
      finish_job_calendar_one_shot: {
        Args: {
          _actor: string
          _change_key?: string
          _event_id: string
          _http: number
          _reconcile?: boolean
          _run: string
          _state: string
        }
        Returns: boolean
      }
      form_evidence_count: {
        Args: { _instance: string; _prefix: string }
        Returns: number
      }
      form_instance_can_edit: { Args: { _id: string }; Returns: boolean }
      form_instance_company_id: { Args: { _id: string }; Returns: string }
      form_instance_id_from_path: { Args: { _name: string }; Returns: string }
      form_instance_issues: { Args: { _id: string }; Returns: Json }
      form_template_company_id: { Args: { _id: string }; Returns: string }
      form_validate_answers: {
        Args: { _answers: Json; _fields: Json; _instance: string; _rules: Json }
        Returns: Json
      }
      get_active_offer_for_source: {
        Args: { _source_id: string; _source_kind: string }
        Returns: string
      }
      get_active_tripletex_project_id: {
        Args: { _company_id: string; _event_id: string }
        Returns: number
      }
      get_attachment_by_token: {
        Args: { _attachment_id: string; _token: string }
        Returns: {
          category: string | null
          deleted_at: string | null
          deleted_by: string | null
          deleted_reason: string | null
          description: string | null
          display_name: string | null
          field_key: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          message_id: string | null
          mime_type: string | null
          original_filename: string | null
          renamed_at: string | null
          renamed_by: string | null
          submission_id: string
          uploaded_at: string
          uploaded_by: string | null
        }
        SetofOptions: {
          from: "*"
          to: "order_form_submission_attachments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_field_requests_by_token: {
        Args: { _token: string }
        Returns: {
          answer_value: Json | null
          answered_at: string | null
          created_at: string
          field_key: string | null
          field_label: string
          field_type: string
          id: string
          is_free_text: boolean
          options: Json | null
          request_batch_id: string
          requested_at: string
          requested_by: string | null
          requested_by_name: string | null
          status: string
          submission_id: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "order_form_field_requests"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_job_doc_progress: { Args: { _job_id: string }; Returns: Json }
      get_linked_event_for_tracking_token: {
        Args: { _token: string }
        Returns: {
          address: string
          end_time: string
          id: string
          start_time: string
          status: string
          title: string
        }[]
      }
      get_message_reads_by_token: {
        Args: { _tracking_token: string }
        Returns: {
          internal_first_read_at: string
          internal_read_count: number
          message_id: string
        }[]
      }
      get_order_company_id: {
        Args: { _submission_id: string }
        Returns: string
      }
      get_order_submission_by_inbound_token: {
        Args: { _token: string }
        Returns: {
          awaiting_customer_reply: boolean
          company_id: string
          id: string
          open_request_message_id: string
          status: string
          submission_no: string
        }[]
      }
      get_order_submission_by_no: {
        Args: { _submission_no: string }
        Returns: {
          awaiting_customer_reply: boolean
          company_id: string
          id: string
          inbound_token: string
          open_request_message_id: string
          status: string
          submission_no: string
        }[]
      }
      get_other_submissions_by_token: {
        Args: { _token: string }
        Returns: {
          adresse: string
          external_status: string
          id: string
          last_activity_at: string
          oppdragssted: string
          oppdragstittel: string
          postnummer: string
          poststed: string
          public_tracking_token: string
          status: string
          submission_no: string
          submitted_at: string
          template_name: string
        }[]
      }
      get_planning_finance: { Args: { _project_id: string }; Returns: Json }
      get_planning_wp_assignees: {
        Args: { _project_id: string }
        Returns: {
          name: string
          technician_id: string
          work_package_id: string
        }[]
      }
      get_planning_wp_staffing: {
        Args: { _project_id: string }
        Returns: {
          assigned_count: number
          date_mismatch: boolean
          event_end: string
          event_id: string
          event_missing: boolean
          event_start: string
          needed: number
          project_number: string
          work_package_id: string
        }[]
      }
      get_project_member_type: {
        Args: { _auth_user_id: string; _project_id: string }
        Returns: string
      }
      get_project_role: {
        Args: { _auth_user_id: string; _project_id: string }
        Returns: string
      }
      get_shared_material_list: { Args: { p_token: string }; Returns: Json }
      get_submission_activity_by_token: {
        Args: { _token: string }
        Returns: {
          created_at: string
          created_by: string | null
          event_type: string
          id: string
          payload: Json | null
          submission_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "order_form_activity_log"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_submission_attachments_by_token: {
        Args: { _token: string }
        Returns: {
          category: string | null
          deleted_at: string | null
          deleted_by: string | null
          deleted_reason: string | null
          description: string | null
          display_name: string | null
          field_key: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          message_id: string | null
          mime_type: string | null
          original_filename: string | null
          renamed_at: string | null
          renamed_by: string | null
          submission_id: string
          uploaded_at: string
          uploaded_by: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "order_form_submission_attachments"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_submission_by_tracking_token: {
        Args: { _token: string }
        Returns: {
          assigned_to: string | null
          auto_notify_on_status_change: boolean | null
          awaiting_customer_reply: boolean
          channel: string | null
          closed_at: string | null
          closed_by: string | null
          commercial_case_id: string | null
          company_id: string
          confirmation_sent_at: string | null
          converted_to_id: string | null
          converted_to_type: string | null
          created_at: string
          customer_last_reply_at: string | null
          customer_last_viewed_at: string | null
          deleted_at: string | null
          deleted_by: string | null
          external_status: string | null
          external_status_updated_at: string | null
          id: string
          inbound_token: string
          last_activity_at: string | null
          last_admin_message_at: string | null
          last_customer_message_at: string | null
          linked_case_id: string | null
          linked_customer_id: string | null
          linked_event_id: string | null
          linked_project_id: string | null
          notification_error: string | null
          notification_recipient_email: string | null
          notification_recipient_name: string | null
          notification_recipient_phone: string | null
          notification_recipient_source: string | null
          notification_sent_at: string | null
          open_request_message_id: string | null
          priority: string
          public_tracking_token: string | null
          quality_issues: Json | null
          quality_score: string | null
          requester_type: string
          source: string
          source_lead_id: string | null
          status: string
          submission_no: string
          submitted_at: string
          submitted_by: string | null
          submitter_email: string | null
          submitter_name: string | null
          submitter_user_id: string | null
          summary: Json | null
          template_id: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "order_form_submissions"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_submission_comments_by_token: {
        Args: { _token: string }
        Returns: {
          author_name: string | null
          body: string
          comment_type: string
          created_at: string
          created_by: string | null
          id: string
          is_customer_reply: boolean | null
          submission_id: string
          visibility: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "order_form_comments"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_submission_fields_by_token: {
        Args: { _token: string }
        Returns: {
          field_key: string
          field_type: string
          label: string
          section_order: number
          section_title: string
          sort_order: number
        }[]
      }
      get_submission_messages_by_token: {
        Args: { _token: string }
        Returns: {
          addressed_to_participant_id: string | null
          body: string
          client_request_id: string | null
          created_at: string
          customer_share_confirmed: boolean
          email_notification_sent: boolean
          email_notification_sent_at: string | null
          id: string
          is_visible_to_customer: boolean
          message_type: string
          notify_technicians: boolean
          recipient_participant_ids: string[] | null
          replied_at: string | null
          requires_reply: boolean
          review_status: string | null
          reviewed_at: string | null
          reviewed_by_user_id: string | null
          sender_company_id: string | null
          sender_company_name: string | null
          sender_name: string | null
          sender_participant_id: string | null
          sender_role: string | null
          sender_type: string
          sender_user_id: string | null
          source: string
          submission_id: string
          visibility: string
        }[]
        SetofOptions: {
          from: "*"
          to: "order_form_messages"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_submission_values_by_token: {
        Args: { _token: string }
        Returns: {
          created_at: string
          field_key: string
          id: string
          submission_id: string
          value: Json | null
        }[]
        SetofOptions: {
          from: "*"
          to: "order_form_submission_values"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_user_account_id: { Args: { _auth_user_id: string }; Returns: string }
      get_user_scope: { Args: { _user_id: string }; Returns: string }
      get_user_scope_v2: { Args: { _auth_user_id: string }; Returns: string }
      get_visible_project_numbers: {
        Args: { _event_ids: string[] }
        Returns: {
          event_id: string
          project_number: string
        }[]
      }
      has_active_tripletex_project_link: {
        Args: { _company_id: string; _event_id: string }
        Returns: boolean
      }
      has_app_module_access: {
        Args: { _auth_user_id: string; _company_id: string; _module: string }
        Returns: boolean
      }
      has_company_access: {
        Args: {
          _company: string
          _level?: string
          _module: string
          _uid: string
        }
        Returns: boolean
      }
      has_cross_company_order_access: {
        Args: { _auth_user_id: string; _submission_id: string }
        Returns: boolean
      }
      has_docs_space_access: {
        Args: { _auth_user_id: string; _project_id: string }
        Returns: boolean
      }
      has_folder_access: {
        Args: { _auth_user_id: string; _folder_id: string }
        Returns: boolean
      }
      has_hms_attachment_access: {
        Args: { _auth_user_id: string; _name: string }
        Returns: boolean
      }
      has_hms_incident_access: {
        Args: { _auth_user_id: string; _incident_id: string }
        Returns: boolean
      }
      has_hms_manage: {
        Args: { _auth_user_id: string; _company_id: string }
        Returns: boolean
      }
      has_hms_view: {
        Args: { _auth_user_id: string; _company_id: string }
        Returns: boolean
      }
      has_order_intake: {
        Args: { _company_id: string; _user_account_id: string }
        Returns: boolean
      }
      has_planning_project_access: {
        Args: { _project_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_samtaler_access: {
        Args: { _auth_user_id: string; _project_id: string }
        Returns: boolean
      }
      has_space_access: {
        Args: { _auth_user_id: string; _space_id: string }
        Returns: boolean
      }
      has_thread_access: {
        Args: { _auth_user_id: string; _thread_id: string }
        Returns: boolean
      }
      hms_chemical_ack_by_token: {
        Args: {
          p_confirmation_text?: string
          p_token: string
          p_user_agent?: string
        }
        Returns: Json
      }
      hms_chemical_open_by_token: { Args: { p_token: string }; Returns: Json }
      hms_complete_own_action: {
        Args: { _action_id: string; _company_id: string }
        Returns: string
      }
      hms_complete_year_activity: {
        Args: {
          _activity_id: string
          _audit_id?: string
          _company_id: string
          _documentation: string
          _submission_id?: string
        }
        Returns: string
      }
      hms_control_snapshot: { Args: { _company_id: string }; Returns: Json }
      hms_handbook_ack_by_token: {
        Args: {
          p_confirmation_text?: string
          p_section_id?: string
          p_token: string
          p_user_agent?: string
        }
        Returns: Json
      }
      hms_handbook_ack_internal: {
        Args: {
          p_confirmation_text?: string
          p_section_id?: string
          p_user_agent?: string
          p_version_id: string
        }
        Returns: Json
      }
      hms_handbook_open_by_token: { Args: { p_token: string }; Returns: Json }
      home_company_of: { Args: { _uid: string }; Returns: string }
      hub_outlook_link_status: {
        Args: { _company_ids: string[] }
        Returns: {
          conflict_reason: string
          last_error: string
          link_id: string
          mailbox: string
          state: string
          task_id: string
          task_title: string
          updated_at: string
        }[]
      }
      invalidate_assignment_response: {
        Args: { _event: string; _tech: string }
        Returns: undefined
      }
      is_active_hub_user: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_active_member_of: { Args: { _company_id: string }; Returns: boolean }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_company_admin: {
        Args: { _auth_user_id: string; _company_id: string }
        Returns: boolean
      }
      is_company_member: {
        Args: { _auth_user_id: string; _company_id: string }
        Returns: boolean
      }
      is_doc_exception_approver: {
        Args: { _company: string; _uid: string }
        Returns: boolean
      }
      is_employee_of: {
        Args: { _company: string; _uid: string }
        Returns: boolean
      }
      is_explicit_space_member: {
        Args: { _auth_user_id: string; _space_id: string }
        Returns: boolean
      }
      is_global_superadmin: {
        Args: { _auth_user_id: string }
        Returns: boolean
      }
      is_hms_submission_participant: {
        Args: { _submission_id: string; _user_id: string }
        Returns: boolean
      }
      is_internal_nonfollow_member: {
        Args: { _auth_user_id: string; _project_id: string }
        Returns: boolean
      }
      is_order_participant: {
        Args: { _submission_id: string; _user_id: string }
        Returns: boolean
      }
      is_planning_member: {
        Args: { _project_id: string; _uid: string }
        Returns: boolean
      }
      is_project_admin: {
        Args: { _auth_user_id: string; _project_id: string }
        Returns: boolean
      }
      is_project_member: {
        Args: { _auth_user_id: string; _project_id: string }
        Returns: boolean
      }
      is_super_admin: { Args: { _auth_user_id: string }; Returns: boolean }
      job_attachment_scope: {
        Args: { _name: string }
        Returns: {
          company_id: string
          event_id: string
        }[]
      }
      job_task_company_id: { Args: { _id: string }; Returns: string }
      lead_company_id: { Args: { _id: string }; Returns: string }
      lead_customer_search: {
        Args: { _company_id: string; _q?: string }
        Returns: Json
      }
      legacy_admin_excluded: {
        Args: { _company: string; _uid: string }
        Returns: boolean
      }
      legacy_admin_global_retained: { Args: { _uid: string }; Returns: boolean }
      legacy_admin_in_company: { Args: { _company: string }; Returns: boolean }
      legacy_admin_in_company_or_unassigned: {
        Args: { _company: string }
        Returns: boolean
      }
      legacy_admin_over_person: { Args: { _person: string }; Returns: boolean }
      legacy_admin_over_user: { Args: { _target: string }; Returns: boolean }
      list_legacy_outlook_links: {
        Args: Record<PropertyKey, never>
        Returns: {
          end_at: string
          id: string
          match_reason: string
          match_state: string
          outlook_subject: string
          project_id: string
          project_label: string
          start_at: string
          technician_id: string
          technician_name: string
        }[]
      }
      list_order_intake_history: {
        Args: { _company_id: string }
        Returns: {
          details: Json
          performed_at: string
          performed_by_name: string
          person_name: string
        }[]
      }
      list_order_intake_members: {
        Args: { _company_id: string }
        Returns: {
          email: string
          full_name: string
          has_admin: boolean
          is_superadmin: boolean
          notify: boolean
          user_account_id: string
        }[]
      }
      mark_documentation_downloaded: {
        Args: { _export_id: string }
        Returns: undefined
      }
      mark_messages_read_by_token: {
        Args: {
          _message_ids: string[]
          _tracking_token: string
          _user_agent?: string
        }
        Returns: Json
      }
      mark_messages_read_internal: {
        Args: { _message_ids: string[]; _submission_id: string }
        Returns: Json
      }
      matches_project_search: {
        Args: { _fields: string[]; _query: string }
        Returns: boolean
      }
      my_company_module_access: {
        Args: Record<PropertyKey, never>
        Returns: {
          can_admin: boolean
          can_edit: boolean
          can_view: boolean
          company_id: string
          company_name: string
          is_home: boolean
          module: string
          org_number: string
        }[]
      }
      my_planning_tasks: {
        Args: Record<PropertyKey, never>
        Returns: {
          can_open_project: boolean
          company_name: string
          department_name: string
          description: string
          due_date: string
          id: string
          planning_project_id: string
          project_name: string
          status: string
          title: string
          updated_at: string
          work_package_name: string
        }[]
      }
      normalize_project_search: { Args: { _value: string }; Returns: string }
      offer_conversion_preview: { Args: { _offer_id: string }; Returns: Json }
      order_intake_recipients: {
        Args: { _company_id: string }
        Returns: string[]
      }
      order_submission_allows_public_child_insert: {
        Args: { _submission_id: string }
        Returns: boolean
      }
      parent_module_access: {
        Args: {
          _id: string
          _level?: string
          _module: string
          _parent: string
          _uid: string
        }
        Returns: boolean
      }
      person_has_employment: { Args: { _person_id: string }; Returns: boolean }
      person_has_verified_login: {
        Args: { _person_id: string }
        Returns: boolean
      }
      person_login_link_review: {
        Args: Record<PropertyKey, never>
        Returns: {
          companies: string
          email: string
          full_name: string
          issue: string
          person_id: string
        }[]
      }
      person_module_access: {
        Args: { _level?: string; _person: string; _uid: string }
        Returns: boolean
      }
      planning_accept_external: {
        Args: { _invite_token: string }
        Returns: Json
      }
      planning_channel_audience: {
        Args: { _channel: string; _project_id: string }
        Returns: Json
      }
      planning_channel_matches: {
        Args: { _channel: string; _type: string }
        Returns: boolean
      }
      planning_channel_people: {
        Args: { _channel: string; _project_id: string }
        Returns: Json
      }
      planning_companies: {
        Args: Record<PropertyKey, never>
        Returns: {
          can_plan: boolean
          id: string
          is_active: boolean
          name: string
        }[]
      }
      planning_create_external_invite: {
        Args: {
          _company: string
          _email: string
          _name: string
          _project_id: string
          _type: string
        }
        Returns: Json
      }
      planning_eligible_participants: {
        Args: Record<PropertyKey, never>
        Returns: {
          company_id: string
          company_name: string
          department_id: string
          department_name: string
          full_name: string
          user_id: string
        }[]
      }
      planning_external_accept_login: {
        Args: { _token: string }
        Returns: Json
      }
      planning_external_channel: {
        Args: { _channel: string; _project_id: string; _token: string }
        Returns: Json
      }
      planning_external_complete_task: {
        Args: { _task_id: string; _token: string }
        Returns: undefined
      }
      planning_external_file: {
        Args: { _file_id: string; _token: string }
        Returns: Json
      }
      planning_external_identity: {
        Args: { _token: string }
        Returns: {
          accepted_at: string | null
          access_level: string
          company_name: string
          created_at: string
          created_by: string
          deleted_at: string | null
          deleted_by: string | null
          email: string
          external_person_id: string | null
          id: string
          invite_expires_at: string | null
          invite_hash: string | null
          name: string
          participant_type: string
          planning_project_id: string
          status: string
        }
        SetofOptions: {
          from: "*"
          to: "planning_external_participants"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      planning_external_logout: { Args: { _token: string }; Returns: undefined }
      planning_external_manager: {
        Args: { _project_id: string }
        Returns: boolean
      }
      planning_external_mode_for: {
        Args: { _completed_at: string; _deleted_at: string; _status: string }
        Returns: string
      }
      planning_external_my_projects: { Args: { _token: string }; Returns: Json }
      planning_external_open_project: {
        Args: { _project_id: string; _token: string }
        Returns: Json
      }
      planning_external_portal_logout: {
        Args: { _token: string }
        Returns: undefined
      }
      planning_external_portal_mint: {
        Args: { _person: string }
        Returns: string
      }
      planning_external_portal_person: {
        Args: { _token: string }
        Returns: string
      }
      planning_external_portal_upgrade: {
        Args: { _token: string }
        Returns: Json
      }
      planning_external_prepare_login: {
        Args: { _email?: string; _participant_id?: string }
        Returns: Json
      }
      planning_external_project: {
        Args: { _project_id: string; _token: string }
        Returns: Json
      }
      planning_external_resume: {
        Args: { _participant_id: string }
        Returns: undefined
      }
      planning_finance_access: {
        Args: { _level?: string; _project_id: string }
        Returns: boolean
      }
      planning_person_directory: {
        Args: Record<PropertyKey, never>
        Returns: {
          can_notify: boolean
          company_id: string
          company_name: string
          department_id: string
          department_name: string
          full_name: string
          is_primary: boolean
          person_id: string
        }[]
      }
      planning_project_external_mode: {
        Args: { _project_id: string }
        Returns: string
      }
      planning_revoke_external: { Args: { _id: string }; Returns: undefined }
      planning_send_channel_message: {
        Args: {
          _body: string
          _channel: string
          _external_ids: string[]
          _project_id: string
          _reply_to?: string
          _request_id: string
          _token?: string
        }
        Returns: string
      }
      planning_set_external_sharing: {
        Args: {
          _assignee?: string
          _id: string
          _kind: string
          _project_id: string
          _visibility: string
        }
        Returns: undefined
      }
      planning_storage_access: { Args: { _name: string }; Returns: boolean }
      portal_user_company_id: { Args: { _id: string }; Returns: string }
      preview_employment_bulk: {
        Args: { _apply?: boolean; _changes: Json }
        Returns: Json
      }
      read_my_assigned_job: { Args: { _event: string }; Returns: Json }
      record_event_delivery: {
        Args: {
          _actor?: string
          _channel: string
          _email?: string
          _event: string
          _graph?: number
          _operation?: string
          _reason?: string
          _signal?: string
          _state: string
          _status: string
          _technician: string
          _user?: string
        }
        Returns: undefined
      }
      remove_work_visit_from_plan: {
        Args: {
          p_actor?: string
          p_event_id?: string
          p_remove_all?: boolean
          p_schedule_block_id?: string
          p_technician_id?: string
        }
        Returns: Json
      }
      rename_submission_attachment: {
        Args: {
          _attachment_id: string
          _description?: string
          _display_name: string
        }
        Returns: {
          category: string | null
          deleted_at: string | null
          deleted_by: string | null
          deleted_reason: string | null
          description: string | null
          display_name: string | null
          field_key: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          message_id: string | null
          mime_type: string | null
          original_filename: string | null
          renamed_at: string | null
          renamed_by: string | null
          submission_id: string
          uploaded_at: string
          uploaded_by: string | null
        }
        SetofOptions: {
          from: "*"
          to: "order_form_submission_attachments"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      repair_resource_plan_ghosts: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      request_doc_exception: {
        Args: {
          _kind: string
          _reason: string
          _requirement_id: string
          _substitute_template_id: string
        }
        Returns: string
      }
      resolve_hub_outlook_conflict: {
        Args: { p_link_id: string; p_resolution: string }
        Returns: Json
      }
      resource_plan_outlook_sync_status: {
        Args: { _company_ids: string[] }
        Returns: {
          last_error_at: string
          last_synced_at: string
          status: string
          technician_id: string
        }[]
      }
      resource_plan_parent_context: {
        Args: { _company_id: string; _event_id: string }
        Returns: {
          event_id: string
          linked: boolean
        }[]
      }
      resource_plan_personnel: {
        Args: { _company_ids: string[] }
        Returns: {
          avatar_id: string
          color: string
          company_id: string
          company_name: string
          department_id: string
          department_name: string
          id: string
          name: string
          user_id: string
        }[]
      }
      resource_plan_tripletex_context: {
        Args: { _company_id: string }
        Returns: {
          economic_project_master: boolean
          test_search_enabled: boolean
        }[]
      }
      respond_to_job_assignment: {
        Args: {
          _action: string
          _comment?: string
          _end?: string
          _start?: string
          _token: string
        }
        Returns: Json
      }
      review_legacy_outlook_link: {
        Args: { _block_id: string; _confirm: boolean }
        Returns: undefined
      }
      revoke_all_central_calendar: {
        Args: { _company: string; _phrase: string }
        Returns: number
      }
      revoke_central_calendar: { Args: { _id: string }; Returns: boolean }
      revoke_portal_invitation: {
        Args: { _invitation_id: string }
        Returns: boolean
      }
      save_crm_account: {
        Args: {
          _account_id: string
          _company_id: string
          _customer_id: string
          _expected_version: number
          _name: string
          _note: string
          _request_id: string
          _state: Json
          _verified: boolean
        }
        Returns: string
      }
      save_form_answers: {
        Args: { _answers: Json; _expected_revision: number; _id: string }
        Returns: Json
      }
      save_permission_override_changes: {
        Args: { _account: string; _changes: Json; _company: string }
        Returns: undefined
      }
      scan_resource_plan_ghosts: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      schedule_block_company_id: { Args: { _id: string }; Returns: string }
      search_linked_financial_projects: {
        Args: { _company_id: string; _q: string }
        Returns: {
          customer: string
          event_id: string
          project_number: string
          title: string
          tripletex_project_id: number
        }[]
      }
      search_order_intake_candidates: {
        Args: { _company_id: string; _q: string }
        Returns: {
          email: string
          full_name: string
          user_account_id: string
        }[]
      }
      search_resource_plan_projects: {
        Args: { _company_id: string; _q: string }
        Returns: {
          customer: string
          event_id: string
          internal_number: string
          project_number: string
          title: string
          tripletex_project_id: number
        }[]
      }
      send_planning_wp_to_resource_plan: {
        Args: { _wp_id: string }
        Returns: Json
      }
      set_doc_exception_approver: {
        Args: { _active: boolean; _company: string; _user: string }
        Returns: undefined
      }
      set_hub_outlook_sync_settings: {
        Args: {
          p_dry_run: boolean
          p_enabled: boolean
          p_inbound_enabled: boolean
          p_pilot_mailboxes: string[]
        }
        Returns: Json
      }
      set_job_doc_category: {
        Args: { _category_id: string; _conditions: string[]; _job_id: string }
        Returns: undefined
      }
      set_order_intake_member: {
        Args: {
          _admin: boolean
          _company_id: string
          _notify: boolean
          _user_account_id: string
        }
        Returns: undefined
      }
      set_planning_project_finance: {
        Args: { _patch: Json; _project_id: string }
        Returns: undefined
      }
      set_planning_wp_finance: {
        Args: { _patch: Json; _wp_id: string }
        Returns: undefined
      }
      set_portal_invitation_delivery: {
        Args: { _invitation_id: string; _status: string }
        Returns: undefined
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      sign_form_instance: {
        Args: { _expected_revision: number; _id: string; _signer_name: string }
        Returns: Json
      }
      snapshot_job_doc_requirements: {
        Args: { _job_id: string }
        Returns: Json
      }
      start_requirement_form: {
        Args: { _requirement_id: string }
        Returns: string
      }
      storage_company_folder_access: {
        Args: { _name: string }
        Returns: boolean
      }
      storage_first_uuid: { Args: { _name: string }; Returns: string }
      submission_has_tracking_token: {
        Args: { _submission_id: string }
        Returns: boolean
      }
      submission_matches_token: {
        Args: { _submission_id: string; _token: string }
        Returns: boolean
      }
      suggest_hms_areas: {
        Args: {
          _building_age_years?: number
          _building_type?: string
          _chemicals?: boolean
          _ee_waste?: boolean
          _near_electrical?: boolean
          _off_hours?: boolean
          _project_kind?: string
          _work_types?: string[]
        }
        Returns: {
          area_key: string
          label: string
          reasons: string[]
          score: number
        }[]
      }
      sweep_orphan_schedule_blocks: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      sync_order_participants: { Args: { _sid: string }; Returns: undefined }
      take_access_snapshot: { Args: { _label: string }; Returns: string }
      task_company_id: { Args: { _id: string }; Returns: string }
      technician_module_access: {
        Args: { _level?: string; _technician_user: string; _uid: string }
        Returns: boolean
      }
      tripletex_import_project_shell: {
        Args: {
          _actor: string
          _connection_id: string
          _customer_id: string
          _end: string
          _name: string
          _number: string
          _start: string
          _tripletex_id: number
          _version: number
        }
        Returns: {
          created: boolean
          event_id: string
        }[]
      }
      unlock_form_instance: {
        Args: { _id: string; _reason: string }
        Returns: Json
      }
      update_commercial_case_crm: {
        Args: {
          _case_id: string
          _description?: string
          _expected_close_date?: string
          _next_step?: string
          _next_step_due_at?: string
          _owner_user_id?: string
          _phase?: string
          _probability_pct?: number
          _value_estimate?: number
        }
        Returns: {
          case_number: string | null
          company_id: string
          contact_person_id: string | null
          created_at: string
          created_by: string | null
          customer_account_id: string | null
          customer_id: string | null
          deleted_at: string | null
          deleted_by: string | null
          department_id: string | null
          description: string | null
          expected_close_date: string | null
          id: string
          lost_at: string | null
          lost_reason: string | null
          next_step: string | null
          next_step_due_at: string | null
          owner_user_id: string | null
          phase: string
          probability_pct: number | null
          source: string | null
          source_ref: string | null
          tags: string[] | null
          title: string
          updated_at: string
          value_estimate: number | null
          won_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "commercial_cases"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      upsert_internal_conversation_participant: {
        Args: {
          _display_name?: string
          _email?: string
          _phone?: string
          _role_label?: string
          _submission_id: string
          _technician_id?: string
          _user_id?: string
          _visibility?: string
        }
        Returns: string
      }
      user_has_company_access: {
        Args: { _auth_user_id: string; _company_id: string }
        Returns: boolean
      }
      verify_cron_secret: { Args: { _token: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "montør" | "super_admin" | "customer_user"
      calculation_item_type: "material" | "labor"
      calculation_status:
        | "draft"
        | "generated"
        | "sent"
        | "in_dialogue"
        | "accepted"
        | "rejected"
        | "converted"
      case_next_action:
        | "call"
        | "quote"
        | "clarify"
        | "order"
        | "schedule"
        | "document"
        | "none"
      case_priority: "low" | "normal" | "high" | "critical"
      case_resolution_type:
        | "converted_to_offer"
        | "converted_to_project"
        | "converted_to_service"
        | "converted_to_lead"
        | "resolved_email_only"
        | "rejected"
        | "spam"
        | "duplicate"
      case_scope: "company" | "department" | "project" | "private"
      case_status:
        | "new"
        | "triage"
        | "assigned"
        | "waiting_customer"
        | "waiting_internal"
        | "converted"
        | "closed"
        | "archived"
        | "in_progress"
      conversation_post_type: "internal_message" | "email" | "system"
      event_status: "pending" | "accepted" | "declined" | "change_request"
      fag_priority: "normal" | "viktig"
      fag_regime: "nek" | "fel" | "fse" | "fsl" | "annet"
      fag_status: "new" | "analyzing" | "answered" | "needs_followup" | "error"
      job_status:
        | "requested"
        | "approved"
        | "time_change_proposed"
        | "rejected"
        | "scheduled"
        | "in_progress"
        | "completed"
        | "ready_for_invoicing"
        | "invoiced"
        | "archived"
        | "cancelled"
      lead_next_action_type:
        | "call"
        | "email"
        | "meeting"
        | "site_visit"
        | "other"
      lead_status:
        | "new"
        | "contacted"
        | "befaring"
        | "qualified"
        | "tilbud_sendt"
        | "forhandling"
        | "lost"
        | "won"
      offer_activity_actor_type: "system" | "user" | "customer"
      offer_activity_event_type:
        | "offer_created"
        | "offer_sent_email"
        | "offer_sent_link"
        | "offer_viewed"
        | "offer_pdf_downloaded"
        | "offer_email_opened"
        | "offer_link_clicked"
        | "offer_accepted"
        | "offer_rejected"
        | "offer_expired"
      offer_followup_priority: "low" | "medium" | "high" | "urgent"
      offer_followup_status: "open" | "snoozed" | "completed" | "cancelled"
      offer_followup_type:
        | "offer_follow_up"
        | "offer_hot_lead_follow_up"
        | "offer_expiry_warning"
        | "offer_next_step_missing"
        | "offer_active_customer_follow_up"
      offer_status:
        | "draft"
        | "sent"
        | "accepted"
        | "rejected"
        | "expired"
        | "signed"
        | "archived"
      purchase_order_status:
        | "draft"
        | "confirmed"
        | "sent"
        | "partially_received"
        | "received"
        | "cancelled"
      regulation_scope_type: "global" | "lead" | "quote" | "job"
      regulation_topic: "NEK" | "FEL" | "FSE" | "FSL" | "Annet"
      supplier_integration_type: "ftp" | "ftps" | "sftp" | "manual" | "api"
      work_package_type:
        | "deviation"
        | "additional_work"
        | "change"
        | "internal_task"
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
      app_role: ["admin", "montør", "super_admin", "customer_user"],
      calculation_item_type: ["material", "labor"],
      calculation_status: [
        "draft",
        "generated",
        "sent",
        "in_dialogue",
        "accepted",
        "rejected",
        "converted",
      ],
      case_next_action: [
        "call",
        "quote",
        "clarify",
        "order",
        "schedule",
        "document",
        "none",
      ],
      case_priority: ["low", "normal", "high", "critical"],
      case_resolution_type: [
        "converted_to_offer",
        "converted_to_project",
        "converted_to_service",
        "converted_to_lead",
        "resolved_email_only",
        "rejected",
        "spam",
        "duplicate",
      ],
      case_scope: ["company", "department", "project", "private"],
      case_status: [
        "new",
        "triage",
        "assigned",
        "waiting_customer",
        "waiting_internal",
        "converted",
        "closed",
        "archived",
        "in_progress",
      ],
      conversation_post_type: ["internal_message", "email", "system"],
      event_status: ["pending", "accepted", "declined", "change_request"],
      fag_priority: ["normal", "viktig"],
      fag_regime: ["nek", "fel", "fse", "fsl", "annet"],
      fag_status: ["new", "analyzing", "answered", "needs_followup", "error"],
      job_status: [
        "requested",
        "approved",
        "time_change_proposed",
        "rejected",
        "scheduled",
        "in_progress",
        "completed",
        "ready_for_invoicing",
        "invoiced",
        "archived",
        "cancelled",
      ],
      lead_next_action_type: [
        "call",
        "email",
        "meeting",
        "site_visit",
        "other",
      ],
      lead_status: [
        "new",
        "contacted",
        "befaring",
        "qualified",
        "tilbud_sendt",
        "forhandling",
        "lost",
        "won",
      ],
      offer_activity_actor_type: ["system", "user", "customer"],
      offer_activity_event_type: [
        "offer_created",
        "offer_sent_email",
        "offer_sent_link",
        "offer_viewed",
        "offer_pdf_downloaded",
        "offer_email_opened",
        "offer_link_clicked",
        "offer_accepted",
        "offer_rejected",
        "offer_expired",
      ],
      offer_followup_priority: ["low", "medium", "high", "urgent"],
      offer_followup_status: ["open", "snoozed", "completed", "cancelled"],
      offer_followup_type: [
        "offer_follow_up",
        "offer_hot_lead_follow_up",
        "offer_expiry_warning",
        "offer_next_step_missing",
        "offer_active_customer_follow_up",
      ],
      offer_status: [
        "draft",
        "sent",
        "accepted",
        "rejected",
        "expired",
        "signed",
        "archived",
      ],
      purchase_order_status: [
        "draft",
        "confirmed",
        "sent",
        "partially_received",
        "received",
        "cancelled",
      ],
      regulation_scope_type: ["global", "lead", "quote", "job"],
      regulation_topic: ["NEK", "FEL", "FSE", "FSL", "Annet"],
      supplier_integration_type: ["ftp", "ftps", "sftp", "manual", "api"],
      work_package_type: [
        "deviation",
        "additional_work",
        "change",
        "internal_task",
      ],
    },
  },
} as const
