// This file simulates NFC functionality since real NFC requires browser permissions
// and hardware support that varies by device

export const isNFCSupported = (): boolean => {
  // In a real implementation, we'd check if the browser supports the Web NFC API
  // For now, we'll simulate support based on browser detection
  if (typeof window === 'undefined') return false;
  
  // Current browsers with Web NFC API support
  const userAgent = navigator.userAgent.toLowerCase();
  const isChrome = userAgent.includes('chrome') && !userAgent.includes('edge');
  const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
  
  // Chrome on Android supports Web NFC as of now
  return isChrome && isMobile;
};

export const scanNFC = async (): Promise<{ cardId: string } | null> => {
  // In a real implementation, we'd use the Web NFC API
  // For simulation, we'll return a mock success after a delay
  
  if (!isNFCSupported()) {
    throw new Error('NFC not supported on this device');
  }
  
  return new Promise((resolve) => {
    // Simulate NFC scan taking 2 seconds
    setTimeout(() => {
      // Simulate a successful scan 80% of the time
      if (Math.random() < 0.8) {
        resolve({
          cardId: 'SG' + Math.floor(1000000 + Math.random() * 9000000)
        });
      } else {
        resolve(null); // Simulate failed scan
      }
    }, 2000);
  });
};

export const authenticateWithNFC = async (): Promise<{ success: boolean; cardId?: string; error?: string }> => {
  try {
    const result = await scanNFC();
    
    if (!result) {
      return {
        success: false,
        error: 'Failed to read NFC card. Please try again or use manual login.'
      };
    }
    
    // In a real app, we'd verify the card ID with a backend service
    // For demo purposes, we'll simulate a successful authentication
    return {
      success: true,
      cardId: result.cardId
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
};