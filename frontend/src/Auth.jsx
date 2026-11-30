
import { useState } from 'react';
import axios from 'axios';
import {
  Sparkles,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Mail,
  Lock
} from 'lucide-react';
import './Auth.css';

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetToken, setResetToken] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const clearMessages = () => {
    setError('');
    setMessage('');
  };

  // LOGIN AND REGISTER
  const handleSubmit = async (e) => {
    e.preventDefault();
    clearMessages();

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (!isLogin && !username.trim()) {
      setError('Please enter your username.');
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const response = await axios.post(
          'http://127.0.0.1:8000/login',
          {
            email,
            password
          }
        );

        localStorage.setItem(
          'access_token',
          response.data.access_token
        );

        localStorage.setItem('user_email', email);

        onLogin();
      } else {
        const response = await axios.post(
          'http://127.0.0.1:8000/register',
          {
            username,
            email,
            password
          }
        );

        setMessage(
          response.data.message || 'Registration successful!'
        );

        setIsLogin(true);
        setPassword('');
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  // FORGOT PASSWORD
  const handleForgotPassword = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!email.trim()) {
      setError('Please enter your registered email address.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/forgot-password',
        {
          email: email.trim()
        }
      );

      setMessage(
        response.data.message ||
        'Password reset request successful.'
      );

      // Development mode: backend provides reset token
      if (response.data.reset_token) {
        setResetToken(response.data.reset_token);
        setShowForgotPassword(false);
        setShowResetPassword(true);
        setPassword('');
        setConfirmPassword('');
        clearMessages();
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Unable to process password reset request.'
      );
    } finally {
      setLoading(false);
    }
  };

  // RESET PASSWORD
  const handleResetPassword = async (e) => {
    e.preventDefault();
    clearMessages();

    if (!resetToken.trim()) {
      setError('Reset token is required.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        'http://127.0.0.1:8000/reset-password',
        {
          token: resetToken.trim(),
          new_password: password
        }
      );

      setShowResetPassword(false);
      setShowForgotPassword(false);
      setIsLogin(true);

      setPassword('');
      setConfirmPassword('');
      setResetToken('');

      setMessage('Password reset successful! Please login.');
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        'Password reset failed. Your token may be expired.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">
            <Sparkles size={24} />
          </div>
          <span>ResumeAI</span>
        </div>

        {/* Heading */}
        <div className="auth-heading">
          <h1>
            {showForgotPassword
              ? 'Forgot Password?'
              : showResetPassword
                ? 'Reset Password'
                : isLogin
                  ? 'Welcome back!'
                  : 'Create your account'}
          </h1>

          <p>
            {showForgotPassword
              ? 'Enter your registered email to recover your account.'
              : showResetPassword
                ? 'Enter your reset token and create a new password.'
                : isLogin
                  ? 'Sign in to continue your career journey.'
                  : 'Start building your career with AI.'}
          </p>
        </div>

        {/* Login / Register Tabs */}
        {!showForgotPassword && !showResetPassword && (
          <div className="auth-tabs">
            <button
              type="button"
              className={isLogin ? 'active' : ''}
              onClick={() => {
                setIsLogin(true);
                clearMessages();
              }}
            >
              Login
            </button>

            <button
              type="button"
              className={!isLogin ? 'active' : ''}
              onClick={() => {
                setIsLogin(false);
                clearMessages();
              }}
            >
              Register
            </button>
          </div>
        )}

        {/* LOGIN / REGISTER FORM */}
        {!showForgotPassword && !showResetPassword && (
          <form
            onSubmit={handleSubmit}
            className="auth-form"
          >
            {!isLogin && (
              <div className="auth-field">
                <label>Username</label>

                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="auth-field">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>

              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword
                      ? 'Hide password'
                      : 'Show password'
                  }
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            {isLogin && (
              <div className="forgot-password">
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(true);
                    clearMessages();
                  }}
                >
                  Forgot password?
                </button>
              </div>
            )}

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            {message && (
              <div className="auth-success">
                {message}
              </div>
            )}

            {/* Submit */}
            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : isLogin
                  ? 'Login to Account'
                  : 'Create Account'}

              {!loading && <ArrowRight size={18} />}
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {showForgotPassword && (
          <form
            onSubmit={handleForgotPassword}
            className="auth-form"
          >
            <div className="auth-field">
              <label>Email Address</label>

              <div className="password-input">
                <Mail
                  size={18}
                  className="auth-input-icon"
                />

                <input
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            {message && (
              <div className="auth-success">
                {message}
              </div>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : 'Recover Password'}

              {!loading && <ArrowRight size={18} />}
            </button>

            <button
              type="button"
              className="back-to-login"
              onClick={() => {
                setShowForgotPassword(false);
                clearMessages();
              }}
            >
              <ArrowLeft size={17} />
              Back to Login
            </button>
          </form>
        )}

        {/* RESET PASSWORD FORM */}
        {showResetPassword && (
          <form
            onSubmit={handleResetPassword}
            className="auth-form"
          >
            {/* Reset Token */}
            <div className="auth-field">
              <label>Reset Token</label>

              <textarea
                placeholder="Paste your reset token"
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                rows={4}
                required
                style={{
                  width: '100%',
                  resize: 'vertical',
                  padding: '12px',
                  borderRadius: '10px'
                }}
              />
            </div>

            {/* New Password */}
            <div className="auth-field">
              <label>New Password</label>

              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="auth-field">
              <label>Confirm New Password</label>

              <div className="password-input">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            {message && (
              <div className="auth-success">
                {message}
              </div>
            )}

            {/* Reset Password Button */}
            <button
              className="auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? 'Resetting Password...'
                : 'Reset Password'}

              {!loading && <ArrowRight size={18} />}
            </button>

            {/* Back Button */}
            <button
              type="button"
              className="back-to-login"
              onClick={() => {
                setShowResetPassword(false);
                setShowForgotPassword(true);
                setPassword('');
                setConfirmPassword('');
                clearMessages();
              }}
            >
              <ArrowLeft size={17} />
              Back
            </button>
          </form>
        )}

        {/* Footer */}
        <p className="auth-footer">
          AI Resume Analyzer · Smart Career Assistant
        </p>

      </div>
    </div>
  );
}

export default Auth;
