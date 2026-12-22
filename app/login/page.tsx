import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) { const { next } = await searchParams; return <AuthShell title="Welcome back" subtitle="Continue building toward your target role."><AuthForm mode="login" nextPath={next} /></AuthShell>; }
