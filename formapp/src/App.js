import { useState } from 'react';
import './App.css';
import Form from './Components/Form/Form';

import Header from "./Components/Header/Header";
import SideBar from './Components/SideBar/SideBar';

function App() {
  // const [Name, setName] = useState('');
  // const [Email, setEmail] = useState('');
  // const [isChanged, setIsChanged] = useState(false);
  // const adUser = (e)=>{
  //    e.preventDefault();
  //    setIsChanged(!isChanged)
  // }

  return (
    <div className="App">
      <Header />
      {/* <Header Name={Name} isChanged={isChanged}/> */}

      <div className='main'>
       <SideBar />
       {/* <SideBar Name={Name} isChanged={isChanged}/> */}
       <Form />
       {/* <Form setName={setName} setEmail={setEmail} adUser={adUser}/> */}
      </div>
    </div>
  );
}

export default App;
