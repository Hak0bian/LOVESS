import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import { HomePage, ClientPage, WorkerPage, ContactUsPage, ServicesPage } from './pages'
import { categoriesThunk } from './store/slices/categoriesSlice/categoriesThunk';
import { useAppDispatch } from './store/hooks';

const App = () => {
  const { pathname } = useLocation();
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(categoriesThunk())
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="bg-[#E5DBFD]">
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path='/client' element={<ClientPage />} />
          <Route path='/worker' element={<WorkerPage />} />
          <Route path='/contact-us' element={<ContactUsPage />} />
          <Route path='/services' element={<ServicesPage />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App