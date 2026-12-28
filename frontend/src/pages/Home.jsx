import EditComponent from "../components/EditComp.jsx";
import ListItem from "../components/ListItem.jsx";
import { useEffect, useState } from "react";
import useTaskStore from "../store/taskStore.js";
import useAuthStore from "../store/authStore.js";
import { useNavigate } from "react-router";
import Button from "../components/Button.jsx";
import Input from "../components/Input.jsx";
const Home = () =>{
    
    const navigate = useNavigate();
    const {logOut} = useAuthStore();
    const [editId, setEditId] = useState(-1);

    const [task,setTask] = useState("");
    const [description,setDescription] = useState(""); 

    const {
        tasks,
        getTasks, 
        addTasks, 
        updateTasks, 
        deleteTasks
    } = useTaskStore();

    const {user} = useAuthStore();
    useEffect(()=>{
        getTasks();
    },[])

    const logoutUser = () =>{
        logOut();
        navigate('/login');
    } 

    const addTask = () => {
        
        if(!task || !description){
            alert("fields are empty");
            return;
        }
        else
            addTasks(task,description);

        setTask("");
        setDescription("");
    }



    return <>
        <div className={'min-h-screen flex justify-center items-center'}>
            
            <div className="sub-container">
            
                <div className="title text-center pt-1">

                    <h1 className="font-mono text-lg font-bold">Task manager mern
                    </h1>
                    <h5>
                        {user.email}
                        {" "} <Button onClick={()=>{logoutUser()}} text={"Logout"} style={'p-1 bg-red-500 rounded text-lg shadow-md transition-transform duration-300 hover:-translate-y-1.5'}/>

                    </h5>

                </div>

                <div className="taskContainer">
                    
                    <div className="addTask">
                        
                        <Input type="text" 
                        placeholder="enter task name"
                        style={'bg-orange-400 p-1 rounded mx-1 my-2 shadow-md focus:outline-none'}
                        onChange={(e)=>setTask(e.target.value)} value={task}/>

                        <Input type="text" 
                        placeholder="enter description"
                        style={'bg-orange-400 p-1 rounded mx-1 my-2 shadow-md focus:outline-none'}
                        onChange={(e)=>setDescription(e.target.value)} value={description}/>

                        <Button text={"Add"} style={"bg-blue-400 p-2 rounded shadow-md font-bold transition-transform duration-300 hover:bg-red-400"} onClick={addTask} type={""}/>
                        
                    </div>

                    <div className={'max-w-full w-[450px] min-h-[100px] max-h-[400px] overflow-y-scroll h-full bg-fuchsia-300 text-center mt-1 p-2 rounded-md'}>
                        
                        <ul className="text-center list-none">
                             
                            {
                                tasks && tasks.map((item)=>(
                                    
                                    editId !== item._id? 
                                    
                                    <li key={item._id}> 
                                        <ListItem editId={editId} setEditId={setEditId}
                                        title={item.task} description ={item.description}
                                        id={item._id}/> 
                                    </li>:                              
                                    
                                    <li key={item._id}> 
                                        <EditComponent id={item._id} setEditId={setEditId}/> 
                                    </li>
                                ))
                            }
                        </ul>
                    </div>    

                
                </div>
            
            </div>

        </div>
        
    </>

}

export default Home;