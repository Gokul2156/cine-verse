

import styles from './Signup.module.css'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Ballpit from './Ballpit';

function Login(){
    const navigate=useNavigate()
    
    const location=useLocation()

   


    const [loginData,setloginData]=useState({
        username:"",
        email:"",
        password:"",
    });

   

    const [errors,setErrors]=useState({});

    function handlechange(event){
        setloginData({...loginData,[event.target.name]:event.target.value});
    }




    function validate(){
        const newErrors={};

        if(!loginData.username.trim()){
            newErrors.username="Cannot be blank";
        }

        if(!loginData.email.includes("@")){
            newErrors.email="Enter a valid mail";
        }

        // if(loginData.password.length<6){
        //     newErrors.password=""
        // }

        return newErrors;
    };


   

    function handlesubmit(event){
        event.preventDefault();
        const validationErrors=validate();
        if(Object.keys(validationErrors).length>0){
            setErrors(validationErrors);
        }
       
        else{

            const database=JSON.parse(localStorage.getItem('localDb')) || [];

            const matchedUser=database.find(users=>
                users.username===loginData.username &&
                users.email===loginData.email &&
                users.password===loginData.password

            );

          if(matchedUser){
            setErrors({})
        
            alert("Login Successful!");

            navigate("/")

                setloginData({
                username: "",
                email: "",
                password: ""
             });
            } else{
                alert("Invalid username or password!")
            }
        }
    }


    
    
    return(
        <>

    <div style={{
      position: 'absolute',
      top: 10,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      pointerEvents: 'none', minHeight: '720px', maxHeight: '500px', width: '100%'}}>
  <Ballpit
    count={50}
    gravity={0.1}
    friction={1.0}
    wallBounce={0.95}
    followCursor={false}
  />
</div>

        <div className={styles.container}>

      <div className={styles.box}>
        
        <h3 className={styles.title}>LOGIN</h3>
        <form onSubmit={handlesubmit}>
            <div className={styles.inputGroup}>
                <i className={`bi bi-person ${styles.icon}`}></i>
            <input type='text' className={`form-control ${styles.input}`} name='username' onChange={handlechange} value={loginData.username} placeholder='Username' required />
            {errors.username && <p className={styles.error}>{errors.username}</p>}
            </div>

             <div className={styles.inputGroup}>
                <i className={`bi bi-envelope-at ${styles.icon}`}></i>
            <input type='email' className={`form-control ${styles.input}`} name='email' onChange={handlechange} value={loginData.email} placeholder='Email address' required />
             {errors.email && <p className={styles.error}>{errors.email}</p>}

            </div>
            
            <div className={styles.inputGroup}>
                <i className={`bi bi-shield-lock ${styles.icon}`}></i>
            <input type='password' className={`form-control ${styles.input}`} name='password' onChange={handlechange} value={loginData.password} placeholder='Password' required />
            {errors.password && <p className={styles.error}>{errors.password}</p>}
            </div>

           
                
            <button  className='btn btn-danger' type='submit'>Login</button>
            <br /><br />

            <div style={{color:'white'}} className={styles.already}>Don't have an account?
                <span onClick={()=>navigate("/Signup")} style={{cursor:"pointer", color:'lightgray'}} className={styles.anchor}> <strong>Create Account</strong></span>
                <p onClick={()=>navigate('/forgotpassword')} style={{cursor:'pointer'}}>forgot password?</p>
                </div>
            
        </form>
      </div>
    </div>
        </>
    )
}

export default Login