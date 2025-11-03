
import './App.css'
import Search from './components/search'
import Box from './components/recentactivity'
import { RecoilRoot } from 'recoil'
import Act from './components/activitySummary'
function App() {
  const style={
    color: "#8C94A0",
    marginTop: "0px"
  }
  const heading={
    marginBottom: "0px"
  }
    return(
       <RecoilRoot>
        <>
     
        <h1 style={heading}>Activity DashBoard</h1>
        <p  style={style}>Enter a Github username to see their recent activity</p>
        <Search/>
        <Act/>
        <h3>Recent Activity</h3>
        <Box/>
      
        </>
      </RecoilRoot>
    )

  
}

export default App
