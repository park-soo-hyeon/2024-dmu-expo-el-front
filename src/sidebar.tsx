import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BodySet from "./component/dashBoard/components/BodySet";
import SignUpModal from "./component/SignUp";
import BodyDataList from './component/dashBoard/components/BodyDataList';

function Sidebar({ HandleIsUser }) {
  const [isUser, setIsUser] = useState<boolean>(false);
  const [closeAD, setCloseAD] = useState<boolean>(false);
  const [idInput, setIdInput] = useState<string>("");
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
<<<<<<< HEAD
  const {userInfo, fetchUserInfo} = useContext(MyContext);
=======
  const sessionUserInfo = window.sessionStorage
>>>>>>> d76071bf51c4838e7e6cf7fc3cef240827923ce7

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    HandleIsUser(isUser);
  }, [isUser]);

<<<<<<< HEAD
=======
  const fetchUserInfo = async (memberId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/${memberId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      setUserInfo(data);
      console.log("User Info:", data);
    } catch (error) {
      console.error("Error fetching user info:", error);
      alert("회원 정보를 가져오는 중 오류가 발생했습니다.");
    }
  };

>>>>>>> d76071bf51c4838e7e6cf7fc3cef240827923ce7
  const submitMember = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          memberId: idInput,
          password: passwordInput,
        })
      });
      const data = await response.json();
      if (data) {
        setIsUser(data);
        sessionUserInfo.setItem("isUser" , data)
        sessionUserInfo.setItem("userId" , idInput)
        await fetchUserInfo(idInput); // 로그인 성공 후 회원 정보 가져오기
      } else {
        alert("로그인 실패");
      }
    } catch (error) {
      console.error("Error during login:", error);
      alert("로그인 중 오류가 발생했습니다.");
    }
  };
  
  const logoutMember = () => {
      setIsUser(false);
      setUserInfo(null);
      sessionUserInfo.clear()
  }

  useEffect(() => {
    if(sessionUserInfo.getItem("isUser")){
      return(() =>{
        setIsUser(true)
        fetchUserInfo(sessionUserInfo.getItem("userId"))
      })
    }
  },[sessionUserInfo])


  return (
    <section className="w-[300px] min-w-[300px] min-h-[600px] h-auto overflow-hidden bg-side-bar p-4 box-border flex flex-col items-center relative font-customFont">
      <h2 className="w-full mb-4 text-m font-normal text-left font-customFont-bold">
        {isUser ? `환영합니다. ${userInfo?.name}님` : "로그인이 필요합니다."}
      </h2>
      {isUser ? (
        <div className="relative left-[-17px]">
          <div>
            <BodySet memberId={idInput || sessionUserInfo.getItem("userId")} userName={userInfo?.name} />
            <div style={{ display: 'none' }}>
              <BodyDataList memberId={idInput || sessionUserInfo.getItem("userId")} userName={userInfo?.name} />
            </div>
          </div>
          <div className="flex justify-center items-center">
            <div
              onClick={logoutMember}
              className="inline-block bg-Main-page w-9 h-9 cursor-pointer "
            ></div>
            <span
              onClick={logoutMember}
              className="cursor-pointer"
            >
              로그아웃
            </span>
          </div>
        </div>
      ) : (
        <form onSubmit={submitMember} className="w-full space-y-4">
          <div className="flex flex-col space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="id" className="w-1/3 text-s">아이디</label>
              <input
                type="text"
                id="id"
                value={idInput}
                onChange={(e) => setIdInput(e.target.value)}
                className="w-2/3 px-2 py-1 border border-gray-300 rounded-xl"
              />
            </div>
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="w-1/3 text-s">비밀번호</label>
              <input
                type="password"
                id="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-2/3 px-2 py-1 border border-gray-300 rounded-xl"
              />
            </div>
          </div>
          <div className="text-center *:text-sm text-gray-400">
            <Link to="/Id">아이디 찾기</Link>
            <span> | </span>
            <Link to="/Pw">비밀번호 찾기</Link>
            <span> | </span>
            <a onClick={openModal} className="cursor-pointer">가입하기</a>
          </div>
          <button type="submit" className="!mb-[36vh] w-full py-2 bg-black text-white rounded-xl">
            로그인
          </button>
        </form>
      )}
      {closeAD ? null : (
        <div className="w-60 h-60 bg-cover bg-Main-AD cursor-pointer fixed bottom-5">
          <button onClick={() => setCloseAD(true)} className="bg-transparent absolute top-3 right-3">
            X
          </button>
        </div>
      )}
      <SignUpModal isOpen={isModalOpen} onClose={closeModal} />
    </section>
  );
}

export default Sidebar;
