import  './App.css';
import Form from './Form';
import Navbar from './Navbar';
import Homepage from './Homepage';
import Mens from './Mens';
import{BrowserRouter,Routes,Route,} from 'react-router-dom';
import Dhotis from './Dhotis';
import Dhotis2 from './Dhotis2';
import Cart from './Cart';
import Upload from './Upload';
import Update from './Update';
import Edit from './Edit';
import SingleCrud from './Singlecrud';
import Login from './Login';
import Register from './Register';
import Authorization from './Authorization';




function App() {
  return (
    
    
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/'element={<Form/>}/>
      <Route path='/homepage'element={<Homepage/>}/>
      <Route path='/mens'element={<Mens/>}/>
      <Route path='/dhotis' element={<Dhotis/>}/>
      <Route path='/dhotis2' element={<Dhotis2/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/upload' element={<Upload/>}/>
      <Route path='/update' element={<Update/>}/>
      <Route path='/edit/:id' element={<Edit/>}/>
     <Route path='/singlecrud' element={<SingleCrud/>}/>
     <Route path='/login' element={<Login/>}/>
     <Route path='/register' element={<Register/>}/>

      
    </Routes>
    </BrowserRouter>
  
    
  
  );
}

export default App;
