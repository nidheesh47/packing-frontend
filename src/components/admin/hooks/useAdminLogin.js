// hooks/useAdminLogin.js
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { authService } from "../services/authService";

export const useAdminLogin = () => {
  const navigate = useNavigate();

  // Common state
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mounted, setMounted] = useState(false);

  // Password mode state
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // OTP mode state - Set otpMode to true by default (OTP first)
  const [otpMode, setOtpMode] = useState(true); // Changed to true
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);

  // Forgot password modal
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState("");
  const [resetError, setResetError] = useState("");
  const [showConfirmAlert, setShowConfirmAlert] = useState(false);

  useEffect(() => {
    setMounted(true);
    const rememberedEmail = localStorage.getItem("remembered_email");
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRememberMe(true);
    }

    const token = localStorage.getItem("auth_token");
    if (token) {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [navigate]);

  // Reset OTP state when email changes in OTP mode
  useEffect(() => {
    if (otpMode) {
      setOtpSent(false);
      setOtp("");
    }
  }, [email, otpMode]);

  // Common login success handler
  const handleLoginSuccess = useCallback(
    (data) => {
      if (rememberMe && !otpMode) {
        localStorage.setItem("remembered_email", email);
      } else {
        localStorage.removeItem("remembered_email");
      }

      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("admin", JSON.stringify(data.admin));

      if (data.must_change_password) {
        navigate("/user/password/update", { replace: true });
        return;
      }

      navigate("/admin/dashboard", { replace: true });
    },
    [email, rememberMe, otpMode, navigate],
  );

  // Password login submit
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError("");
      setLoading(true);

      try {
        if (!otpMode) {
          // Password login
          const data = await authService.adminLogin(email, password);
          handleLoginSuccess(data);
        } else {
          // OTP verification login
          if (!otpSent) {
            throw new Error("Please request OTP first");
          }
          const data = await authService.verifyOtp(email, otp);
          handleLoginSuccess(data);
        }
      } catch (err) {
        setError(err.message);
        if (otpMode && otpSent) {
          setOtp("");
        }
      } finally {
        setLoading(false);
      }
    },
    [email, password, otpMode, otp, otpSent, handleLoginSuccess],
  );

  // Send OTP
  const handleSendOtp = useCallback(async () => {
    if (!email) {
      setError("Please enter your email address");
      return;
    }
    setOtpLoading(true);
    setError("");
    try {
      await authService.sendOtp(email);
      setOtpSent(true);
      setOtp("");
    } catch (err) {
      setError(err.message);
    } finally {
      setOtpLoading(false);
    }
  }, [email]);

  // Forgot password handlers
  const handleForgotPasswordClick = useCallback(() => {
    setShowConfirmAlert(true);
  }, []);

  const handleConfirmReset = useCallback(() => {
    setShowConfirmAlert(false);
    setShowForgotModal(true);
    setResetEmail(email || "");
  }, [email]);

  const handleResetPassword = useCallback(
    async (e) => {
      e.preventDefault();
      setResetLoading(true);
      setResetMessage("");
      setResetError("");

      try {
        const data = await authService.resetPassword(resetEmail);
        setResetMessage(data.message);
        setTimeout(() => {
          setShowForgotModal(false);
          setResetMessage("");
          setResetEmail("");
        }, 3000);
      } catch (err) {
        setResetError(err.message);
      } finally {
        setResetLoading(false);
      }
    },
    [resetEmail],
  );

  const closeModals = useCallback(() => {
    setShowForgotModal(false);
    setShowConfirmAlert(false);
    setResetMessage("");
    setResetError("");
  }, []);

  const clearError = useCallback(() => setError(""), []);

  return {
    // Common
    email,
    setEmail,
    loading,
    error,
    clearError,
    mounted,

    // Password mode
    password,
    setPassword,
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,

    // OTP mode
    otpMode,
    setOtpMode,
    otp,
    setOtp,
    otpSent,
    setOtpSent,
    otpLoading,
    onSendOtp: handleSendOtp,

    // Forgot password
    showForgotModal,
    resetEmail,
    setResetEmail,
    resetLoading,
    resetMessage,
    resetError,
    showConfirmAlert,
    onForgotPassword: handleForgotPasswordClick,
    handleConfirmReset,
    handleResetPassword,
    closeModals,

    // Main submit
    onSubmit: handleSubmit,
  };
};
