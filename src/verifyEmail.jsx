import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from './api/axios';
import './signup.css';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [message, setMessage] = useState(
    token ? 'Confirm your email to activate your account.' : 'This verification link is invalid or incomplete.'
  );
  const [messageType, setMessageType] = useState(token ? '' : 'error');
  const [status, setStatus] = useState('idle');

  const handleVerify = async () => {
    if (!token || status === 'verifying' || status === 'verified') return;

    setStatus('verifying');
    try {
      const response = await axios.post('auth/verify-email', { token });
      setMessage(response.data.msg);
      setMessageType('success');
      setStatus('verified');
    } catch (err) {
      setMessage(err.response?.data?.msg || 'Unable to verify your email. Please try again.');
      setMessageType('error');
      setStatus('error');
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <h2>Verify your email</h2>
          <p>Confirm your email address to activate your CodePrep account.</p>
        </div>

        {message && (
          <div className={`signup-message signup-${messageType || 'success'}`} role="status">
            {message}
          </div>
        )}

        <button
          type="button"
          className="signup-submit-btn"
          onClick={handleVerify}
          disabled={!token || status === 'verifying' || status === 'verified'}
        >
          {status === 'verifying' ? 'Verifying...' : status === 'verified' ? 'Email verified' : 'Verify email'}
        </button>

        <div className="signup-footer">
          {status === 'verified' ? (
            <Link to="/login" className="signup-login-link">Continue to log in</Link>
          ) : (
            <Link to="/signup" className="signup-login-link">Back to sign up</Link>
          )}
        </div>
      </div>
    </div>
  );
}
