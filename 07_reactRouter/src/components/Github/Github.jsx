// import { useState , useEffect } from "react"
import { useLoaderData } from "react-router-dom" 

function Github() {
    // const [data , setData] = useState([])
    // useEffect(() => {
    //     fetch('https://api.github.com/users/abdulrehman1610')
    //     .then(res => res.json())
    //     .then(res => setData(res))
    // } , [])


    // More Optimized approach.....**
    const data = useLoaderData()



    return (
        <>
        <div>Github Followers:{data.followers}</div>
        <img src={data.avatar_url} alt="" />
        </>
    )
}

export default Github

//...............**
export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/abdulrehman1610')
    return response.json()

}