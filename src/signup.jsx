import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from './api/axios';
import './signup.css';

export default function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    level: 'beginner',
  });

  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResend, setShowResend] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (e.target.name === 'email') setShowResend(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setShowResend(false);
    try {
      const res = await axios.post('auth/signup', formData, {
        timeout: 30000,
        withCredentials: true,
        headers: { 'Content-Type': 'application/json' }
      });

      const result = res.data;
      if (['EMAIL_VERIFICATION_SENT', 'EMAIL_VERIFICATION_PENDING'].includes(result.code)) {
        setMessage(result.msg);
        setMessageType(result.code === 'EMAIL_VERIFICATION_SENT' ? 'success' : 'error');
        setShowResend(true);
      }
    } catch (err) {
      const errorData = err.response?.data;
      const timedOut = ['ECONNABORTED', 'ETIMEDOUT'].includes(err.code);
      setMessage(
        errorData?.msg ||
        (timedOut
          ? 'The signup request timed out while contacting the email service. Please try again shortly.'
          : 'Something went wrong. Please try again.')
      );
      setMessageType('error');
      if (errorData?.code === 'EMAIL_ALREADY_EXISTS') {
        setShowResend(true);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    if (isResending) return;

    setIsResending(true);
    try {
      const response = await axios.post('auth/resend-verification', {
        email: formData.email
      });
      setMessage(response.data.msg);
      setMessageType('success');
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Unable to resend the verification email. Please try again.');
      setMessageType('error');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="signup-container">
      {isSubmitting && (
        <div className="auth-loading-overlay" role="status" aria-live="polite">
          <div className="auth-loading-spinner" aria-hidden="true"></div>
          <p>Creating your account...</p>
        </div>
      )}
      <div className="signup-card">
        <div className="signup-header">
          <h2>Create Your Account</h2>
        </div>

        {message && (
          <div className={`signup-message signup-${messageType}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="signup-form">
          <div className="signup-form-group">
            <label htmlFor="signup-username">Full Name</label>
            <input
              id="signup-username"
              name="username"
              type="text"
              placeholder="Enter your name"
              required
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="signup-form-group">
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              name="email"
              type="email"
              placeholder="Enter an email address you can access"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="signup-form-group">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              name="password"
              type="password"
              placeholder="Create a password"
              required
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="signup-submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        {showResend && (
          <button
            type="button"
            className="signup-resend-btn"
            onClick={handleResendVerification}
            disabled={isResending || !formData.email}
          >
            {isResending ? 'Sending...' : 'Resend verification email'}
          </button>
        )}

        <div className="signup-footer">
          Already have an account? <Link to="/login" className="signup-login-link">Log in</Link>
        </div>
      </div>
    </div>
  );
}
