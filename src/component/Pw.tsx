import { useState } from "react";
import Modal from './Modal';
import Maincontent from "../maincontents";
import { Link} from "react-router-dom";
const Pw: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  const [phoneNumber, setPhoneNumber] = useState("");
  const [ Email, setEmail ] = useState("");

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

  const findpwEmail = (event) => {
    event.preventDefault();
    fetch("/api/find/password/{phone}", {
      method: "POST",
      body: JSON.stringify({
        Email : ""
      }),
    })
    .then((response) => {
      if (!response.ok){
        throw new Error("네트워크 응답이 올바르지 않습니다.");
      }
      return console.log(response.json())
    })
    .then(result => {
      if(result.message === 'True'){
        alert("확인되었습니다.")
        setisphoneCheck(true)
      }
      else{
        alert("이메일이 확인되지 않습니다.")
      }
    })
    .catch((error) => console.log(error))
  }

  const findpwPhone = (event) => {
    console.log("Sending to: ", import.meta.env.VITE_API_URL)
    event.preventDefault();
    const phoneNumber = frontphone + Phone;
    console.log(phoneNumber, "|",typeof(phoneNumber));
    fetch(`${import.meta.env.VITE_API_URL}api/find/passward/${phoneNumber}`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ phone: phoneNumber }),
    })
    // .then((response) => {
    //   if (!response.ok){
    //     throw new Error("네트워크 응답이 올바르지 않습니다.");
    //   }
    //   return console.log(response.json())
    // })
    .then(response => {
      if(response.ok === true){
        alert("확인되었습니다.")
        setisphoneCheck(true)
      }
      else{
        alert("휴대폰 번호가 확인되지 않습니다.")
      }
    })
    .catch((error) => console.log(error))
  }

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
                <input type="email" placeholder="이메일을 입력해주세요." className="pl-2 flex-grow " value={Email}/>
                <button className="px-5 bg-black text-white ml-2" onClick={findpwEmail}>중복확인</button>
              </div>  
              <p className="my-1">휴대폰 번호 <span className="text-red-500">*</span></p>
              <div className="w-full flex justify-between *:h-8 *:border *:rounded-md mb-3 " >
              <select className=" px-2" name="phoneNumber" id="searchId" value={frontphone} onChange={handleSelect} >
                  {selectList.map((item) => (
                    <option value={item} key={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <input type="number" placeholder="- 없이 입력해주세요." className="pl-2 mx-2 flex-grow" value={Phone} onChange={savePhone} />
                <button className="px-4 bg-black text-white" onClick={findpwPhone}>인증번호 발송</button>
              </div>
              <p className="my-1">인증 번호 <span className="text-red-500">*</span></p>
              <div className="w-full flex justify-between *:h-8 *:border *:rounded-md mb-3">
                <input type="number" placeholder="인증번호를 입력해주세요 (4자리)." className="pl-2 flex-grow " />
                <button className="px-4 bg-black text-white ml-2">인증번호 확인</button>
              </div>
              <div className="flex justify-center rounded-md items-center mt-24 mb-32">
                {isphoneCheck? <Link to="/Pw2" className="w-1/3 h-12 bg-black text-white text-center content-center" >암호 재설정</Link> : <div className="w-1/3 h-12 bg-slate-400 text-white text-center content-center" >암호 재설정</div>}
              </div>
            </form>
        </Modal>
    </div>
  );
};

export default Pw;