import axios from "axios"
import { useEffect, useState } from "react"

function User(){
    const [Data,setData]=useState([])
    console.log(Data)
    const handleReadData=()=>{
        axios.get("https://fakestoreapi.com/users").then((response)=>{
            setData(response.data)
        })
    }
    useEffect(()=>{
        handleReadData()
    },[])
    return <>
    <table className=" sm:block ml-[15rem] overflow-hidden hidden">
        <thead className="bg-cyan-500 text-black ">
            <tr>
                <th className="text-3xl font-semibold px-12 py-2">ID</th>
                <th className="text-3xl font-semibold px-12 py-2">Username</th>
                <th className="text-3xl font-semibold px-12 py-2">Email</th>
                <th className="text-3xl font-semibold px-12 py-2">Password</th>
            </tr>
        </thead>
        {
            Data.map((items)=>{
                return  <tbody>
            <tr className="text-2xl text-gray-600 bg-cyan-100  ">
                <td className="border border-t-0 border-gray-600 px-4 py-2 align-middle">{items.id}</td>
                <td className="border border-t-0 border-gray-600 px-4 py-2 align-middle ">{items.username}</td>
                <td className="border border-t-0 border-gray-600 px-4 py-2 align-middle">{items.email}</td>
                <td className="border border-t-0 border-gray-600 px-4 py-2 align-middle">{items.password}</td>
            </tr>
        </tbody>
            })
        }
       
    </table>


 <div className="sm:hidden block space-y-4 mt-4">
{
    Data.map((items)=>{
        return  <div className="shadow rounded-lg bg-cyan-400  p-4 text-gray-700">
        <p><span className="font-bold text-xl">ID: </span>{items.id}</p>
        <p><span className="font-bold text-xl mt-10">UserName:{" "} </span>{items.username}</p>
        <p><span className="font-bold text-xl">Email:{" "} </span>{items.email}</p>
        <p><span className="font-bold text-xl">Password:{" "}</span>{items.password}</p>
    </div>
        
    })
    
}
</div>
   
    </>
}
export default User