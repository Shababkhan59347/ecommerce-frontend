//use this function if payload has only text data(No file field)
export async function createRecord(collection,payload){
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`,{
              method:"POST",
              headers:{
               "Content-Type": "application/json"
                
            },
            body:JSON.stringify(payload)
        })
        response = await response.json()
    }  catch(error){
        console.log(`Error while Creator record in api:${error}`)
        return []
    }
}
//use this function if payload has form data(ateast one file field)
export async function createMultipartRecord(collection,payload){
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`,{
              method:"POST",
              headers:{
               "Content-Type": "application/json"
                
            },
            body:payload
        })
        response = await response.json()
        return response
    }  catch(error){
        console.log(`Error while Creating record in api calling service:${error}`)
        return []
    }
}

export async function getRecord(collection){
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}`,{
              method:"GET",
              headers:{
               "Content-Type": "application/json"
                
            },
            
        })
        response = await response.json()
        
      
        return response
    }  catch(error){
        console.log(`Error while getting record in api calling service:${error}`)
        return []
    }
}
//use this function if payload has only text data(No file field)
export async function updateRecord(collection,payload){
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload.id}`,{
              method:"PUT",
              headers:{
               "Content-Type": "application/json"
                
            },
            body:JSON.stringify(payload)
        })
        response = await response.json()
    }  catch(error){
        console.log(`Error while Creator record in api:${error}`)
        return []
    }
}
//use this function if payload has form data(alteast one file field)
export async function upadatMultipartRecord(collection,payload){
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload.get("id")}`,{
              method:"PUT",
              headers:{
               "Content-Type": "application/json"
                
            },
            body:payload
        })
        response = await response.json()
        return response
    }  catch(error){
        console.log(`Error while updating record in api calling service:${error}`)
        return []
    }
}



export async function deleteRecord(collection,payload){
    try {
        let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/${collection}/${payload.id}`,{
              method:"DELETE",
              headers:{
               "Content-Type": "application/json"
                
            },
           
        })
        response = await response.json()
        return response
    }  catch(error){
        console.log(`Error while deleting record in api:${error}`)
        return []
    }
}