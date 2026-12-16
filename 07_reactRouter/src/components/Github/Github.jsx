import { useState , useEffect } from "react"

function Github() {
    const [data , setData] = useState([])
    useEffect(() => {
        fetch('https://api.github.com/users/abdulrehman1610')
        .then(res => res.json())
        .then(res => setData(res))
    } , [])
    return (
        <>
        <div>Github Followers:{data.followers}</div>
        <img src={data.avatar_url} alt="" />
        </>
    )
}

export default Github