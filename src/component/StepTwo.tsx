import React, { useState } from 'react';

interface StepTwoProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

const StepTwo: React.FC<StepTwoProps> = ({ onNext, onBack }) => {
  const [formData, setFormData] = useState({
    memberId: '',
    name: '',
    password: '',
    confirmPassword: '',
    phone: '',
    email: '',
    birth: '',
    sex: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };

  const handleNext = () => {
    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      return;
    }
    onNext(formData);
  };

  return (
    <div className='mt-8'>
      <form>
        <div className="mb-3">
          <label className="block text-sm mb-1">아이디<span className='text-red-500'>*</span></label>
          <input type="text" name="memberId" value={formData.memberId} onChange={handleChange} className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="아이디를 입력해주세요." />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">이메일<span className='text-red-500'>*</span></label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="이메일을 입력해주세요. (예: example@example.com)"/>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">비밀번호<span className='text-red-500'>*</span></label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="비밀번호를 입력해주세요." />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">비밀번호 확인<span className='text-red-500'>*</span></label>
          <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="확인을 위하여 위와 동일하게 입력해주세요." />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">회원명<span className='text-red-500'>*</span></label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="한글/영문으로 입력해주세요." />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">생년월일<span className='text-red-500'>*</span></label>
          <input type="text" name="birth" value={formData.birth} onChange={handleChange} className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="생년월일을 입력해주세요. (예: 19980528)" />
        </div>
        <div className="mb-3">
          <label className="block mb-1 text-sm">성별<span className='text-red-500'>*</span></label>
          <div>
            <label className="inline-flex items-center mr-2">
              <input type="radio" name="sex" value="1" checked={formData.sex === '1'} onChange={handleChange} className="form-radio" />
              <span className="ml-1 text-xs">남성</span>
            </label>
            <label className="inline-flex items-center">
              <input type="radio" name="sex" value="2" checked={formData.sex === '2'} onChange={handleChange} className="form-radio" />
              <span className="ml-1 text-xs">여성</span>
            </label>
          </div>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">휴대폰 번호<span className='text-red-500'>*</span></label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="'-'없이 입력해주세요." />
        </div>
        <div className="flex justify-between">
          <button onClick={onBack} type="button" className="bg-white text-black py-1 px-3 rounded text-xs hover:bg-gray-100 border">이전</button>
          <button onClick={handleNext} type="button" className="bg-black text-white py-1 px-3 rounded text-xs hover:bg-gray-800">다음</button>
        </div>
      </form>
    </div>
  );
};

export default StepTwo;
