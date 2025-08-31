import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import ForgotVerifyCodeForm from "../../components/auth/ForgotVerifyCodeForm";

export default function ForgotVerifyCode() {
  return (
    <>
      <PageMeta
        title="Verify Code - Metricool | Reset Password"
        description="Enter the verification code sent to your email to reset your password"
      />
      <AuthLayout>
        <ForgotVerifyCodeForm />
      </AuthLayout>
    </>
  );
}
