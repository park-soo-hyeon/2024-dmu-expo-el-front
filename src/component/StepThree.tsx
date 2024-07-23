import React, { useState } from 'react';

interface StepThreeProps {
  onClose: () => void;
}


const StepThree: React.FC<StepThreeProps> = ({ onClose }) => {
    const [name, setName] = useState('홍길동');
    const [serviceName, setServiceName] = useState('$SERVICENAME');

  return (
    <div>
      <img src='src\assets\image\LOGO.png' className='mt-28' alt='logo'></img>
      <h1 className='text-2xl mt-4'>
        환영합니다! <br/> {name}님.
      </h1>
      <h1 className='text-2xl mt-4'>지금 바로 {serviceName}을 해보세요!</h1>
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
