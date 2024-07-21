import { useState } from "react";
import Modal from './Modal';
import Maincontent from "../maincontents";
import { Link, useNavigate } from "react-router-dom";
const Id2: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const CloseButton = () => {
    setIsOpen(false)
    navigate("/")
  }

  return (
    <div className="w-screen">
        <Maincontent/>
        <Modal isOpen={isOpen}>
            <div className="inline-block float-right">
              <div className="inline-block w-6 h-6 bg-black rounded-full"></div>
              <div className="inline-block w-6 h-6 ml-2 bg-black border border-black rounded-full"></div>
            </div>
            <div className="text-3xl border-b-black border-b-2">아이디 찾기</div>
            <div className="flex justify-center items-center">
                <div className="w-10 h-10 bg-CheckCircle "></div>
                <div>고객님의 아이디 찾기가 완료되었습니다!</div>
                <div>기입하신 휴대폰 번호 정보와 일치하는 아이디입니다.</div>
            </div>
            <p className="mt-4 text-xl">정보 입력</p>
            <p className="mt-1 mb-10">계정에서 사용하는 휴대폰 번호를 입력해주세요</p>
            <form id="searchId" method="get">
              <p className="my-1">휴대폰 번호 <span className="text-red-500">*</span></p>
              <div className="w-full flex justify-between *:h-8 *:border *:rounded-md mb-3 " >
                <select className=" px-2" name="phoneNumber" id="searchId" >
                  <option value={"010"}>010</option>
                  <option value={"011"}>011</option>
                  <option value={"031"}>031</option>
                  <option value={"02"}>02</option>
                  <option value={"070"}>070</option>
                </select>
                <input type="number" placeholder="- 없이 입력해주세요." className="pl-2 mx-2 flex-grow" />
                <button className="px-4 bg-black text-white">인증번호 발송</button>
              </div>
              <p className="my-1">인증 번호 <span className="text-red-500">*</span></p>
              <div className="w-full flex justify-between *:h-8 *:border *:rounded-md mb-3">
                <input type="number" placeholder="인증번호를 입력해주세요 (4자리)." className="pl-2 flex-grow " />
                <button className="px-4 bg-black text-white ml-2">인증번호 확인</button>
              </div>
              <div className="flex justify-center rounded-md items-center mt-24 mb-32">
                <Link to="/" className="w-1/2 h-12 bg-black text-white text-center content-center" >로그인</Link>
              </div>
            </form>
        </Modal>
    </div>
  );
};

export default Id2;