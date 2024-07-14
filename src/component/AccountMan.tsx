import { Link } from "react-router-dom";


function Infochange()
{
    return(
        <div className="bg-neutral-100 w-full px-10 py-3">
            <div className="flex">
                <div className="flex-1 p-10">
                    <p className="font-bold text-lg">계정정보 변경</p>
                    <p className="pb-[40px]">비밀번호 및 보안 질문을 변경합니다.</p>

                    <div className="flex items-center justify-center">
                        <Link to='/Mypage/AccountMan'><div className="w-[120px] bg-black text-white text-xs font-bold p-3 text-center">비밀번호 재설정</div></Link>
                        <Link to='/Mypage/AccountMan_q'><div className="w-[120px] bg-white text-black text-xs font-bold p-3 text-center">보안 질문 재설정</div></Link>
                    </div>
                    
                    
                    <div className="w-full h-[400px] bg-white">
                        <div className="p-10">
                            <p className="pb-1 font-bold text-sm">보안질문 1</p>
                            <select className="w-full p-1 mb-5 border border-gray rounded-md text-sm focus:border-black">
                                <option>문의항목</option>
                                <option>문의항목</option>
                                <option>문의항목</option>
                            </select>
                            <p className="pb-1 font-bold text-sm">답변</p>
                            <input className="w-full mb-5 p-1 border border-gray rounded-md text-sm" type="text" placeholder="보안질문 1 - 답변을 입력해주세요."></input>
                            <p className="pb-1 font-bold text-sm">보안질문 2</p>
                            <select className="w-full p-1 mb-5 border border-gray rounded-md text-sm focus:border-black">
                                <option>문의항목</option>
                                <option>문의항목</option>
                                <option>문의항목</option>
                            </select>
                            <p className="pb-1 font-bold text-sm">답변</p>
                            <input className="w-full p-1 mb-7 border border-gray rounded-md text-sm" type="text" placeholder="보안질문 2 - 답변을 입력해주세요."></input>
                            <div className="float-right">
                                <button
                                    type="submit"
                                    className="w-[100px] text-sm p-1 border border-black"
                                >확인
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    
                    
                    
                </div>
            </div>
        </div>
    )
}

export default Infochange;