import React from 'react';
function This()
{
           return(
<div className='This'>
            <h1>
                welcom to this other page
            </h1>
              <form>
          <label> name : </label>
          <input type='text'></input>
           <br></br>
    <br></br>
<label> gender: </label>
                <input type='radio' name='gender' value='male'></input>
                <label> male </label>
                <input type='radio' name='gender' value='female'></input>
                <label  > female </label>
                <br></br>
  <br></br>


          <label> email: </label>
          <input type='email'></input>  <br></br>
  <br></br>

          <label> password: </label>
          <input type='password'></input>  <br></br>
  <br></br>
          <label> color: </label>
          <input type='color'></input>  <br></br>
  <br></br>
          <label> date of birth: </label>
          <input type='date'></input>  <br></br>  <br></br>

          <label> department: </label> 
          <select>
            <option>cs</option>
            <option>is</option>
            <option>elec</option>
            <option>meng</option>
          </select>    <br></br>  <br></br>

          <button type='submit'>submit</button> 
          </form>  
          </div> 

           );
}
export default This;