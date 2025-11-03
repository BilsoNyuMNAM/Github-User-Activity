import '../styling/search.css'
import { useRef } from "react"
import { useSetRecoilState } from "recoil"
import { userActivity } from "./atoms"

function Search(){
    const setUserActivity = useSetRecoilState(userActivity);
    const input = useRef(null)

    function Username(){
        // Reset userActivity to empty array at the start
        setUserActivity([])
        
        const username = input.current.value
        fetch(`http://localhost:3000/username?username=${username}`)
        .then((response)=>{
            console.log("response has been received")
            return response.json()
        })
        .then((result)=>{ 
            console.log("result",result)
            const fetchresult = result
            const extract = fetchresult.result
            // Now set the new data
            setUserActivity(extract) 
        })
    }
    
    return(
        <div className='search-parent'>
            <div>
                <input placeholder="Enter Github Username" ref={input} id="input-field"></input>
            </div>
            <div>
                <button onClick={Username} id="button">
                    Load Activity
                </button>
            </div>
        </div>
    )
}

export default Search