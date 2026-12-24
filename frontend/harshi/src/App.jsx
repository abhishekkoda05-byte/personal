
import { Routes, Route } from "react-router-dom"
import Page1 from "./greetingpage1"
import Page2 from "./greetingpage2"
import Page3 from "./greetingpage3"
import Page4 from "./greetingpage4"
import Page5 from "./greetingpage5"
function App(){
return (
<>
  <Routes>
    <Route path="/" element={<Page1/>}/>
      <Route path="/Page2" element={<Page2/>}/>
      <Route path="/Page3" element={<Page3/>}/>
       <Route path="/Page4" element={<Page4/>}/>
       <Route  path="/Page5" element={<Page5/>}/>
  </Routes>
 
</>
)
}
   


export default App;
