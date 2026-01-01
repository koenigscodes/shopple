import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { signInUserWithEmail } from "../../../firebase-utils/auth";

import { UserContext } from "../../../contexts/user.context";

import FormInput from "../../Authentication/FormInput/FormInput.component";
import Button from "../../Button/button.component";

const defaultFormFields = {
  email: '',
  password: '',
}

const SignIn = () => {
  const { setCurrentUser } = useContext(UserContext);
  
  const [formFields, setFormFields] = useState(defaultFormFields);
  const { email, password } = formFields;

  const navigate = useNavigate();

  const resetFormFields = () => {
    setFormFields(defaultFormFields);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { user } = await signInUserWithEmail(
        email, 
        password
      );
      setCurrentUser(user);
      navigate('/products');

      resetFormFields();
    } catch (error) {
      switch (error.code) {
        case 'auth/invalid-credential':
          alert('Wrong email or password, check email and password and try again!');
          break;
        default:
          console.log(error);    
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormFields({ ...formFields, [name]:value });
  };

  return (
    <>
    <form onSubmit={handleSubmit}>
      <FormInput
        label="Email"
        type="email" 
        required 
        onChange={handleChange} 
        name="email"
        value={email}  
      />
      <FormInput
        label="Password"
        type="password" 
        required 
        onChange={handleChange} 
        name="password"
        value={password}  
      />
      <div className="flex space-x-1.5">
        <Button 
          type={"submit"}
          buttonText={'Login'}
          className={"bg-blue-600 block mx-auto min-w-10 w-1/3 py-2 text-white rounded cursor-pointer"}
        />
      </div>
    </form>
    </>
  )
  
};

export default SignIn;
