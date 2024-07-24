import { useState } from "react"
import { Link } from "react-router-dom";
import Modal from 'react-modal';


function Customer()
{
    const [IsOpen, setOpen] = useState(false);

    const handleClick = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return(
        <div className="bg-neutral-100 w-full px-10 py-3">
            <div className="flex">
                <div className="flex-1 p-10">
                    <p className="font-bold text-lg">회원정보 변경</p>
                    <p className="pb-[40px]">개인 식별 및 연락 정보를 변경합니다.</p>

                    <div className="w-[90%] h-[400px] p-1">

                        <div>
                            <p className="pb-1 font-bold text-lg">이름</p>
                            <input className="w-full mb-5 p-1 border border-gray-300 rounded-md text-lg bg-#E6E6E6 text-gray-500" type="text" value={"홍길동"} disabled></input>
                        </div>
                        
                        <div>
                            <p className="pb-1 font-bold text-lg">이메일</p>
                            <input className="w-[89%] mb-5 p-1 border border-gray-300 rounded-md text-lg text-gray-500" type="email" placeholder="이메일을 입력해주세요." required></input>
                            <button
                                className="float-right w-[10%] ml-1 bg-black text-white text-md p-1.5 rounded-md"
                            >중복확인</button>
                        </div>

                        <div>
                            <p className="pb-1 font-bold text-lg">휴대폰번호</p>
                            <select className="w-[8%] p-1 mr-1 border border-gray-300 rounded-md text-lg text-gray-500">
                                <option>010</option>
                                <option>110</option>
                                <option>120</option>
                            </select>
                            <input 
                                className="w-[79%] mb-5 p-1 border border-gray-300 rounded-md text-lg text-gray-500" 
                                type="tel" 
                                placeholder="'-' 없이 입력해주세요." 
                                required
                                maxLength={4}
                                minLength={4}
                            ></input>
                            <button
                                className="float-right w-[12%] ml-1 bg-black text-white text-md p-1.5 rounded-md"
                            >인증번호 발송</button>
                        </div>

                        <div>
                            <p className="pb-1 font-bold text-lg">인증번호</p>
                            <input className="w-[87%] mb-5 p-1 border border-gray-300 rounded-md text-lg text-gray-500" type="email" placeholder="인증번호를 입력해주세요. (4자리)" required></input>
                            <button
                                className="float-right w-[12%] ml-1 bg-black text-white text-md p-1.5 rounded-md"
                            >인증번호 확인</button>
                        </div>

                        <div>
                            <p className="pb-1 font-bold text-lg">생년월일</p>
                            <input className="w-full mb-5 p-1 border border-gray-300 rounded-md text-lg bg-#E6E6E6 text-gray-500" type="text" value={"20230101"} disabled></input>
                        </div>

                        <div>
                            <p className="pb-1 font-bold text-lg">성별</p>
                            <label className="mr-2">
                                <input className="mb-5 p-1 border border-gray-300 rounded-md text-lg text-gray-500" type="radio" value={"남성"} name="gender" disabled checked />
                                <span className="ml-1 text-lg">남성</span>
                            </label>
                            
                            <label>
                                <input className="mb-5 p-1 border border-gray-300 rounded-md text-lg text-gray-500" type="radio" value={"여성"} name="gender" disabled />
                                <span className="ml-1 text-lg">여성</span>
                            </label>
                            
                        </div>

                        <div>
                        <div className="float-right">
                            <button
                                className="w-[130px] text-lg p-1 border border-black"
                                onClick={handleClick}
                            >확인
                            </button>

                            <Modal 
                                isOpen={IsOpen}
                                className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                    <div className="bg-gray-200 p-10 shadow-lg rounded-lg w-1/4">
                                        <div className="mb-10 text-lg font-semibold text-gray-700 text-center">수정되었습니다!</div>
                                        <div className="flex justify-center">
                                            <button 
                                                className="bg-black text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-200"
                                                onClick={handleClose}
                                            >
                                                확인
                                            </button>
                                        </div>
                                    </div>
                            </Modal>
                        </div>

                    </div>
                    
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Customer;