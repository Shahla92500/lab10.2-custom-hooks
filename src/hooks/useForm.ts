import { useState, useEffect } from 'react';
// THE ACTIVITY WILL BE DEFINED LATER BY ABRAHAM, thhen we can complete it
interface initialValues {
     name: string;
     email: string;
     password: string;
     
}
type FormProps = {
    initialValues: initialValues;
    validate: any;
    onSubmit:() => void;

}
function useForm({initialValues, validate, onSubmit}: FormProps) {
  // 1. Create state for form values and errors
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});

  // 2. Create handleChange - updates the right field as the user types
  function handleChange(e) {

    setValues(e.target )
  }

  // 3. Create handleSubmit - prevents default, runs validation, and calls onSubmit if valid
  function handleSubmit(e) {
    e.preventDfault();

    // Run validation (if validate function is provided)
    // Set errors if there are any
    // If there are no errors, call onSubmit(values)
  }

  // 4. Create resetForm - resets form to initial values
  function resetForm() {}

  // 5. Return everything needed by the component
}

export default useForm;