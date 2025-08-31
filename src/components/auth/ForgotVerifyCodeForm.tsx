import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { verifyResetCode, clearError } from "../../store/slices/authSlice";

export default function ForgotVerifyCodeForm() {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useAppSelector((state: any) => state.auth);

  useEffect(() => {
    // Get email from URL params
    const urlParams = new URLSearchParams(window.location.search);
    const emailParam = urlParams.get('email');
    if (emailParam) {
      setEmail(emailParam);
    } else {
      // If no email, redirect back to forgot password
      navigate('/reset-password');
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(clearError());
    
    const result = await dispatch(verifyResetCode({ email, code }));
    if (verifyResetCode.fulfilled.match(result)) {
      // Navigate to reset password page with verify token from data object
      const verifyToken = result.payload.data?.verifyToken;
      if (verifyToken) {
        navigate(`/reset-password-final?token=${encodeURIComponent(verifyToken)}`);
      } else {
        console.error('No verifyToken received from API');
      }
    }
  };

  return (
    <div className="flex flex-col flex-1 w-full lg:w-1/2">
      <div className="w-full max-w-md pt-10 mx-auto">
        <Link
          to="/reset-password"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <svg
            className="stroke-current"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M12.7083 5L7.5 10.2083L12.7083 15.4167"
              stroke=""
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to forgot password
        </Link>
      </div>
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div className="mb-5 sm:mb-8">
          <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
            Enter Verification Code
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            We've sent a 5-digit verification code to <strong>{email}</strong>. 
            Please enter the code below to continue.
          </p>
        </div>
        <div>
          <form onSubmit={handleSubmit}>
            <div className="space-y-5">
              {error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md dark:bg-red-900/20 dark:border-red-800 dark:text-red-400">
                  {error}
                </div>
              )}
              
              {/* Verification Code */}
              <div>
                <Label>
                  Verification Code<span className="text-error-500">*</span>
                </Label>
                <Input
                  type="text"
                  id="code"
                  name="code"
                  placeholder="Enter 5-digit code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.slice(0, 5))}
                  className="text-center text-2xl tracking-widest"
                />
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Enter the 5-digit code sent to your email
                </p>
              </div>

              {/* Button */}
              <div>
                <button 
                  type="submit"
                  disabled={isLoading || code.length !== 5}
                  className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600 disabled:opacity-50"
                >
                  {isLoading ? "Verifying..." : "Verify Code"}
                </button>
              </div>
            </div>
          </form>
          
          <div className="mt-5">
            <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
              Didn't receive the code? 
              <Link
                to="/reset-password"
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400 ml-1"
              >
                Try again
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
