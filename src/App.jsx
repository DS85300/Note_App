import { useState } from 'react'
import MainLayout from './Components/MainLayout'
import { Route,Routes} from 'react-router-dom'
import Homepage from './Pages/Homepage'
import LogIn from './Pages/LogIn'
import EditingPage from './Pages/EditingPage'
import Register from './Pages/Register'
import Logout from './Components/LogOut'
import { NotesProvider } from './COntext/NotesContextProvider'


const App= () => {
  const [count, setCount] = useState(0)

  return (
 <NotesProvider>
   <Routes>
    <Route path="/" element={<MainLayout />} >
      <Route index element={<Homepage />} />
      <Route path="/editnotes" element={<EditingPage />} />
      <Route path="/login"element={<LogIn />} /> 
      <Route path="/register" element={<Register/>} />
      <Route path="/logout" element={<Logout />} />
    </Route>
   </Routes>
 </NotesProvider>
  );
};

export default App;
