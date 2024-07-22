import { useState } from "react";
import Modal from './Modal';
import Maincontent from "../maincontents";
import { Link} from "react-router-dom";
const Pw: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="w-screen">
        <Maincontent/>
        <Modal isOpen={isOpen}>
            <div className="inline-block float-right">
              <div className="inline-block w-6 h-6 bg-black rounded-full"></div>
              <div className="inline-block w-6 h-6 ml-2 bg-white border border-black rounded-full"></div>
            </div>
            <div className="text-3xl border-b-black border-b-2">비밀번호 재설정</div>
            <p className="mt-4 text-xl">정보 입력</p>
            <p className="mt-1 mb-10">계정에서 사용하는 이메일 주소와 휴대폰 번호를 입력해주세요.</p>
            <form id="searchId" method="get">
              <p className="my-1">이메일<span className="text-red-500">*</span></p>
              <div className="w-full flex justify-between *:h-8 *:border *:rounded-md mb-3">
                <input type="email" placeholder="이메일을 입력해주세요." className="pl-2 flex-grow " />
                <button className="px-5 bg-black text-white ml-2">중복확인</button>
              </div>  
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
                <Link to="/Pw2" className="w-1/3 h-12 bg-black text-white text-center content-center" >암호 재설정</Link>
              </div>
            </form>
        </Modal>
    </div>
  );
};

export default Pw;