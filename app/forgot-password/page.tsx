import { AuthShell } from "@/components/auth-shell";
import { PasswordRecoveryForm } from "@/components/password-recovery-form";

export default function ForgotPasswordPage() { return <AuthShell title="Reset your password" subtitle="We’ll email you a secure link to choose a new password."><PasswordRecoveryForm /></AuthShell>; }
