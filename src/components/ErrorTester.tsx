import React, { useState } from 'react';
import { logger } from '../utils/logger';

const ErrorTester: React.FC = () => {
  const [shouldThrowError, setShouldThrowError] = useState(false);
  const [count, setCount] = useState(0);

  // This will trigger the error boundary
  if (shouldThrowError) {
    throw new Error('Intentional error thrown to test Error Boundary!');
  }

  const triggerRenderError = () => {
    setShouldThrowError(true);
  };

  const triggerAsyncError = async () => {
    try {
      // Simulate an async operation that fails
      await new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Async operation failed!')), 1000);
      });
    } catch (error) {
      logger.error('Caught async error', error);
    }
  };

  const triggerUnhandledPromiseRejection = () => {
    // This will be caught by the global unhandledrejection handler
    Promise.reject(new Error('Unhandled promise rejection!'));
  };

  const triggerTypeError = () => {
    try {
      // @ts-ignore - Intentionally ignoring TypeScript error
      const obj: any = null;
      obj.someProperty.nestedProperty = 'value'; // This will throw TypeError
    } catch (error) {
      logger.error('Caught TypeError', error);
    }
  };

  const triggerNetworkError = async () => {
    try {
      const response = await fetch('https://nonexistent-api-endpoint-12345.com/data');
      const data = await response.json();
      console.log(data);
    } catch (error) {
      logger.error('Network request failed', error);
    }
  };

  const triggerConsoleError = () => {
    console.error('This is a console error message');
    logger.warn('This is a warning message');
    logger.info('This is an info message');
    logger.debug('This is a debug message');
  };

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #646cff', 
      borderRadius: '8px', 
      margin: '20px 0',
      backgroundColor: '#f8f9fa'
    }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>🧪 Error Testing Lab</h2>
      
      <div style={{ display: 'grid', gap: '10px', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <button 
          onClick={triggerRenderError}
          style={{ 
            padding: '10px', 
            backgroundColor: '#ff6b6b', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          💥 Trigger Render Error
        </button>

        <button 
          onClick={triggerAsyncError}
          style={{ 
            padding: '10px', 
            backgroundColor: '#ffa726', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ⏰ Trigger Async Error
        </button>

        <button 
          onClick={triggerUnhandledPromiseRejection}
          style={{ 
            padding: '10px', 
            backgroundColor: '#ab47bc', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🚫 Unhandled Promise
        </button>

        <button 
          onClick={triggerTypeError}
          style={{ 
            padding: '10px', 
            backgroundColor: '#ef5350', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🔧 Trigger TypeError
        </button>

        <button 
          onClick={triggerNetworkError}
          style={{ 
            padding: '10px', 
            backgroundColor: '#42a5f5', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          🌐 Network Error
        </button>

        <button 
          onClick={triggerConsoleError}
          style={{ 
            padding: '10px', 
            backgroundColor: '#66bb6a', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          📝 Console Logging
        </button>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '4px' }}>
        <h3 style={{ margin: '0 0 10px 0', color: '#1976d2' }}>Instructions:</h3>
        <ul style={{ margin: 0, paddingLeft: '20px', color: '#333' }}>
          <li><strong>Render Error:</strong> Will crash this component and show the Error Boundary</li>
          <li><strong>Async Error:</strong> Will be caught and logged (check console)</li>
          <li><strong>Unhandled Promise:</strong> Will trigger global error handler</li>
          <li><strong>TypeError:</strong> Will be caught and logged</li>
          <li><strong>Network Error:</strong> Will fail and be logged</li>
          <li><strong>Console Logging:</strong> Shows different log levels</li>
        </ul>
      </div>

      <div style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
        <p>💡 <strong>Tip:</strong> Open your browser's Developer Tools (F12) and check the Console tab to see all the logged errors!</p>
      </div>
    </div>
  );
};

export default ErrorTester;