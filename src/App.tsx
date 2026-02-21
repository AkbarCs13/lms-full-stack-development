import { ThemeProvider } from '@/context/ThemeContext';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { DataProvider } from '@/context/DataContext';
import { LandingPage } from '@/components/pages/LandingPage';
import { DashboardPage } from '@/components/pages/DashboardPage';

function AppContent() {
  const { isAuthenticated } = useAuth();
  
  return isAuthenticated ? <DashboardPage /> : <LandingPage />;
}

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <AppContent />
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
