
import { Link } from 'react-router-dom'
import styles from './Signup.module.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import ReCAPTCHA from 'react-google-recaptcha';
import Ballpit from './Ballpit';

function Signup(){

    const[isHuman,setIsHuman]=useState(false);
    const navigate=useNavigate()

    const [formData,setFormData]=useState({
        username:"",
        email:"",
        password:"",
        confirmpassword:""
    });

   

    const [errors,setErrors]=useState({});

    function handlechange(event){
        setFormData({...formData,[event.target.name]:event.target.value});
    }




    function validate(){
        const newErrors={};

        if(!formData.username.trim()){
            newErrors.username="Username is required";
        }

        if(!formData.email.includes("@")){
            newErrors.email="Enter a valid mail";
        }

        if(formData.password.length<6){
            newErrors.password="Password must be atleast 6 characters"
        }

        if(formData.confirmpassword != formData.password){
            newErrors.confirmpassword="password do not match";
        }
        return newErrors;
    };




    function handlesubmit(event){
        event.preventDefault();
        const validationErrors=validate();
        if(Object.keys(validationErrors).length>0){
            setErrors(validationErrors);
            return
        }
        if(!isHuman){
            alert("Please verify that you're not a robot");
            return
        }

        const existingusers=JSON.parse(localStorage.getItem("localDb")) || [];

        const isExisting=existingusers.some(user=>
            user.username===formData.username || user.email ===formData.email
        );

        if(isExisting){
            alert("User already exist with this username or email!")
            return;
        }
        
        
        else{
            setErrors({});
            alert("Account created successfully!");

            
            const existingusers=JSON.parse(localStorage.getItem("localDb")) || [];
            existingusers.push(formData)
             localStorage.setItem("localDb", JSON.stringify(existingusers));
            console.log(formData)

                setFormData({
                username: "",
                email: "",
                password: "",
                confirmpassword: ""
    });

            navigate("/login");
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
        <h3 className={styles.title}>CREATE ACCOUNT</h3>
        <form onSubmit={handlesubmit}>
            <div className={styles.inputGroup}>
                <i className={`bi bi-person ${styles.icon}`}></i>
            <input type='text' className={`form-control ${styles.input}`} name='username' onChange={handlechange} value={formData.username} placeholder='Username' required />
            {errors.username && <p className={styles.error}>{errors.username}</p>}
            </div>

             <div className={styles.inputGroup}>
                <i className={`bi bi-envelope-at ${styles.icon}`}></i>
            <input type='email' className={`form-control ${styles.input}`} name='email' onChange={handlechange} value={formData.email} placeholder='Email address' required />
             {errors.email && <p className={styles.error}>{errors.email}</p>}

            </div>
            
            <div className={styles.inputGroup}>
                <i className={`bi bi-shield-lock ${styles.icon}`}></i>
            <input type='password' className={`form-control ${styles.input}`} name='password' onChange={handlechange} value={formData.password} placeholder='Password' required />
            {errors.password && <p className={styles.error}>{errors.password}</p>}
            </div>

            <div className={styles.inputGroup}>
                <i className={`bi bi-shield-lock ${styles.icon}`}></i>
            <input type='password' className={`form-control ${styles.input}`} name='confirmpassword' onChange={handlechange} value={formData.confirmpassword} placeholder='Confirm Password' required />
             {errors.confirmpassword && <p className={styles.error}>{errors.confirmpassword}</p>}
            </div>

            <ReCAPTCHA sitekey='6LehFXsrAAAAAM7Fxg0N5oHFotJFtsgPwB7bYvrc' 
            onChange={()=>setIsHuman(true)} 
            onExpired={()=>setIsHuman(false)} />
            {!isHuman && <p className={'styles.error'} style={{color:'lightgrey'}}>Please verify you're not a robot</p>}
                
            <button className='btn btn-danger' onSubmit={handlesubmit}>Create Account</button>
            <br /><br />

            <div style={{color:'white'}} className={styles.already}>Already have an account? <Link to="/login" className={styles.anchor} style={{color:'lightgray'}}> <strong>login</strong></Link></div>
            
        </form>
      </div>
    </div>
        </>
    )
}

export default Signup