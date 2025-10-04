import { useContext, useState } from "react";
import { UserContext } from "./UserContextProvider";

// ✅ Person interface should use Countries enum instead of plain string
interface Person {
    name: string;
    age: number;
    isMarried: boolean;
    country: Countries;  // fixed here
}

export enum Countries {
  Brazil = "Brazil",
  France ="France",
  India ="India",
  UnitedStates ="United States"
} 

enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}

function checkAccess(role: Role) {
  if (role === Role.Admin) {
    console.log("Full access");
  } else {
    console.log("Limited access");
  }
}

const Person = (props: Person) => {

    // const { users, UpdateUser, addUser, deleteUser } = useContext(UserContext);

    // const [showInfo,setShowInfo]=useState<boolean | null>(false);
    const [bio, setBio] = useState<string | null>(null);

    // const toggleInfo =()=>{
    //     setShowInfo((prev)=>!prev);
    // }

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setBio(event.target.value);
    }

    // const handleSubmit =(event: React.FormEvent<HTMLFormElement>)=>{
    //     event.preventDefault();
    // }

    checkAccess(Role.User); 
    
    return (
        <div>
            {/* {
                showInfo && (
                    <>
                        <p>Name: {props.name}</p>
                        <p>Age: {props.age}</p>
                        <p>This Person {props.isMarried ? "is Married" : " is Single"}</p>
                        <p>{props.isMarried}</p>
                    </>
                )
            } */}

            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>This Person {props.isMarried ? "is Married" : " is Single"}</p>
            <p>{props.isMarried ? "true" : "false"}</p>
            <p>Country of Origin: {props.country} </p>
            <p>{props.name} Bio: {bio === null ? "No Bio Available" : bio}</p>
            <input onChange={handleChange} />
            {/* <button onClick={toggleInfo}>Toggle Info</button> */}
            
        </div>
    )
}

export default Person;
