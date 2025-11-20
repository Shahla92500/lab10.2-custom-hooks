import {useEffect, useState} from "react"

function useLocalStorage(key: string, initialValue: any) {

    //creating state variable: from localStorage (all inside of following useState is to find initialValue)
    const [storedValue, setStoredValue] = useState( ()=> {{
        try{
            //read from local storage
            const value = localStorage.getItem(key);
            if (value) {
                return JSON.parse(value)
            } else {
                return initialValue
            }
        } catch (error) {
            //handle errors
            console.error(error)
            return initialValue
        }
    }});
    useEffect(() =>{
        try{
            localStorage.setItem(key, JSON.stringify(storedValue))
        } catch (error) {
            console.error(error)
        }
    },[storedValue,key])
    return[storedValue, setStoredValue]
}
export default useLocalStorage;

// useLocalStorage<string>('user', 'abe')