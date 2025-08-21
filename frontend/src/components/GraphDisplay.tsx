import React, { useEffect, useState, useCallback } from 'react';
import './GraphDisplay.css';

export type FunctionType = 'sin' | 'cos';

interface GraphDisplayProps {
  functionType: FunctionType;
  onLoadingChange: (loading: boolean) => void;
  onError: (error: string) => void;
}

const GraphDisplay: React.FC<GraphDisplayProps> = ({
  functionType,
  onLoadingChange,
  onError
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchGraph = useCallback(async (func: FunctionType) => {
    try {
      setIsLoading(true);
      onLoadingChange(true);

      // 前の画像URLをクリア
      setImageUrl(prevUrl => {
        if (prevUrl) {
          URL.revokeObjectURL(prevUrl);
        }
        return null;
      });

      const response = await fetch(`/api/1/${func}`, {
        method: 'GET',
        headers: {
          'Accept': 'image/png',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('Content-Type');
      if (!contentType || !contentType.includes('image/png')) {
        throw new Error('Expected PNG image but received different content type');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setImageUrl(url);

    } catch (error) {
      console.error('Error fetching graph:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      onError(`Failed to load ${func} graph: ${errorMessage}`);
    } finally {
      setIsLoading(false);
      onLoadingChange(false);
    }
  }, [onLoadingChange, onError]);

  // 関数タイプが変更されたときにグラフを取得
  useEffect(() => {
    fetchGraph(functionType);
  }, [functionType, fetchGraph]);

  // コンポーネントがアンマウントされるときにオブジェクトURLをクリア
  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  const handleRefresh = () => {
    fetchGraph(functionType);
  };

  return (
    <div className="graph-display">
      <div className="graph-header">
        <h3 className="graph-title">
          {functionType === 'sin' ? 'sin(x)' : 'cos(x)'} Function Graph
        </h3>
        <button
          className="refresh-button"
          onClick={handleRefresh}
          disabled={isLoading}
          title="Refresh graph"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 4 23 10 17 10"></polyline>
            <polyline points="1 20 1 14 7 14"></polyline>
            <path d="m20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
          </svg>
        </button>
      </div>

      <div className="graph-container">
        {imageUrl && !isLoading ? (
          <img
            src={imageUrl}
            alt={`Graph of ${functionType}(x) function`}
            className="graph-image"
            onError={() => onError('Failed to display the graph image')}
          />
        ) : !isLoading ? (
          <div className="graph-placeholder">
            <div className="placeholder-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M3 3v18h18"></path>
                <path d="M7 12l4-4 4 4 4-4"></path>
              </svg>
            </div>
            <p>Graph will appear here</p>
          </div>
        ) : null}
      </div>

      <div className="graph-info">
        <p className="function-info">
          <strong>Function:</strong> {functionType}(x)
        </p>
        <p className="domain-info">
          <strong>Domain:</strong> [-2π, 2π]
        </p>
        <p className="range-info">
          <strong>Range:</strong> [-1, 1]
        </p>
      </div>
    </div>
  );
};

export default GraphDisplay;
