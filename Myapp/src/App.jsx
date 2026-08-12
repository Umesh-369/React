import Student from './Student';
import GrandFather from './props/GrandFather';
import UseState from './UseState';
import PasswordState from './PasswordState';
import HideText from './HideText';
import Timer from './Timer';
import Input from './Input';
import Form from './Form';
import Home from './Home';
import Login from './Login';
import Dashboard from './Dashboard';
import Instagram from './Instagram';
import UseEffect from './Hooks/UseEffect';
import UseSearch from './Hooks/UseSearch';
import UseRef from './Hooks/UseRef';
import PrevCount from './Hooks/Prevcount';
import Prevdata from './Hooks/Prevdata';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
function App(){
  return (
    <>
      {/* <h1>Hello World</h1>
      <GrandFather /> */}
      {/* <UseState />
      <PasswordState />
      <HideText />
      <Timer /> */}
      {/* <Input /> */}
      {/* <Form /> */}

      <BrowserRouter >
        <Routes>
          <Route path="/prevdata" element={<Prevdata/>} />
          <Route path="/prev" element={<PrevCount/>} />
          <Route path="/ref" element={<UseRef />}/>
          <Route path="/search" element={<UseSearch />} />
          <Route path="/effect" element={<UseEffect />} />
          <Route path="/home" element={<Home />}/>
          <Route path="/instagram" element={<Instagram />}/>
          <Route path="/input" element={<Input />}/>
          <Route path='/signup' element={<Form />} />
          <Route  path="/state" element={<UseState/>}/>
          <Route path="/timer" element={<Timer/>}/>
          <Route path="/password" element={<PasswordState/>}/>
          <Route path="/hide" element={<HideText/>}/>
          <Route path="/student" element={<Student/>}/>
          <Route path="/grandfather" element={<GrandFather/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App