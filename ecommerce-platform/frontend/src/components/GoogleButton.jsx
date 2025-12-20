const GoogleButton = () => {
  const handleGoogleLogin = () => {
    // Redirect browser to our Backend Google endpoint
    window.location.href = "http://localhost:8000/api/v1/auth/google";
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-3 px-4 rounded-lg transition-all duration-200 shadow-sm mt-4"
    >
      <img 
        src="https://www.svgrepo.com/show/475656/google-color.svg" 
        alt="Google" 
        className="w-5 h-5"
      />
      Continue with Google
    </button>
  );
};

export default GoogleButton;