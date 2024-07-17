import React from "react";
import { Link, useNavigate } from "react-router-dom";

// interface ContactInfoProps {
//   name: string;
//   email: string;
//   phone: string;
//   dob: string;
//   gender: string;
// }



function Mypage() {  

  const navigate = useNavigate();

  const handleButtonClick1 = () => {
    navigate('/Mypage/Infochange');
  };
  
  const handleButtonClick2 = () => {
    navigate('/Dash');
  };

    return (
      <div className="bg-neutral-100 w-full">
        {/* 프로필 */}
        <div className="text-center p-4 border-b-2 border-gray-300">
          <img
            className="mx-auto w-24 h-24 rounded-full"
            src="https://via.placeholder.com/150"
            alt="Profile"
          />
          {/* <button className="absolute bottom- right- p-1 bg-gray-200 rounded-full">ㅇ</button> */}
          <h2 className="mt-4 text-xl font-semibold">홍길동</h2>
        </div>

        <div className="flex">
          <div className="flex-1 p-10">
            {/* 개인 식별 및 연락정보 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">       
              <div className="p-4 border border-gray-300 shadow-sm bg-white ">
                <div className="text-lg font-semibold mb-2">
                  <div className='flex items-center border-b pb-2'>
                    <p className='flex-1'>개인 식별 및 연락 정보</p>
                    <button 
                      className='border border-gray-300 px-1'
                      onClick={handleButtonClick1}
                    >+</button>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span>이름</span>
                    <span>이름</span>
                  </div>
                  <div className="flex justify-between">
                    <span>이메일</span>
                    <span>이메일</span>
                  </div>
                  <div className="flex justify-between">
                    <span>휴대폰 번호</span>
                    <span>010-2232-2123</span>
                  </div>
                  <div className="flex justify-between">
                    <span>생년월일</span>
                    <span>2023년1월1일</span>
                  </div>
                  <div className="flex justify-between">
                    <span>성별</span>
                    <span>남성</span>
                  </div>
                </div>
              </div>
              {/* 건강 및 신체 정보 */}
              <div className="p-4 border border-gray-300 shadow-sm bg-white h-auto">
                <div className="text-lg font-semibold mb-2">
                  <div className='flex items-center border-b pb-2'>
                    <p className='flex-1'>건강 및 신체 정보</p>
                    <button 
                      className='ml-20 border border-gray-300 px-1 py-0.1'
                      onClick={handleButtonClick2}
                      >+</button>
                  </div>
                  <p className='pt-2'>손가락 움직임 평가</p>
                  <p>손가락 관절 가동 범위</p>
                  <p>손가락 정밀 작업 능력</p>
                  <p>손 장시간 상요 지구력 평가</p>
                  <p>손목 안정성 테스트</p>
                </div>
              </div>
              {/* 계정 관리 */}
              <div className="p-4 border border-gray-300 shadow-sm bg-white h-auto">
                <div className="text-lg font-semibold mb-2">
                  <div className='flex items-center border-b pb-2'>
                    <p className='flex-1'>계정 관리</p>
                  </div>
                  <Link to = ''><p className='pt-2'>이메일 변경</p></Link>
                  <Link to = '/Mypage/AccountMan'><p>비밀번호 변경</p></Link>
                  <Link to = ''><p>질문 및 답변 설정</p></Link>
                </div>
              </div>
              {/* 안전 및 보안 */}
              <div className="p-4 border border-gray-300 shadow-sm bg-white h-auto">
                <div className="text-lg font-semibold mb-2">
                  <div className='flex items-center border-b pb-2'>
                    <p className='flex-1'>안전 및 보안</p>
                  </div>
                  <Link to = ''><p className='pt-2'>로그아웃</p></Link>
                  <Link to = ''><p>계정 삭제</p></Link>
                </div>
              </div>
              {/* 고객 지원 */}
              <div className="p-4 border border-gray-300 shadow-sm bg-white h-auto">
                <div className="text-lg font-semibold mb-2">
                  <div className='flex items-center border-b pb-2'>
                    <p className='flex-1'>고객지원</p>
                  </div>
                  <Link to = '/Customer/Ask'><p className='pt-2'>문의하기</p></Link>
                  <Link to = '/Customer/Faq'><p>자주 듣는 질문(FAQ)</p></Link>
                </div>
              </div>
              {/* 추가 서비스 */}
              <div className="p-4 border border-gray-300 shadow-sm bg-white h-auto">
                <div className="text-lg font-semibold mb-2">
                  <div className='flex items-center border-b pb-2'>
                    <p className='flex-1'>추가 서비스</p>
                  </div>
                  <p className='pt-2'>다른 서비스 및 홍보 OR 준비중입니다.</p>
                </div>
              </div>

            </div>
          </div>
        </div>


      </div>
    )
}

export default Mypage