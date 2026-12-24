import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import Homepage from './components/Homepage/homepage';
import PrivateRoute from './components/PrivateRoute';
import AuthProvider from './components/Utils/AuthProvider';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>        
        <Routes>    
          <Route path='/signin' element={<Homepage/>} />  
          <Route element={<PrivateRoute/>}>
            <Route path='/' element={<Homepage/>} />          
          </Route>              
        </Routes>
      </AuthProvider>    
    </BrowserRouter>   
  );
}

export default App;