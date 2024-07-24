import React from 'react';

interface StepThreeProps {
  onClose: () => void;
}

const StepThree: React.FC<StepThreeProps> = ({ onClose }) => {
  return (
    <div>
      <img src='src/assets/image/LOGO.png' className='mt-28' alt='logo'></img>
      <h1 className='text-2xl mt-4'>
        환영합니다! <br/> 회원가입이 완료되었습니다.
      </h1>
      <p className='mt-4'>
        모든 회원가입 절차가 완료되었습니다. <br/>
        항상 더 나은 서비스 제공을 위해 노력하겠습니다. 
      </p>
      <div className='flex justify-center mt-16'>
        <button onClick={onClose} className="bg-black text-white py-2 rounded hover:bg-gray-800" style={{ width: '200px' }}>시작하기</button>
      </div>
    </div>
  );
};

export default StepThree;
