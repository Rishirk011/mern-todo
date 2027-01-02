import { useState } from "react";
import useAuthStore from "../store/authStore"
import { useNavigate } from "react-router";
import Input from '../components/Input';
import Button from "../components/Button";

const Login = () => {

    const {loginUser} = useAuthStore();

    const navigate = useNavigate();

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleLogin= async(e)=>{
        
        e.preventDefault();

        if(!email || !password){
            alert("empty fields");
            return;
        }

        const loggedIn = await loginUser(email,password);
        if (loggedIn) {
            navigate('/');
        }
    }

    return <div className={'h-screen flex justify-center items-center'}>
            
            <div className="max-w-full w-[400px] p-4 rounded bg-blue-950 border-2 border-black text-white">
                
                <h4 className="text-center mt-2 font-bold text-2xl">
                    Login
                </h4>
                
                <form className="text-center p-4">
                    
                    <div className="mt-4">
                    
                        <label htmlFor="email"
                        className="form-label font-bold">
                            email:
                        </label>
                        &nbsp;
                        <Input type="email" 
                        className="form-control font-bold"
                        placeholder="email" onChange={(e)=>setEmail(e.target.value)} style={'bg-red-400 px-1 rounded focus:outline-none'}/>
                    
                    </div>

                    <div className="mt-4">

                        <label htmlFor="password"
                        className="form-label font-bold">
                            password:
                        </label>
                        &nbsp;

                        <Input type="password" 
                        className="form-control"
                        placeholder="password" onChange={(e)=>setPassword(e.target.value)} style={'bg-red-400 px-1 rounded focus:outline-none'}/>

                    </div>

                    <div className="mt-4">
                
                        <Button onClick={(e)=>handleLogin(e)} style={'bg-blue-500 p-2 rounded-md text-md font-bold shadow-md transition-transform duration-300 hover:-translate-y-1.5'} text={'Login'}/>
                        <Button onClick={()=>navigate('/signup')} style={'mx-1 my-1 bg-green-400 p-2 rounded-md text-md font-bold shadow-md transition-transform duration-300 hover:-translate-y-1.5'} text={'signup'}/>

                    </div>
                
                </form>

            </div>
        </div>


}

export default Login;