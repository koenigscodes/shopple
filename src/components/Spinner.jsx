const Spinner = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-200">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-500 border-t-black" />
    </div>
  )
};

export default Spinner;