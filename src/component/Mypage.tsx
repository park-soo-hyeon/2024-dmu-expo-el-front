import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BodySet from "./dashBoard/components/BodySet";

function Mypage() {
  const navigate = useNavigate();
  const [isBodySetVisible, setIsBodySetVisible] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);
  const sessionUserInfo = window.sessionStorage

  useEffect(() => {
    fetchUserInfo(sessionUserInfo.getItem("userId"))
  },[])

  const handleButtonClick1 = () => {
    navigate('/Mypage/Infochange');
  };


  const fetchUserInfo = async (memberId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/${memberId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      data.phone = data?.phone.replace(/^(\d{2,3})(\d{3,4})(\d{4})$/, `$1-$2-$3`)
      setUserInfo(data);
      console.log("User Info:", data);
    } catch (error) {
      console.error("Error fetching user info:", error);
      alert("회원 정보를 가져오는 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className="bg-neutral-100 w-full ">
      {/* 프로필 */}
      <div className=" w-[1360px] h-auto text-center p-4 border-b-2 border-gray-300 m-auto">
        <div className="mx-auto relative h-48 w-48">
          <img
            className=" w-full h-w-full rounded-full border border-gray-300"
            src="../src/assets/image/human.png"
            alt="Profile"
          />
          <Link to="/Mypage/Infochange">
            <img
              className="absolute w-10 h-10 bottom-0 right-0 p-2 border border-gray-300 bg-gray-300 rounded-full"
              src="../src/assets/image/option.png"
              alt="option"
            />
          </Link>
        </div>
          <h2 className="mt-4 text-xl font-semibold">{userInfo?.name}</h2>
      </div>

      <div className="flex flex-wrap w-[1360px] justify-between mt-8 mb-24 box-content m-auto">
        {/* 개인 식별 및 연락정보 */}
        <div className="w-390p mb-12">
          <div className="p-4 border border-gray-300 shadow-sm bg-white h-[230px]">
            <div className="text-lg font-semibold mb-2 ">
              <div className='flex items-center border-b pb-2'>
                <p className='flex-1'>개인 식별 및 연락 정보</p>
                <button
                  className='border border-gray-300 w-8 h-8' 
                  onClick={handleButtonClick1}
                >+</button>
              </div>
              <div className="flex justify-between mt-2">
                <span>이름</span>
                <span>{userInfo?.name}</span>
              </div>
              <div className="flex justify-between">
                <span>이메일</span>
                <span>{userInfo?.email}</span>
              </div>
              <div className="flex justify-between">
                <span>휴대폰 번호</span>
                <span>{userInfo?.phone}</span>
              </div>
              <div className="flex justify-between">
                <span>생년월일</span>
                <span>{userInfo?.birth}</span>
              </div>
              <div className="flex justify-between">
                <span>성별</span>
                <span>{userInfo?.sex == 1 ? "남자" : "여자"}</span>
              </div>
            </div>
          </div>
        </div>
        {/* 건강 및 신체 정보 */}
        <div className="w-390p mb-12">
          <div className="p-4 border border-gray-300 shadow-sm bg-white h-[230px]">
            <div className="text-lg font-semibold mb-2">
              <div className='flex items-center border-b pb-2'>
                <p className='flex-1'>건강 및 신체 정보</p>
                <div className='ml-20 border border-gray-300 w-8 h-8 flex justify-center items-center'>
                  <Link className="text-center" to='/Dash'><span className="text-center">+</span></Link>
                </div>
              </div>
              <div className=""> {/* 여백 추가 */}
                    <BodySet memberId={userInfo?.memberId} userName={userInfo?.name} test={false} />
              </div>
            </div>
          </div>
        </div>
        {/* 계정 관리 */}
        <div className="w-390p mb-12">
          <div className="p-4 border border-gray-300 shadow-sm bg-white h-[230px]">
            <div className="text-lg font-semibold mb-2">
              <div className='flex items-center border-b pb-2'>
                <p className='flex-1'>계정 관리</p>
              </div>
              <Link to='/Mypage/AccountMan'><p>비밀번호 변경</p></Link>
              <Link to=''><p>질문 및 답변 설정</p></Link>
            </div>
          </div>
        </div>
        {/* 안전 및 보안 */}
        <div className="w-390p mb-12">
          <div className="p-4 border border-gray-300 shadow-sm bg-white h-[230px]">
            <div className="text-lg font-semibold mb-2">
              <div className='flex items-center border-b pb-2'>
                <p className='flex-1'>안전 및 보안</p>
              </div>
              <Link to=''><p className='pt-2'>로그아웃</p></Link>
              <Link to=''><p>계정 삭제</p></Link>
            </div>
          </div>
        </div>
        {/* 고객 지원 */}
        <div className="w-390p mb-12">
          <div className="p-4 border border-gray-300 shadow-sm bg-white h-[230px]">
            <div className="text-lg font-semibold mb-2">
              <div className='flex items-center border-b pb-2'>
                <p className='flex-1'>고객지원</p>
              </div>
              <Link to='/Customer/Ask'><p className='pt-2'>문의하기</p></Link>
              <Link to='/Customer/Faq'><p>자주 듣는 질문(FAQ)</p></Link>
            </div>
          </div>
        </div>
        {/* 추가 서비스 */}
        <div className="w-390p mb-12">
          <div className="p-4 border border-gray-300 shadow-sm bg-white h-[230px]">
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
  )
}

export default Mypage;
