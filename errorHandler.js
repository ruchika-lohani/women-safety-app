import { useNavigate } from 'react-router-dom';

export const handleError = (error, navigate) => {
  // Firebase auth errors
  if (error.code?.startsWith('auth/')) {
    navigate('/firebase-error', { state: { error } });
    return;
  }

  // Firebase permission errors
  if (error.code === 'permission-denied') {
    navigate('/firebase-error', { state: { error } });
    return;
  }

  // Network errors
  if (error.message?.includes('network') || error.name === 'NetworkError') {
    navigate('/error', { 
      state: { 
        error: { 
          code: 'network-error',
          message: 'Please check your internet connection and try again.'
        }
      }
    });
    return;
  }

  // Default to internal server error
  navigate('/error', { 
    state: { 
      error: {
        code: 'internal-error',
        message: 'An unexpected error occurred. Please try again later.'
      }
    }
  });
};

// Custom hook for error handling
export const useErrorHandler = () => {
  const navigate = useNavigate();
  
  return (error) => handleError(error, navigate);
};