import {
  Mail,
  Lock,
  LogIn,
  Eye,
  EyeOff,
  Shield,
  KeyRound,
  Send,
  ArrowLeft,
} from "lucide-react";
import { ErrorAlert } from "./ErrorAlert";
import { SecurityNotice } from "./SecurityNotice";

const LoginForm = ({
  email,
  setEmail,
  loading,
  error,
  clearError,
  onSubmit,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  rememberMe,
  setRememberMe,
  onForgotPassword,
  otpMode,
  setOtpMode,
  otp,
  setOtp,
  otpSent,
  setOtpSent,
  onSendOtp,
  otpLoading,
}) => {
  const toggleMode = () => {
    setOtpMode(!otpMode);
    clearError();
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 px-6 py-4">
        <div className="flex items-center space-x-2">
          <Shield className="w-5 h-5 text-white" />
          <h2 className="text-base font-bold text-white">
            Authorized Access Only
          </h2>
        </div>
      </div>

      <div className="p-6 md:p-8">
        <ErrorAlert error={error} onClear={clearError} />

        {/* Mode Toggle - OTP first now */}
        <div className="mb-6 flex justify-center">
          <div className="bg-gray-100 rounded-xl p-1 flex gap-1">
            <button
              type="button"
              onClick={toggleMode}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                otpMode
                  ? "bg-white text-amber-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              OTP Login
            </button>
            <button
              type="button"
              onClick={toggleMode}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                !otpMode
                  ? "bg-white text-amber-600 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Password Login
            </button>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          {/* Email */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3 py-3 rounded-xl bg-gray-50 border border-gray-300 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 outline-none transition"
                placeholder="admin@example.com"
                disabled={loading || otpLoading}
              />
            </div>
          </div>

          {/* OTP mode - Now first */}
          {otpMode && (
            <div className="space-y-4">
              {!otpSent ? (
                <button
                  type="button"
                  onClick={onSendOtp}
                  disabled={otpLoading || !email}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold disabled:opacity-70 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {otpLoading ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Send OTP
                    </>
                  )}
                </button>
              ) : (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">
                      One-Time Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <KeyRound className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        required
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full pl-10 pr-3 py-3 rounded-xl bg-gray-50 border border-gray-300 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 outline-none transition"
                        placeholder="123456"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="text-sm text-amber-600 hover:text-amber-700 flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Use different email
                  </button>
                </>
              )}
            </div>
          )}

          {/* Password mode - Now second */}
          {!otpMode && (
            <>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={onForgotPassword}
                    className="text-xs text-amber-600 hover:text-amber-700 cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-gray-50 border border-gray-300 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 outline-none transition"
                    placeholder="••••••••"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-500 cursor-pointer"
                />
                <label
                  htmlFor="remember"
                  className="ml-2 text-sm text-gray-600 cursor-pointer"
                >
                  Remember me
                </label>
              </div>
            </>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={
              loading ||
              (otpMode && !otpSent) ||
              (otpMode && otpSent && !otp) ||
              (!otpMode && !password)
            }
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold disabled:opacity-70 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                {otpMode ? "Verifying..." : "Authenticating..."}
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                {otpMode
                  ? otpSent
                    ? "Verify & Login"
                    : "Request OTP"
                  : "Sign In"}
              </>
            )}
          </button>
        </form>

        <SecurityNotice />
      </div>
    </div>
  );
};

export default LoginForm;
