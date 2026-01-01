
const FormInput = ({label, ...otherprops}) => {
  return (
    <>
      <div className="space-y-1 text-white">
        <label className="block font-semibold" >{label}</label>
        <input 
          {...otherprops} 
          className="border w-full p-2 rounded mb-2"
        />
      </div>
    </>
  );
};

export default FormInput;