export type Database = {
  public: {
    Tables: {
      profiles: { Row: { id: string; full_name: string | null; headline: string | null; created_at: string; updated_at: string } };
      resumes: { Row: { id: string; user_id: string; file_name: string; storage_path: string; status: string; parsed_content: unknown | null; created_at: string; updated_at: string } };
      target_jobs: { Row: { id: string; user_id: string; title: string; company: string; description: string; parsed_requirements: unknown | null; created_at: string; updated_at: string } };
      career_analyses: { Row: { id: string; user_id: string; resume_id: string; target_job_id: string; match_score: number | null; strengths: unknown; skill_gaps: unknown; recommendations: unknown; resume_profile: unknown; job_requirements: unknown; score_dimensions: unknown; rationale: string | null; created_at: string; updated_at: string } };
      roadmaps: { Row: { id: string; user_id: string; career_analysis_id: string; title: string; status: string; created_at: string; updated_at: string } };
      roadmap_items: { Row: { id: string; roadmap_id: string; title: string; skill: string; position: number; status: string; estimated_hours: number | null; outcome: string | null; evidence_required: string | null; created_at: string; updated_at: string } };
      learning_progress: { Row: { id: string; user_id: string; roadmap_item_id: string; progress_percent: number; notes: string | null; created_at: string; updated_at: string } };
      ai_interactions: { Row: { id: string; user_id: string; kind: "tutor" | "resume_coach" | "interview"; prompt: string; response: unknown; context: unknown; created_at: string } };
      billing_customers: { Row: { user_id: string; stripe_customer_id: string; created_at: string; updated_at: string } };
      subscriptions: { Row: { id: string; user_id: string; stripe_subscription_id: string; stripe_price_id: string; status: string; current_period_end: string | null; cancel_at_period_end: boolean; created_at: string; updated_at: string } };
      purchases: { Row: { id: string; user_id: string; stripe_checkout_session_id: string; stripe_payment_intent_id: string | null; stripe_price_id: string; status: string; amount_total: number | null; currency: string | null; created_at: string; updated_at: string } };
      stripe_events: { Row: { id: string; event_type: string; created_at: string } };
    };
  };
};
