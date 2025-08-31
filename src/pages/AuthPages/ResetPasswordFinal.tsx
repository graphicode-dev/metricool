import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import ResetPasswordFinalForm from "../../components/auth/ResetPasswordFinalForm";

export default function ResetPasswordFinal() {
  return (
    <>
      <PageMeta
        title="Reset Password - Metricool | Create New Password"
        description="Create a new password for your Metricool account"
      />
      <AuthLayout>
        <ResetPasswordFinalForm />
      </AuthLayout>
    </>
  );
}
