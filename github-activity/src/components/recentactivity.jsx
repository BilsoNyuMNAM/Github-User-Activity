
import {  useRecoilSnapshot, useRecoilState, useRecoilValue } from 'recoil'

import { userActivity } from './atoms'
import '../styling/recentActivity.css'
function Box(){
   
    //how the data that will be sent back looks like 
    //{
    //event:"name-of-the-event"
    //url: "url-of-the-event"
    //}
    
    const [initial, setIn] = useRecoilState(userActivity)
 
    if(initial.length == 0){
        return(
            <div>
                <p>No user-activity has been found </p>
                <p >Enter a username to see their activity</p>
            </div>
            
            
        )
    }
    else if(initial[0]== "false"){
        return(
            <div>
                <p>☹️Invalid username❌</p>
            </div>
        )
    }
    return (

            <div>
                {initial.map((item) => (
                    <div className='parent'>
                        <div className='parent-image-container'>
                            <div className='image-container'>
                                <img src="baseline-arrow-circle-down.svg"></img>
                            </div>
                        </div>
                        <div className='parent-description-box'>
                            <div className="description-box" >
                                <div className="event">
                                    <p className='dynamic'>{item.event}</p>
                                </div>
                                <div className="url">
                                    <p>{item.url}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                
                ))}
            </div>
     
    
    );

    }
    



export default Box