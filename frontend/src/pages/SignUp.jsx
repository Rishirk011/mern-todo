import { useState } from "react";
import { Link, useNavigate } from "react-router";
import 
    useAuthStore
 from "../store/authStore";
import Input from "../components/Input";
import Button from "../components/Button";



const SignUp = () =>{

    const {registerUser} = useAuthStore();

    const [userName,setUserName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();

    const handleSignUp = async(e)=>{
        
        e.preventDefault();

        if(!userName || !email || !password){
            alert("fields are empty");
            return;
        }

        const registered = await registerUser(userName, email, password);
        if (registered) {
            navigate('/');
        }

    }


    return <>
        <div className={'min-h-screen flex justify-center items-center'}>
            
            <div className={'max-w-full p-4 w-[400px] border border-red-500 rounded-md bg-blue-950 text-white shadow-lg '} > 

                <h3 className="text-center font-bold text-xl">
                    Sign up
                </h3>
            
                <form className="p-4">
                    
                    <div className="mt-4 flex space-x-9">   
                    
                        <label htmlFor="name"
                        className="form-label ">
                            name:
                        </label>
    
                        &nbsp;
                        <Input type="text" 
                        className="form-control" onChange={(e)=>setUserName(e.target.value)}  style={'bg-red-400 px-1 rounded focus:outline-none'}/>                
                    </div>
                    
                    <div className="flex space-x-8 mt-4">   
                    
                        <label htmlFor="e-mail" className="form-label">
                            e-mail:
                        </label>
                        &nbsp;
                        <Input type="email" 
                        className="form-control" onChange={(e)=>setEmail(e.target.value)}  style={'bg-red-400 px-1 rounded focus:outline-none'}/>
                    
                    </div>
                    
                    <div className="mt-4 flex space-x-2">   
                    
                        <label htmlFor="password" 
                        className="form-label">
                            password:
                        </label>
                        &nbsp;
                        <Input type="password" 
                        className="form-control" onChange={(e)=>setPassword(e.target.value)}  style={'bg-red-400 px-1 rounded focus:outline-none'}/>
                    
                    </div>
                    
                    <div className="text-center mt-4">   
                    
                        <Button style={"bg-green-400 p-2 shadow-md rounded transition-transform duration-300 cursor-pointer hover:-translate-y-1.5"} onClick={(e)=>handleSignUp(e)} text={'Submit'} />
                    
                    </div>
                </form>
                <p className="text-center">
                    already have an account? 
                    <Link to={'/Login'} className="bg-blue-600 p-2 text-center rounded mx-1 shadow-md transition-transform duration-300 hover:-translate-y-1.5 inline-block"> login</Link>
                </p>
            </div>
        </div>
    </>
}
export default SignUp;