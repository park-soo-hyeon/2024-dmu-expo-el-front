import { useState } from "react"
import Modal from 'react-modal';


function Ask () {

    const [IsOpen, setOpen] = useState(false);

    const handleClick = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return(
        <div className="bg-neutral-100 w-full">
            <div className="flex">
                <div className="flex-1 p-10 ml-10 px-15">

                    <p className="font-bold text-lg pb-2">문의하기</p>
                    <p className="pb-[40px]">궁금하신 점을 남겨주시면 접수 순서대로 답변 드리겠습니다.</p>

                    <div className="w-[90%] h-[580px] bg-white border shadow-sm">
                        <div className="p-9">
                            <select className="w-[170px] h-10 p-1 border border-black rounded-md mb-2 text-md">
                                <option>문의항목</option>
                                <option>문의항목</option>
                                <option>문의항목</option>
                            </select>
                            <p className="text-sm text-gray-500 mb-4">문의 항목을 설정해주시면 보다 명확한 답변을 드릴 수 있습니다.</p>
                            
                            <p className="mb-1">제목</p>
                            <input type="text" className="w-full h-10 text-lg border border-black rounded-md mb-5 p-1"></input>

                            <p className="mb-1">내용</p>
                            <textarea maxLength={500} className="w-full text-lg h-[200px] border border-black rounded-md mb-14"></textarea>

                            <div className="float-right">
                                <button
                                    type="submit"
                                    className="w-[130px] text-lg p-1 border border-black rounded-md"
                                    onClick={handleClick}
                                >등록</button>
                            </div>

                            <Modal 
                                    isOpen={IsOpen}
                                    className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
                                        <div className="bg-gray-200 p-10 shadow-lg rounded-lg w-1/4">
                                            <div className="mb-10 text-lg font-semibold text-gray-700 text-center">등록되었습니다!</div>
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


    );
};

export default Ask