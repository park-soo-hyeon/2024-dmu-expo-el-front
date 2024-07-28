import { useState } from "react";
import Modal from './Modal';
import Maincontent from "../maincontents";
import { Link, useNavigate, useLocation } from "react-router-dom";
const Id2: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const { userId } = location.state || {};
  

  return (
    <div className="w-screen">
        <Maincontent/>
        <Modal isOpen={isOpen}>
            <div className="inline-block float-right">
              <div className="inline-block w-6 h-6 bg-black rounded-full"></div>
              <div className="inline-block w-6 h-6 ml-2 bg-black border border-black rounded-full"></div>
            </div>
            <div className="text-3xl border-b-black border-b-2">아이디 찾기</div>
            <div className="flex justify-center items-center flex-col">
              <div className="w-40 h-40 bg-cover bg-CheckIcon my-10 "></div>
              <div className="text-xl mb-3">고객님의 아이디 찾기가 완료되었습니다!</div>
              <div>기입하신 휴대폰 번호 정보와 일치하는 아이디입니다.</div>
              <div className="border border-black p-11 my-5 w-2/3">
                <div className="flex justify-between mb-5">
                  <span>아이디</span>
                  <span>{userId}</span>
                </div>
                <div className="flex justify-between">
                  <span>가입일</span>
                  <span>2024-07-17</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center rounded-md items-center">
              <Link to="/" className="w-1/3 h-12 bg-black text-white text-center content-center" >로그인</Link>
            </div>
        </Modal>
    </div>
  );
};

export default Id2;