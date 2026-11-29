import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addUser } from '../../redux/userSlice';
// import { addUser } from './../../redux/api';
import './Form.css'

function Form() {
   const [name, setname] = useState('');
   const [email, setemail] = useState('');

   const globalState = useSelector(state => state);
   

   const dispatch = useDispatch();

   const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addUser({ name, email }));
    // dispatch(addUser({ name, email } , dispatch));
    
    // addUser({Name, Email})
    //  dispatch(addUser(e.target.Name.value, e.target.Email.value));
    setname('');
    setemail('');
   }
  return (
    <form onSubmit={handleSubmit}>
        <div className='form-group'>
          <input type='Text' placeholder='Enter Name' value={name} onChange={(e)=>setname(e.target.value)}/>
        </div>

        <div className='form-group'>
          <input type='email' placeholder='Enter Email' value={email} onChange={(e)=>setemail(e.target.value)}/>
        </div>

         {globalState.user.loading ? <p>Loading...</p> : 
          <div className='form-group'>
          <input type='submit' placeholder='add user' />
          </div> 
        }

        {/* <div className='form-group'>
          <input type='submit' placeholder='add user' />
        </div> */}
        
        {globalState.user.error && globalState.user.loading === false && 'ERROR!!!'}
        {/* {globalState.user.error? <p>{globalState.user.error}</p> : null} */}
    </form>
  )
}

export default Form