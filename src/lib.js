export const APIURL = "https://jsonplaceholder.typicode.com/users";

export function callApi(reqMethod, url, data, responseHandler)
{
    let options ;
    if (reqMethod === "GET" || reqMethod === "DELETE")
        options = { method: reqMethod, headers: {'Content-Type':'application/json'}};
    else
        options = { method: reqMethod, headers: {'Content-Type':'application/json'}, body: data };
    fetch(url, options)
    .then((response) =>{
        if (!response.ok) {
            throw new Error(response.status + '-' + response.statusText);
        }
        return response.json();
    })//send request in async
    .then((res) => responseHandler(res))//receive response
    .catch((err)=>alert(err));//handle error
}