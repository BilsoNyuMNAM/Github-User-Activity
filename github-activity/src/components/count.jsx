import { selector} from 'recoil';
import { userActivity } from './atoms';
export const Count= selector({
  key: 'count',
  get: ({get})=>{
    const store = get(userActivity) //get the result == [{}, {}, {}] and store it in store
    const pushes = []
    const watch= []
    const createdevents = []
    console.log(store)
    //filter out the pushes, issues and createdevents from "store" (filter.type.(event-name))
    if(store.length == 0){
        const count = { 
            pushes: 0,
            createdevents: 0 ,
            watch: 0
        }
        return count
    }
    
    else{
        store.forEach(element=>{
           
        if(element.event == 'PushEvent'){
            pushes.push(element.type)
        }
        else if(element.event == "CreateEvent"){
            createdevents.push(element.type)
        }
        else if(element.event == "WatchEvent"){
            watch.push(element.type)
        }
        })
        const count = { 
            pushes: pushes.length,
            createdevents: createdevents.length ,
            watch: watch.length 
        }
        return count
    }
    
    
  }
});