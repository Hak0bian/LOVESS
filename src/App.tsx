import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import { HomePage, ClientPage, WorkerPage, ContactUsPage, ServicesPage, CarWashingPage, EducationPage, CleaningPage } from './pages'

const App = () => {
  return (
    <div className="bg-[#E5DBFD]">
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path='/client' element={<ClientPage />} />
          <Route path='/worker' element={<WorkerPage />} />
          <Route path='/contact-us' element={<ContactUsPage />} />
          <Route path='/services' element={<ServicesPage />} />
          <Route path='/services/car-wash' element={<CarWashingPage />} />
          <Route path='/services/education' element={<EducationPage />} />
          <Route path='/services/cleaning' element={<CleaningPage />} />
        </Route>
      </Routes>

    </div>
  )
}

export default App