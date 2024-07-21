import { useState } from "react";
import Modal from './Modal';
import Maincontent from "../maincontents";
import { Link } from "react-router-dom";
const Pw2: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="w-screen">
        <Maincontent/>
        <Modal isOpen={isOpen}>
            <div className="inline-block float-right ">
              <div className="inline-block w-6 h-6 bg-black rounded-full"></div>
              <div className="inline-block w-6 h-6 ml-2 bg-black border border-black rounded-full"></div>
            </div>
            <div className="text-3xl border-b-black border-b-2">암호 재설정</div>
            <div className="flex justify-center items-center flex-col">
              <div className="w-40 h-40 bg-cover bg-CheckIcon my-10 "></div>
              <div className="text-xl mb-3">암호가 재설정되었습니다!</div>
              <div>비밀번호가 고객님의 메일로 발송되었습니다.</div>
              <div>저희 서비스를 이용해주셔서 감사합니다.</div>
            </div>
            <div className="flex justify-center rounded-md items-center mt-10">
              <Link to="/" className="w-1/3 h-12 bg-black text-white text-center content-center" >완료</Link>
            </div>
        </Modal>
    </div>
  );
};

export default Pw2;