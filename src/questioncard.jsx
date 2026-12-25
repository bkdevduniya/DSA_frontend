import "./questioncard.css";
import axios from "./api/axios.js";
import { useState } from "react";

const QuestionCard = ({ problem, onActionComplete }) => {
  const [actionTaken, setActionTaken] = useState(null);
  const [loadingAction, setLoadingAction] = useState(null);
  const [actionError, setActionError] = useState('');

  const handleAction = async (action) => {
    if (loadingAction) return;

    setLoadingAction(action);
    setActionError('');
    let actionSaved = false;
    try {
      if (action === 'solved') {
        await axios.patch('api/solved', problem, { method: 'PATCH' });
        setActionTaken('solved');
      } else {
        await axios.patch('api/skip', problem, { method: 'PATCH' });
        setActionTaken('skipped');
      }
      actionSaved = true;
      if (onActionComplete) {
        await onActionComplete(problem, action);
      } else {
        window.location.reload();
      }
    } catch (err) {
      console.error('Unable to update problem status:', err);
      setActionError(
        actionSaved
          ? 'Your update was saved, but recommendations could not be refreshed. Try again.'
          : err.response?.data?.msg || 'Unable to update this problem. Please try again.'
      );
    } finally {
      setLoadingAction(null);
    }
  };

  return (
    <div className={`question-card ${actionError ? 'question-card-has-error' : ''}`} aria-busy={Boolean(loadingAction)}>
      <div className="card-content">
        <div className="card-main">
          <a className="question-title" href={problem.problemUrl} target="_blank" rel="noreferrer">
            {problem.title}
          </a>
          <div className="meta-info">
            <span className="question-platform">{problem.platform}</span>
            {problem.company && problem.company.length > 0 && (
              <span className="question-company">{problem.company[0]}</span>
            )}
          </div>
        </div>
        
        <div className="card-side">
          <div className={`question-difficulty ${problem.difficulty?.toLowerCase()}`}>
            {problem.difficulty}
          </div>
          <div className="question-rating">
            {problem.rating}★
          </div>
          {problem.tags && (
            <div className="question-tag">{problem.tags}</div>
          )}
        </div>
      </div>
      
      <div className="question-actions">
        <button 
          className={`question-action ${actionTaken === 'solved' ? 'question-solved-active' : 'question-solved-neutral'}`}
          onClick={() => handleAction('solved')}
          disabled={Boolean(loadingAction)}
        >
          <span className="question-action-icon">
            {actionTaken === 'solved' ? '✓' : ''}
          </span>
          <span className="question-action-text">
            {actionTaken === 'solved' ? 'Solved' : 'Mark Solved'}
          </span>
        </button>
        <button 
          className={`question-action ${actionTaken === 'skipped' ? 'question-skip-active' : 'question-skip-neutral'}`}
          onClick={() => handleAction('skip')}
          disabled={Boolean(loadingAction)}
        >
          <span className="question-action-icon">
            {actionTaken === 'skipped' ? '✗' : ''}
          </span>
          <span className="question-action-text">
            {actionTaken === 'skipped' ? 'Skipped' : 'Skip'}
          </span>
        </button>
      </div>

      {actionError && <p className="question-card-error" role="alert">{actionError}</p>}

      {loadingAction && (
        <div className="question-card-loading-overlay" role="status" aria-live="polite">
          <span className="question-card-spinner" aria-hidden="true"></span>
          <span>{loadingAction === 'solved' ? 'Marking as solved...' : 'Updating problem...'}</span>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;