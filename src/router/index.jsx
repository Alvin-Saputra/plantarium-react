import { createBrowserRouter, Outlet } from 'react-router-dom';
import LandingPage from '../views/LandingPage';
import ExplorePage from '../views/ExplorePage';
import NavigationBar from '../components/NavigationBar';

// 1. Buat komponen Layout Pembungkus
// Komponen ini akan memiliki Navbar di atas, dan 'Outlet' di bawahnya
const RootLayout = () => {
  return (
    <>
      <NavigationBar />
      {/* Outlet adalah placeholder di mana halaman-halaman anak (Landing/Explore) akan dirender */}
      <Outlet />
    </>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />, // 2. Jadikan RootLayout sebagai elemen teratas
    children: [
      {
        path: '/',
        element: <LandingPage />, // Akan masuk ke dalam <Outlet /> di RootLayout
      },
      {
        path: '/explore',
        element: <ExplorePage />, // Akan masuk ke dalam <Outlet /> di RootLayout
      },
    ],
  },
]);

export default router;