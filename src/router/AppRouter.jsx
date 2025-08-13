import { Route, Routes } from "react-router-dom"
import { HomePage } from "../pages/HomePage/HomePage"
import { LoginPage } from "../pages/LoginPage/LoginPage"
import { RequireAuth } from "../components/RequireAuth/RequireAuth"
import { ProfilePage } from "../pages/ProfilePage/ProfilePage"

export const AppRouter = () => {
  return (
    <Routes>
        <Route index element={<HomePage />}></Route>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route element={<RequireAuth />}>
          <Route path="/profile" element={<ProfilePage />}></Route>
        </Route>
    </Routes>
  )
}
