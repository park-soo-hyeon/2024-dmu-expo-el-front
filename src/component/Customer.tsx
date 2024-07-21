import { Link } from "react-router-dom";


function Customer()
{
    return(
        <div className="bg-neutral-100 w-full">
            <div className="flex">
                <div className="flex-1 p-10">
                    <p className="font-bold text-lg pb-10">공지사항</p>

                    <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols- gap-8 pl-10">       

                        <Link to = ''>
                            <div className="w-[290px] h-[240px] border border-gray-300 shadow-sm bg-white rounded-lg">
                                <div className='items-center font-semibold'>
                                    <img 
                                        src="/src/assets/image/cosam1.jpg" 
                                        alt="이미지"
                                        className="w-full h-[140px] object-cover"
                                    >
                                    </img>
                                    <div className="p-4">
                                        <p className="text-xs text-gray-300 pb-1">2024.07.09</p>
                                        <p className="pb-1.5">서비스 점검 안내</p>
                                        <p className="text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                                            8월 한 달 동안 진행되는 손 재호라 훈련 이벤트에 참여하고 다양한 경품을 받아가세요!
                                        </p>
                                    </div>
                                </div>
                            </div> 
                        </Link>
                        
                        <Link to = ''>
                            <div className="w-[290px] border border-gray-300 shadow-sm bg-white rounded-lg">
                                <div className='items-center font-semibold'>
                                    <img 
                                        src="/src/assets/image/cosam2.jpg" 
                                        alt="이미지"
                                        className="w-full h-[140px] object-cover"
                                    >
                                    </img>
                                    <div className="p-4">
                                        <p className="text-xs text-gray-300 pb-1">2024.06.17</p>
                                        <p className="pb-1.5">신규 업데이트 출시</p>
                                        <p className="text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                                            립모션 게임 플랫폼의 최신 업데이트가 출시되었습니다. 새로운 기능과 개선 사항을 말씀해주세요!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>

                        <Link to = ''>
                            <div className="w-[290px] border border-gray-300 shadow-sm bg-white rounded-lg">
                                <div className='items-center font-semibold'>
                                    <img 
                                        src="/src/assets/image/cosam3.jpg" 
                                        alt="이미지"
                                        className="w-full h-[140px] object-cover"
                                    >
                                    </img>
                                    <div className="p-4">
                                        <p className="text-xs text-gray-300 pb-1">2024.06.25</p>
                                        <p className="pb-1.5">이벤트 안내</p>
                                        <p className="text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                                            8월 한 달 동안 진행되는 손 재활 훈련 이벤트에 참여하고 다양한 경품을 받아가세요!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>

                        <Link to = ''>
                            <div className="w-[290px] border border-gray-300 shadow-sm bg-white rounded-lg">
                                <div className='items-center font-semibold'>
                                    <img 
                                        src="/src/assets/image/cosam4.png" 
                                        alt="이미지"
                                        className="w-full h-[140px] object-cover"
                                    >
                                    </img>
                                    <div className="p-4">
                                        <p className="text-xs text-gray-300 pb-1">2024.07.09</p>
                                        <p className="pb-1.5">개인정보 처리방침 변경</p>
                                        <p className="text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                                            개인정보 처리방침이 변경되었습니다. 변경된 내용을 확인하시고, 서비스 이용에 참고해주시길 바랍니다.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>


                        <Link to = ''>
                            <div className="w-[290px] border border-gray-300 shadow-sm bg-white rounded-lg">
                                <div className='items-center font-semibold'>
                                    <img 
                                        src="/src/assets/image/cosam5.png" 
                                        alt="이미지"
                                        className="w-full h-[140px] object-cover"
                                    >
                                    </img>
                                    <div className="p-4">
                                        <p className="text-xs text-gray-300 pb-1">2024.07.09</p>
                                        <p className="pb-1.5">사용자 설문 조사</p>
                                        <p className="text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                                            서비스 개선을 위해 사용자 설문 조사를 실시합니다. 많은 참여 부탁드립니다.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>

                        <Link to = ''>
                            <div className="w-[290px] border border-gray-300 shadow-sm bg-white rounded-lg">
                                <div className='items-center font-semibold'>
                                    <img 
                                        src="/src/assets/image/cosam6.png" 
                                        alt="이미지"
                                        className="w-full h-[140px] object-cover"
                                    >
                                    </img>
                                    <div className="p-4">
                                        <p className="text-xs text-gray-300 pb-1">2024.07.09</p>
                                        <p className="pb-1.5">신규 기능 추가</p>
                                        <p className="text-xs overflow-hidden text-ellipsis whitespace-nowrap">
                                            립모션을 통한 새로운 손가락 운동 기능이 추가되었습니다. 업데이트를 통해 새로운 기능을 체험해보세요!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Link>

                    </div>

                    
                    
                    
                </div>
            </div>
        </div>
    )
}

export default Customer;