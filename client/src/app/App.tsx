import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { PlanningPage } from '../features/planning/PlanningPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />} path="/">
          <Route element={<Navigate replace to="/admin" />} index />
          <Route element={<DashboardPage />} path="admin" />
          <Route element={<PlanningPage />} path="postagens" />
          <Route element={<PlanningPage />} path="globo" />
          <Route element={<PlanningPage />} path="internatuas" />
          <Route element={<PlanningPage />} path="sobre" />
          <Route element={<Navigate replace to="/admin" />} path="*" />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
