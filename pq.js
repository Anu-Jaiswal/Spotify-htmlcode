let url= "https://icanhazdadjoke.com/"
async function getfacts(){
    try{
        let res= await axios.get(url);
        console.log(res.data)
    }catch(e){
        console.log("error-",e);
        
    }
}