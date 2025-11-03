
import '../styling/activity.css'
import { useState } from 'react'
import { useRecoilValue } from 'recoil'
import { Count } from './count'
function Act(){
    const initial = useRecoilValue(Count)
    console.log("count:", initial)
    return (
        <>  
            <div>
                <div>
                    <h2>Activity Summary</h2>
                </div>
                <div className='summary'>
                    <div className='box'>
                        <div>
                            <h3>Pushes</h3>
                            <p>{initial.pushes}</p>
                        </div>
                        
                    </div>
                    <div className='box'>
                        <div>
                            <h3>Created Events</h3>
                            <p>{initial.createdevents}</p>
                        </div>
                        
                    </div>
                    <div className='box'>
                        <div>
                            <h3>Watch Events</h3>
                            <p>{initial.watch}</p>
                        </div>
                        
                    </div>
                </div>
            </div>
        </>
        
    )
}

export default Act