import { useState } from "react";
import axios from 'axios';
import Modal from './Modal';
import Maincontent from "../maincontents";
import { Link, useNavigate } from "react-router-dom";
import { Result } from "postcss";


const Id: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);

  const [phoneNumber, setPhoneNumber] = useState("");
  
  const [userId, setUserId] = useState(""); // 받아온 아이디를 저장하는 state

  const [Phone, setPhone] = useState(""); 
  const savePhone = (event) => {
    setPhone(event.target.value);
    // console.log(event.target.value);
  };

  const [isphoneCheck, setisphoneCheck] = useState(false);
  
  const [frontphone, setfrontphone] = useState("010");
  const selectList = ["010", "011", "031", "02", "070"];
  const handleSelect = (e) => {
    setfrontphone(e.target.value);
  }


  const findId = (event) => {
    console.log("Sending to: ", import.meta.env.VITE_API_URL)
    event.preventDefault();
    const phoneNumber = frontphone + Phone;
    console.log(phoneNumber, "|", typeof(phoneNumber));

    axios.post(`${import.meta.env.VITE_API_URL}api/find/id/${phoneNumber}`, { phone: phoneNumber })
      .then(response => {
        console.log(response);
        if (response.status === 200) {
          alert("확인되었습니다.");
          setisphoneCheck(true);
          setUserId(response.data.id); // 백엔드가 반환하는 아이디를 state에 저장
          navigate("/Id2", { state: { userId: `${response.data.id}` } }); // 상태와 함께 페이지 이동
        } 
        else {
          alert("휴대폰 번호가 확인되지 않습니다.");
        }
      })
      .catch(error => {
        console.log(error);
        alert("휴대폰 번호가 확인되지 않습니다.");
      });
  }
  


  return (
    <div className="w-screen">
        <Maincontent/>
        <Modal isOpen={isOpen}>
            <div className="inline-block float-right">
              <div className="inline-block w-6 h-6 bg-black rounded-full"></div>
              <div className="inline-block w-6 h-6 ml-2 bg-white border border-black rounded-full"></div>
            </div>
            <div className="text-3xl border-b-black border-b-2">아이디 찾기</div>
            <p className="mt-4 text-xl">정보 입력</p>
            <p className="mt-1 mb-10">계정에서 사용하는 휴대폰 번호를 입력해주세요</p>
            <form id="searchId" method="get">
              <p className="my-1">휴대폰 번호 <span className="text-red-500">*</span></p>
              <div className="w-full flex justify-between *:h-8 *:border *:rounded-md mb-3 " >
                <select className=" px-2" name="phoneNumber" id="searchId" value={frontphone} onChange={handleSelect} >
                  {selectList.map((item) => (
                    <option value={item} key={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <input type="text" placeholder="- 없이 입력해주세요." className="pl-2 mx-2 flex-grow" minLength={8} maxLength={8} value={Phone} onChange={savePhone} />
                <button 
                  className="px-4 bg-black text-white"
                  onClick={findId}
                >인증번호 발송</button>
              </div>
              <p className="my-1">인증 번호 <span className="text-red-500">*</span></p>
              <div className="w-full flex justify-between *:h-8 *:border *:rounded-md mb-3">
                <input type="number" placeholder="인증번호를 입력해주세요 (4자리)." className="pl-2 flex-grow " />
                <button className="px-4 bg-black text-white ml-2">인증번호 확인</button>
              </div>
              <div className="flex justify-center rounded-md items-center mt-24 mb-32">
                {isphoneCheck? <Link to="/Id2" className="w-1/3 h-12 bg-black text-white text-center content-center">확인</Link> : <div className="w-1/3 h-12 bg-slate-400 text-white text-center content-center">확인</div>}
              </div>
            </form>
        </Modal>
    </div>
  );
};

export default Id;