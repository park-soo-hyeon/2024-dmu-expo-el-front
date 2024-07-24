import React, { useState } from 'react';

interface StepOneProps {
  onNext: (data: any) => void;
}

const StepOne: React.FC<StepOneProps> = ({ onNext }) => {
  const [allAgree, setAllAgree] = useState(false);
  const [termsAgree, setTermsAgree] = useState(false);
  const [privacyAgree, setPrivacyAgree] = useState(false);

  const handleAllAgreeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    setAllAgree(isChecked);
    setTermsAgree(isChecked);
    setPrivacyAgree(isChecked);
  };

  const handleTermsAgreeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    setTermsAgree(isChecked);
    if (!isChecked) {
      setAllAgree(false);
    } else {
      setAllAgree(privacyAgree);
    }
  };

  const handlePrivacyAgreeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    setPrivacyAgree(isChecked);
    if (!isChecked) {
      setAllAgree(false);
    } else {
      setAllAgree(termsAgree);
    }
  };

  const canProceed = allAgree || (termsAgree && privacyAgree);

  const handleNext = () => {
    if (canProceed) {
      onNext({});
    }
  };

  return (
    <div>
      <h3 className="text-xl mb-2">약관 동의</h3>
      <p className="mb-4">회원가입에 필요한 약관에 동의해주세요.</p>
      <p className="mb-4 text-sm">
        서비스 이용을 위해 필수적으로 동의해야 하는 이용약관과 개인정보 수집 및 이용에 대한 내용입니다.
      </p>
      <div className="mb-4">
        <label className="inline-flex items-center">
          <input type="checkbox" className="form-checkbox" checked={allAgree} onChange={handleAllAgreeChange} />
          <span className="ml-2 underline">이용약관과 개인정보 수집 및 이용에 모두 동의합니다.</span>
        </label>
      </div>
      <div className="mb-4">
        <h4 className="text-lg mb-2">이용약관 동의</h4>
        <p className="text-sm text-gray-600 mb-2 p-2 border">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
          Aenean commodo ligula eget dolor. Aenean massa.
          Cum sociis natoque penatibus et magnis dis parturient montes,
          nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu
          , pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.
        </p>
        <label className="inline-flex items-center">
          <input type="checkbox" className="form-checkbox" checked={termsAgree} onChange={handleTermsAgreeChange} />
          <span className="ml-2 text-sm">동의합니다.</span>
        </label>
      </div>
      <div className="mb-4">
        <h4 className="text-lg mb-2">개인정보 수집 및 이용 동의</h4>
        <p className="text-sm text-gray-600 mb-2 p-2 border">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit.
          Aenean commodo ligula eget dolor. Aenean massa.
          Cum sociis natoque penatibus et magnis dis parturient montes,
          nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem.
          Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu.
        </p>
        <label className="inline-flex items-center">
          <input type="checkbox" className="form-checkbox" checked={privacyAgree} onChange={handlePrivacyAgreeChange} />
          <span className="ml-2 text-sm">동의합니다.</span>
        </label>
      </div>
      <button 
        onClick={handleNext} 
        className={`w-full py-2 rounded mt-4 ${canProceed ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-400 text-gray-700 cursor-not-allowed'}`}
        disabled={!canProceed}
      >
        다음
      </button>
    </div>
  );
};

export default StepOne;
