import React from 'react'
import {useNavigate } from "react-router-dom";

interface ModalProps {
    isOpen : boolean;
    children : React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({isOpen , children}) => {
    const navigate = useNavigate();

    if(!isOpen) return null;
    
    return(
        <div className="fixed top-0 left-0 w-full min-w-[400px] h-full min-h-[260px] bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white py-8 px-10 w-2/3 max-w-3xl relative *:font-customFont">
                <span className="absolute top-2 right-3 text-xl cursor-pointer" onClick={() =>navigate("/")}>X</span>
            {children}
            </div>
        </div>
    )
}
export default Modal