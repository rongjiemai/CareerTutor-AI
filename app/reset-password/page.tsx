import { AuthShell } from "@/components/auth-shell";
import { ResetPasswordForm } from "@/components/reset-password-form";

export default function ResetPasswordPage() { return <AuthShell title="Choose a new password" subtitle="Use at least eight characters and keep it unique to CareerTutor."><ResetPasswordForm /></AuthShell>; }
