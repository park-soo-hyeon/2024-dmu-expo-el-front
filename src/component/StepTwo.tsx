import React from 'react';

interface StepTwoProps {
  onNext: () => void;
  onBack: () => void;
}

const StepTwo: React.FC<StepTwoProps> = ({ onNext, onBack }) => {
  return (
    <div className='mt-8'>
      <form>
        <div className="mb-3">
          <label className="block text-sm mb-1">이메일<span className='text-red-500'>*</span></label>
          <input type="email" className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="이메일을 입력해주세요. (예: example@example.com)"/>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">비밀번호<span className='text-red-500'>*</span></label>
          <input type="password" className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="비밀번호를 입력해주세요." />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">비밀번호 확인<span className='text-red-500'>*</span></label>
          <input type="password" className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="확인을 위하여 위와 동일하게 입력해주세요." />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">회원명<span className='text-red-500'>*</span></label>
          <input type="text" className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="한글/영문으로 입력해주세요." />
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">생년월일<span className='text-red-500'>*</span></label>
          <input type="text" className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="생년월일을 입력해주세요. (예: 19980528)" />
        </div>
        <div className="mb-3">
          <label className="block mb-1 text-sm">성별<span className='text-red-500'>*</span></label>
          <div>
            <label className="inline-flex items-center mr-2">
              <input type="radio" name="gender" className="form-radio" value="male" />
              <span className="ml-1 text-xs">남성</span>
            </label>
            <label className="inline-flex items-center">
              <input type="radio" name="gender" className="form-radio" value="female" />
              <span className="ml-1 text-xs">여성</span>
            </label>
          </div>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">휴대폰 번호<span className='text-red-500'>*</span></label>
          <div className="flex">
            <select className="w-1/4 px-2 py-1 border rounded-l text-xs bg-white">
              <option>010</option>
              <option>011</option>
              <option>016</option>
              <option>017</option>
              <option>018</option>
              <option>019</option>
            </select>
            <input type="text" className="w-3/4 px-2 py-1 border-t border-b border-r rounded-r text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="'-'없이 입력해주세요." />
          </div>
        </div>
        <div className="mb-3">
          <button type="button" className="w-full bg-black text-white py-1 rounded text-xs hover:bg-gray-800">인증번호 발송</button>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">인증번호<span className='text-red-500'>*</span></label>
          <input type="text" className="w-full px-2 py-1 border rounded text-xs focus:outline-none focus:border-black focus:ring-1 focus:ring-black" placeholder="인증번호를 입력해주세요. (4자리)" />
          <button type="button" className="mt-1 w-full bg-black text-white py-1 rounded text-xs hover:bg-gray-800">인증번호 확인</button>
        </div>
        <div className="flex justify-between">
          <button onClick={onBack} type="button" className="bg-white text-black py-1 px-3 rounded text-xs hover:bg-gray-100 border">이전</button>
          <button onClick={onNext} type="button" className="bg-black text-white py-1 px-3 rounded text-xs hover:bg-gray-800">가입완료</button>
        </div>
      </form>
    </div>
  );
};

export default StepTwo;
