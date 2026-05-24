import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/index.css'
import { MainLayout } from './layout/mainLayout';
import { Home } from './pages/home';

function App() {

  return (
    <>
      <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
      </MainLayout>
      </BrowserRouter>
    </>
  )
}

export default App
