import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const EnquiryModalContext = createContext(null);

export function EnquiryModalProvider({ children }) {
  const [enquiryRequest, setEnquiryRequest] = useState({ open: false, program: null });

  const openEnquiryModal = useCallback((options = {}) => {
    setEnquiryRequest({
      open: true,
      program: options.program || null,
      timestamp: Date.now(),
    });
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setEnquiryRequest((prev) => ({ ...prev, open: false }));
  }, []);

  const value = useMemo(
    () => ({
      enquiryRequest,
      openEnquiryModal,
      closeEnquiryModal,
    }),
    [enquiryRequest, openEnquiryModal, closeEnquiryModal]
  );

  return <EnquiryModalContext.Provider value={value}>{children}</EnquiryModalContext.Provider>;
}

export function useEnquiryModal() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error('useEnquiryModal must be used inside EnquiryModalProvider');
  }
  return ctx;
}
