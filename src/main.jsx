import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './query/queryClient';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/index';
import { ToastProvider } from './components/ui/ToastProvider';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider queryClient={queryClient}>
          <AppRoutes />
        </AuthProvider>
      </QueryClientProvider>
    </ToastProvider>
  </StrictMode>
);
