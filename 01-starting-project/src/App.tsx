import Auth from "./components/Auth"
import Counter from "./components/Counter"
import Header from "./components/Header"
import UserProfile from "./components/UserProfile"
import { useAppSelector } from "./store/hook"


const App = () => {
  const isAuthenticated = useAppSelector(state => state.auth.isAuthenticated)
  return (
    <>
    <Header />
    {isAuthenticated ? <UserProfile />: <Auth />}
    <Counter />
    </>
  )
}

export default App

