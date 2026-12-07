import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

interface ResetPasswordPageProps {
  searchParams: Promise<{
    email?: string | string[];
    token?: string | string[];
  }>;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;

  return (
    <ResetPasswordForm
      initialEmail={typeof params.email === "string" ? params.email : ""}
      initialToken={typeof params.token === "string" ? params.token : ""}
    />
  );
}
