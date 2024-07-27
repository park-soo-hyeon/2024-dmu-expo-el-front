import React, { useState } from 'react';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';

interface SignUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SignUpModal: React.FC<SignUpModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState({
    memberId: '',
    name: '',
    password: '',
    phone: '',
    email: '',
    birth: '',
    sex: ''
  });

  const handleNext = (stepData: any) => {
    setUserData(prevData => ({ ...prevData, ...stepData }));
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  const handlePost = async () => {
    console.log("Sending request to:", import.meta.env.VITE_API_URL);
    console.log("User Data:", JSON.stringify(userData)); 
    try {
      
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/regi`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      console.log('회원가입 성공:', data);
      onClose();
    } catch (error) {
      console.error('회원가입 실패:', error);
    }
  };

  if (!isOpen) return null;

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <StepOne onNext={handleNext} />;
      case 2:
        return <StepTwo onNext={handleNext} onBack={handleBack} />;
      case 3:
        return <StepThree onClose={handlePost} name={userData.name} />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-8 shadow-lg relative" style={{ width: '630px', height: '800px' }}>
        <div className="absolute top-2 right-4">
          <button className="text-gray-500" onClick={onClose}>X</button>
        </div>
        <div className="absolute top-14 right-14 flex space-x-2">
          {[1, 2, 3].map(step => (
            <div
              key={step}
              className={`w-4 h-4 rounded-full border ${currentStep === step ? 'bg-black border-transparent' : 'bg-white'}`}
            />
          ))}
        </div>
        <div className="absolute top-12 left-0 right-0 mx-auto" style={{ width: '525px' }}>
          <h2 className="text-2xl">회원가입</h2>
          <hr className="mt-2 mb-4" style={{ borderColor: 'black', borderWidth: '1px'}} />
          {renderStep()}
        </div>
      </div>
    </div>
  );
};

export default SignUpModal;
