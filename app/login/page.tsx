import { AuthForm } from "@/components/auth-form";
import { AuthShell } from "@/components/auth-shell";

export default function LoginPage() { return <AuthShell title="Welcome back" subtitle="Continue building toward your target role."><AuthForm mode="login" /></AuthShell>; }
