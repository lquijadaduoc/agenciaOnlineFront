import { useContext } from 'react';
import { useToast as useToastCtx } from '../components/ui/ToastProvider';

const useToast = () => {
  const ctx = useToastCtx();
  return ctx || { addToast: () => {} };
};

export default useToast;
