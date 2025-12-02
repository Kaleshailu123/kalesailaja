import DeptList from "./components/DeptList";
import Greeting from "./components/Greeting";
 
  
  function  Eventdemo1()
  {   

    let user1 = "Scott";
    let course1 = "JavaScript";

    return  (
      <> 
        <Greeting uname="Ravi" course="React JS" />
        <Greeting uname="Ramu" course="Angular" />
        <hr/>

        <Greeting uname={user1} course={course1} />
         
      </>      
    );
  }

  export default Eventdemo1;