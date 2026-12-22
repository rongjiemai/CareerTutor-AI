import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) { const { next } = await searchParams; return <AuthShell title="Build your career plan" subtitle="Start with your experience. Leave with a clear next step."><AuthForm mode="signup" nextPath={next} /></AuthShell>; }
