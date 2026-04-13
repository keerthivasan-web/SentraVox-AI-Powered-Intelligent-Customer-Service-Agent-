import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './styles/globals.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#13182A',
              color: '#E8ECF8',
              border: '1px solid #2A3250',
              borderRadius: '10px',
              fontSize: '13px',
              fontFamily: 'Outfit, sans-serif',
            },
            success: { iconTheme: { primary: '#00C9A7', secondary: '#0B0E17' } },
            error: { iconTheme: { primary: '#FF5A70', secondary: '#0B0E17' } },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
)
