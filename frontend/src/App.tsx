import React, { useState, useCallback } from 'react';
import './App.css';
import FunctionSelector from './components/FunctionSelector';
import GraphDisplay from './components/GraphDisplay';

export type FunctionType = 'sin' | 'cos';

const App: React.FC = () => {
  const [selectedFunction, setSelectedFunction] = useState<FunctionType>('sin');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFunctionChange = useCallback((func: FunctionType) => {
    setSelectedFunction(func);
    setError(null); // エラーをクリア
  }, []);

  const handleLoadingChange = useCallback((loading: boolean) => {
    setIsLoading(loading);
  }, []);

  const handleError = useCallback((errorMessage: string) => {
    setError(errorMessage);
    setIsLoading(false);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mathematical Function Plotter</h1>
        <p>Choose a function to visualize its graph</p>
      </header>

      <main className="app-main">
        <div className="controls-section">
          <FunctionSelector
            selectedFunction={selectedFunction}
            onFunctionChange={handleFunctionChange}
            disabled={isLoading}
          />
        </div>

        <div className="graph-section">
          {error && (
            <div className="error-message">
              <p>Error: {error}</p>
            </div>
          )}

          <GraphDisplay
            functionType={selectedFunction}
            onLoadingChange={handleLoadingChange}
            onError={handleError}
          />

          {isLoading && (
            <div className="loading-overlay">
              <div className="loading-spinner"></div>
              <p>Generating graph...</p>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Powered by Julia Oxygen.jl + React TypeScript</p>
      </footer>
    </div>
  );
};

export default App;
