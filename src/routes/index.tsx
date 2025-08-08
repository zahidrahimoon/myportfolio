import NotFound from '@/pages/not-found';
import { Suspense, lazy } from 'react';
import { Navigate, Outlet, useRoutes } from 'react-router-dom';

const ProfileForm = lazy(() => import('@/pages/form'));
const Home = lazy(() => import('@/pages/home'));

export default function AppRouter() {
  const routes = [
    {
      path: '/',
      element: (
        <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
          <Outlet />
        </Suspense>
      ),
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'profile',
          element: <ProfileForm />
        }
      ]
    },
    {
      path: '/404',
      element: <NotFound />
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />
    }
  ];

  return useRoutes(routes);
}
