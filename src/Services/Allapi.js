import { commonapi } from "./commonapi";
import { serverURL } from "./serverURL";

// to add the resume to the json server

export const addtodos = async(reqbody)=>{
    return await commonapi('POST',`${serverURL}/todos`,reqbody)
}
 export const gettodos =async()=>{
    return await commonapi('GET',`${serverURL}/todos`,)
 }
 export const deteletodo =async(id)=>{
    return await commonapi('DELETE',`${serverURL}/todos/${id}`,'')
 }


export const gettodosid = async(id)=>{
    return await commonapi('GET',`${serverURL}/resumes/${id}`,'')
}

export const updatetodo =async (id, reqbody)=>{
    return await commonapi('PUT',`${serverURL}/resumes/${id}`, reqbody)
}