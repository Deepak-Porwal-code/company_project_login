import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Main from './pages/Main';
import Profile from './pages/Profile';

const PUBLIC_PAGES = [
  { path: '/', name: 'Landing Screen', component: Landing },
  { path: '/login', name: 'Login Screen', component: Login },
  { path: '/signup', name: 'Signup screen', component: Signup },
];

const PROTECTED_PAGES = [
  { path: '/main', name: 'Main', component: Main },
  { path: '/profile', name: 'Profile', component: Profile },
];

const ALL_PAGES = [...PUBLIC_PAGES, ...PROTECTED_PAGES];

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            user ? <Navigate to="/main" replace /> : <Landing />
          }
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/main" replace /> : <Login />}
        />
        <Route
          path="/signup"
          element={user ? <Navigate to="/main" replace /> : <Signup />}
        />
        <Route
          path="/main"
          element={
            <ProtectedRoute>
              <Main />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
