import { useState } from "react"
import { Link } from "react-router-dom";
import Modal from 'react-modal';


function AccountMan_q()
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
                    <p className="font-bold text-lg">계정정보 변경</p>
                    <p className="pb-[40px]">비밀번호 및 보안 질문을 변경합니다.</p>

                    <div className="flex items-center justify-center">
                        <Link to='/Mypage/AccountMan'><div className="w-[140px] bg-white text-black text-sm font-bold p-3 text-center mb-5">비밀번호 재설정</div></Link>
                        <Link to='/Mypage/AccountMan_q'><div className="w-[140px] bg-black text-white text-sm font-bold p-3 text-center mb-5">보안 질문 재설정</div></Link>
                    </div>
                    
                    
                    <div className="w-full h-[550px] bg-white">
                        <div className="p-10">
                            <p className="pb-1 font-bold text-lg">보안질문 1</p>
                            <select className="w-full p-1 mb-5 border border-gray rounded-md text-lg focus:border-black">
                                <option>문의항목</option>
                                <option>문의항목</option>
                                <option>문의항목</option>
                            </select>
                            <p className="pb-1 font-bold text-lg">답변</p>
                            <input className="w-full mb-5 p-1 border border-gray rounded-md text-lg" type="text" placeholder="보안질문 1 - 답변을 입력해주세요."></input>
                            <p className="pb-1 font-bold text-lg">보안질문 2</p>
                            <select className="w-full p-1 mb-5 border border-gray rounded-md text-lg focus:border-black">
                                <option>문의항목</option>
                                <option>문의항목</option>
                                <option>문의항목</option>
                            </select>
                            <p className="pb-1 font-bold text-lg">답변</p>
                            <input className="w-full p-1 mb-10 border border-gray rounded-md text-lg" type="text" placeholder="보안질문 2 - 답변을 입력해주세요."></input>
                            
                            <div className="float-right">
                                <button
                                    className="w-[130px] text-lg p-1 mt-10 border border-black"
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

export default AccountMan_q;