import React, { useState } from 'react';
import { Smartphone, AlertCircle } from 'lucide-react';
import Button from '../ui/Button';
import { isNFCSupported, authenticateWithNFC } from '../../utils/nfcHelper';
import { useAuth } from '../../context/AuthContext';

interface NFCAuthPromptProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  onError?: (error: string) => void;
}

const NFCAuthPrompt: React.FC<NFCAuthPromptProps> = ({
  onSuccess,
  onCancel,
  onError
}) => {
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { loginWithNFC } = useAuth();
  
  const nfcSupported = isNFCSupported();
  
  const handleScan = async () => {
    setScanning(true);
    setError(null);
    
    try {
      const result = await authenticateWithNFC();
      
      if (result.success && result.cardId) {
        const loginSuccess = await loginWithNFC(result.cardId);
        
        if (loginSuccess) {
          onSuccess && onSuccess();
        } else {
          setError('Card authentication failed. Please try again or use manual login.');
          onError && onError('Card authentication failed');
        }
      } else {
        setError(result.error || 'Failed to read NFC card');
        onError && onError(result.error || 'Failed to read NFC card');
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Unknown error occurred';
      setError(errorMessage);
      onError && onError(errorMessage);
    } finally {
      setScanning(false);
    }
  };
  
  return (
    <div className="card max-w-md mx-auto p-6 text-center">
      <div className="bg-primary-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
        <Smartphone size={32} className="text-secondary-400" />
      </div>
      
      <h2 className="text-xl font-semibold mb-2">NFC Card Authentication</h2>
      
      {!nfcSupported ? (
        <div className="text-sm text-neutral-300 mb-6">
          <AlertCircle size={18} className="inline text-error-500 mr-1" />
          <span>NFC is not supported on this device or browser. Please use email login instead.</span>
        </div>
      ) : (
        <p className="text-sm text-neutral-300 mb-6">
          Hold your Identity Card to the back of your device to authenticate.
        </p>
      )}
      
      {error && (
        <div className="bg-error-900 border border-error-700 text-error-200 rounded-lg p-3 mb-4 text-sm">
          <AlertCircle size={16} className="inline mr-1" />
          {error}
        </div>
      )}
      
      <div className="space-y-3">
        <Button
          onClick={handleScan}
          isLoading={scanning}
          disabled={!nfcSupported || scanning}
          fullWidth
        >
          {scanning ? 'Scanning...' : 'Scan Identity Card'}
        </Button>
        
        <Button
          variant="secondary"
          onClick={onCancel}
          fullWidth
        >
          Manual Login
        </Button>
      </div>
    </div>
  );
};

export default NFCAuthPrompt;