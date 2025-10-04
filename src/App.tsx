
import './App.css'
import Person, { Countries } from './Person';
import { UserProvider } from './UserContextProvider';


let name: string ="Pedro";
let age: number =34;
let isMarried: boolean =true;

let ages: number[] =[1,2,3,4,5];
let person: any=3;
person="Madhu";

console.log(name,age,isMarried,ages);

function App() {
  

  const fetchUser =()=>({name:"Madhu",age:22,isMarried:false});
  const userFetched =fetchUser();

  return (
    <UserProvider>
      <Person name={userFetched.name} age={userFetched.age} isMarried={userFetched.isMarried} country={"America"}></Person>
      <Person name={"Venkat"} age={23} isMarried={true} country={Countries.Brazil}></Person>
      <Person name={"Ijji"} age={24} isMarried={false} country={Countries.France}></Person>
    </UserProvider>
  )
}

export default App
