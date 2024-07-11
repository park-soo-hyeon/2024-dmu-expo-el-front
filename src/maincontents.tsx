

function Maincontent() {

    return (
        <div className="w-full min-w-[800px] min-h-[600px] h-[calc(100vh-100px)] 
        bg-[url('/src/assets/sampleMain1.jpg')] bg-cover p-4 box-border flex flex-col items-center relative font-customFont">
            <dl className="absolute top-1/2 left-20">
                <dt className="text-white text-5xl font-customFont-bold">컴퓨터 비전 AI를 활용한 손 재활 치료</dt>
                <dt className="text-white">효과적인 재활을 위한 창의적인 솔루션</dt>
            </dl>
        </div>
    )
}  
export default Maincontent
