import { Routes, Route } from 'react-router-dom'
import { Login } from './mycomponent/Login'
import { Register } from './mycomponent/Register'
import MainLayout from './mycomponent/MainLayout'
import MyNotes from './mycomponent/MyNotes'
import MoodAnalysis from './mycomponent/MoodAnalysis'
import DoctorConsultation from './mycomponent/DoctorConsultation'
import WeeklySummary from './mycomponent/WeeklySummary'
import Profile from './mycomponent/Profile'
import Notifications from './mycomponent/Notifications'
import { AddNote } from './mycomponent/AddNote'
import { VerifyOtp } from './mycomponent/VerifyOtp'
import { ResetPassword } from './mycomponent/ResetPassword'
import { ForgotPassword } from './mycomponent/ForgotPassword'
import Dashboard from './mycomponent/Dashboard'







function App() {
  return (
    <Routes>
      <Route path="" element={<Login />} />
      <Route path="/sign-up" element={<Register />} />
      <Route path='/forgot-password' element={<ForgotPassword />}></Route>
      <Route path='/verify-otp' element={<VerifyOtp />}></Route>
      <Route path='/reset-password' element={<ResetPassword />}></Route>

      {/* Main layout with sidebar */}
      <Route path="/main" element={<MainLayout />}>
        <Route index element={<Dashboard />} /> {/* Default child */}
        <Route path="add-note" element={<AddNote />} />
        <Route path="my-notes" element={<MyNotes />} />
        <Route path="mood-analysis" element={<MoodAnalysis />} />
        <Route path="doctor-consultation" element={<DoctorConsultation />} />
        <Route path="weekly-summary" element={<WeeklySummary />} />
        <Route path="profile" element={<Profile />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>
    </Routes>
  )
}

export default App
