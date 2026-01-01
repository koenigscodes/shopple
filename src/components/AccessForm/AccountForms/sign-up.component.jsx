import { useState } from "react";

import { createUserDoc } from "../../../firebase-utils/firestore";

import FormInput from "../../Authentication/FormInput/FormInput.component";
import Button from "../../Button/button.component";

import { signUpUserWithEmail, signInWithGoogleRedirect } from "../../../firebase-utils/auth";

const defaultFormFields = {
  displayName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const SignUp = () => {
  const [formFields, setFormFields] = useState(defaultFormFields);
  const { displayName, email, password, confirmPassword, } = formFields;

  const resetFormFields = () => {
    setFormFields(defaultFormFields);
  }

  const logGoogleUser = async () => {
    const {user} = await signInWithGoogleRedirect();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const { user } = await signUpUserWithEmail(
        email, 
        password
      );

      await createUserDoc(user, {displayName, email});
      resetFormFields();
      console.log("resistered", user);
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        alert('Cannot create user, email already in use');
      } else if (error.code === 'auth/network-request-failed') {
        alert('could not create user, check network connection and try again')
      } else {
        console.log('user creation failed', error);
      }
    }
  };

  const handleChange = (e) => {
    const { name, value} = e.target;

    setFormFields({ ...formFields, [name]:value })
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <FormInput
          label="Display Name"
          type="text" 
          required 
          onChange={handleChange} 
          name="displayName"
          value={displayName}  
       />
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
        <FormInput
          label="Confirm Password"
          type="password" 
          required 
          onChange={handleChange} 
          name="confirmPassword"
          value={confirmPassword}  
        />
        <div className="flex justify-center space-x-2">
          <Button 
            buttonText={'Sign up with Email'}
            type={"submit"}
            className={"bg-blue-600 block mx-auto w-full text-xs font-semibold p-2 text-white rounded cursor-pointer"}
          />
          <span className="flex items-center ml-1 font-semibold text-white">or</span>
          <Button 
            onClick={() => logGoogleUser()}
            buttonText={'Sign In with Google'}
            type={"button"}
            className={"bg-blue-600 block mx-auto w-full text-xs font-semibold p-2 text-white rounded cursor-pointer"}
          />
        </div>
      </form>
    </>
  )
}

export default SignUp;