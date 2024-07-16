import { Link } from "react-router-dom";


function Infochange_q()
{
    return(
        <div className="bg-neutral-100 w-full px-10 py-3">
            <div className="flex">
                <div className="flex-1 p-10">
                    <p className="font-bold text-lg">계정정보 변경</p>
                    <p className="pb-[40px]">비밀번호 및 보안 질문을 변경합니다.</p>

                    <div className="flex items-center justify-center">
                        <Link to='/Mypage/AccountMan'><div className="w-[120px] bg-white text-black text-xs font-bold p-3 text-center">비밀번호 재설정</div></Link>
                        <Link to='/Mypage/AccountMan_q'><div className="w-[120px] bg-black text-white text-xs font-bold p-3 text-center">보안 질문 재설정</div></Link>
                    </div>
                    
                    
                    <div className="w-full h-[400px] bg-white">
                        <div className="p-10">
                            <p className="pb-1 font-bold text-sm">이메일</p>
                            <input className="w-full mb-5 p-1 border border-gray rounded-md text-sm text-gray-400" type="text" value={"example@gmail.com"} disabled></input>
                            
                            <p className="pb-1 font-bold text-sm">현재 비밀번호</p>
                            <input className="w-full mb-5 p-1 border border-gray rounded-md text-sm" type="password" placeholder="현재 비밀번호를 입력해주세요."></input>
                            <p className="pb-1 font-bold text-sm">변경할 비밀번호</p>
                            <input className="w-full mb-5 p-1 border border-gray rounded-md text-sm" type="password" placeholder="변경할 비밀번호를 입력해주세요."></input>
                            
                            <p className="pb-1 font-bold text-sm">변경할 비밀번호 확인</p>
                            <input className="w-full mb-7 p-1 border border-gray rounded-md text-sm" type="password" placeholder="확인을 위하여 위와 동일하게 입력해주세요."></input>
                            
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

export default Infochange_q;