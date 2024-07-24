import React from "react";

function Introduction() {

  return (
    <div className="w-full h-screen relative overflow-x-hidden">
        <section className="w-full h-full bg-Introduction bg-no-repeat bg-cover bg-center relative z-0 overflow-x-hidden">
            <div className="relative z-10 flex flex-col justify-center h-full pl-10 text-white pl-28">
                <span className="font-customFont font-bold text-5xl">컴퓨터 비전 AI를 활용한 손 재활 치료</span><br/>
                <span className="font-customFont text-2xl mt-4">효과적인 재활을 위한 창의적인 솔루션</span>
            </div>
            <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            <div className="absolute bottom-10 w-full flex justify-center">
                <img src="src\assets\image\arrow.png" className="w-10 h-10 "/>
            </div>
        </section>
        <section className="w-full h-full bg-gray1">
            <div className="text-center pt-24 flex flex-col">
                <span className="font-customFont mb-2">ABOUT NAME</span><br/>
                <span className="font-customFont text-3xl">저희 OOO는 립모션 기술을 활용한 게임을 통해 환자들의 손 재활을 지원하여,</span><br/>
                <span className="font-customFont text-3xl">더욱 빠르고 즐거운 회복을 돕는 것을 목표로 합니다.</span>
            </div>
            <div className="flex justify-center gap-16 m-20">
                <div className="w-650 h-550 bg-black text-white overflow-hidden rounded-3xl bg-cover bg-center" style={{ backgroundImage: `url('src/assets/image/game.png')` }}>
                </div>
                <div className="w-650 h-550 text-black">
                    <h1 className="font-customFont text-2xl mb-6 font-bold">| 게임소개</h1>
                    <span className="font-customFont mb-24"> 'LeafTale'은 Unity로 개발된 2D 롤플레잉 장르의 게임으로,
                        마법 학교에 입학하게 된 주인공 리프(Leaf)의 이야기를 다루고 있습니다.
                        립모션을 인터페이스로 한 게임으로 재활 목적으로 개발된 게임입니다.
                        손바닥보다 작은 립모션 기기만 마련하면 가정에서 손쉽게 재활치료를 진행할 수 있습니다.
                        또한 게임 스토리에 몰입하게 되면서 자발적으로 재활 치료를 할 수 있도록 동기 부여해줍니다.
                    </span>
                    <h1 className="font-customFont text-xl mb-2 mt-8 font-bold">게임방식</h1>
                    <span className="font-customFont"> 게임은 'LeafTale'의 이야기 전개에 따라 차례대로 진행됩니다.
                         스테이지는 총 다섯 개로 '달려라 고양이', '날아라 빗자루', '울려라 오케스트라',
                          (미정), (미정)로 구성되어 있습니다. 다섯 스테이지에서 주인공 리프는 여러 수업을 받으며 각종 사건을 맞닥뜨리게 됩니다.
                           각 스테이지는 2분 내외의 미니 게임 형식으로 립모션을 통한 다양한 손동작을 활용하여 진행하게 됩니다.
                            모든 스테이지를 클리어할 시 엔딩을 볼 수 있도록 구성되어 있으며, 각 스테이지의 미니게임의 점수를 통해 게임의 엔딩이 달라집니다.
                    </span>
                </div>
            </div>
        </section>
        <section className="w-full h-full bg-gray1">
            <div className="flex justify-center pt-24">
                <div className="max-w-screen-xl text-black">
                    <h1 className="font-customFont text-2xl mb-6 font-bold">| 스테이지 소개</h1>
                    <span className="font-customFont"> 
                        다섯 개로 구성된 스테이지에서는 각각 다른 장르의 미니게임을 즐길 수 있습니다. 
                    </span>
                    <div className="font-customFont flex mt-8">
                        <div className="w-64 h-40 bg-black text-white overflow-hidden rounded-3xl bg-cover bg-center mr-6" style={{ backgroundImage: `url('image.png')` }}></div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold mb-2">달려라 고양이</h2>
                            <p>'달려라 고양이'에서는 리프가 고양이로 변신하게 되면서 실수로 잃어버린 마법봉을 찾으러 여정을 떠나게 됩니다. 게임의 제한 시간은 2분으로 사용자는 양손을 위아래로 흔들어 고양이를 앞으로 나아가게 할 수 있으며, 시간당 흔드는 횟수에 따라 고양이 이동 속도를 조절할 수 있습니다. 손 박수로 고양이 이동 방향을 바꿀 수 있고 왼손을 뒤집어 고양이를 점프시킬 수 있습니다. 게임을 완료했을 때 남은 시간과 이동하면서 얻은 코인의 개수에 따라 점수가 산정됩니다. 제한 시간 내에 최대한 목적지에 가까이 이동해야 하므로 손 민첩성을 기르는 방향으로 재활을 진행하게 됩니다.</p>
                        </div>
                    </div>
                    <div className="font-customFont flex mt-2">
                        <div className="w-64 h-40 bg-black text-white overflow-hidden rounded-3xl bg-cover bg-center mr-6" style={{ backgroundImage: `url('image.png')` }}></div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold mb-2">날아라 빗자루</h2>
                            <p>'날아라 빗자루'에서는 리프가 야외에서 빗자루 조종 수업을 받게 됩니다. 사용자는 손목을 상하좌우로 기울여 리프를 조종할 수 있습니다. 라이벌이 몰래 날린 적을 피해 주어진 시간 동안 버티면 되는 게임입니다. 적과 충돌하면 제한 시간이 줄어들면서 잠깐 움직일 수 없게 됩니다. 중간에 나타나는 아이템을 먹어 제한 시간을 늘릴 수도 있습니다. 최종적으로 리프가 버틴 시간에 따라 점수가 산정됩니다. 손목 가동 범위에 따라 리프의 이동 범위가 결정되기 때문에 손목 가동성을 높이는 방향으로 재활을 진행하게 됩니다.</p>
                        </div>
                    </div>
                    <div className="font-customFont flex mt-2 mb-8">
                        <div className="w-64 h-40 bg-black text-white overflow-hidden rounded-3xl bg-cover bg-center mr-6" style={{ backgroundImage: `url('image.png')` }}></div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold mb-2">울려라 오케스트라</h2>
                            <p>'울려라 오케스트라'에서는 리프가 음악 수업에서 오케스트라 합주 지휘를 맡게 됩니다. 사용자는 음악에 맞추어 양쪽에서 오는 노트를 보면서 알맞은 타이밍에, 노트에 해당하는 손동작을 취해 리프의 지휘를 돕게 됩니다. 여기서 취할 수 있는 손동작은 주먹, 가위, 보자기로 3개의 종류가 있으며, 얼마나 많은 노트를 정확히 맞추냐에 따라 점수가 산정됩니다. 정확한 타이밍에 손가락을 접거나 피면서 정확한 손동작을 취해야 하므로 손가락 운동을 중점으로 재활을 진행하게 됩니다.</p>
                        </div>
                    </div>
                    <span className="font-customFont"> 
                    추후 2개의 새로운 게임이 추가될 예정입니다. 기대해 주세요!
                    </span>
                </div>
            </div>
        </section>




        <section className="w-full h-full bg-gray2">
            <div className="flex justify-center gap-16 pt-44">
                <div className="w-650 h-550 bg-black text-white overflow-hidden rounded-3xl bg-cover bg-center" style={{ backgroundImage: `url('src/assets/image/leapmotion2.jpg')`, backgroundRepeat: 'no-repeat' }}>
                </div>
                <div className="w-650 h-550 text-black">
                    <h1 className="font-customFont text-2xl mb-6">| 립모션이란</h1>
                    <span className="font-customFont"> - 립모션은 Leap Motion 사에서 개발한 제스처 기반 인터페이스 장치로 적외선 카메라를 사용함으로써
                         깊이를 구분하여 사용자의 손바닥과 손가락의 X, Y, Z 축 정보를 알려주는 디바이스입니다. <br/><br/>
                          -립모션은 1/100mm 단위의 미세한 움직임까지 감지하는 장치로 손 관절의 구부림 여부를 인식하는 것을 넘어 손동작을 정확히 인식하여 화면에 사용자의 제스처를 정교하게 재현해 냅니다.
                           또한, 립모션에 손가락으로 화면을 조준함에 따라 손가락 위치를 정확히 인식해 글씨를 쓰거나 그림을 그리는 등 세밀한 작업을 할 수 있습니다.
                            게임, VR/AR, 로봇 원격 제어 등 다양한 분야에서 립모션이 활용되고 있습니다.

                    </span>
                </div>
            </div>
        </section>

        <section className="w-full h-full bg-gray2 py-0">
            <div className="">
                <div className="w-1350 mx-auto font-customFont">
                    <h1 className="text-2xl text-left mb-6">| 재활가능성</h1>
                    <p className="leading-relaxed">
                    기존 수부 재활에 사용되는 장비들은 고가이며 병원에서만 사용할 수 있어 공간 제약의 문제가 발생할 수 있습니다. 이에 따라 치료 접근성이 떨어질 수 있습니다. 또한 치료사 및 재활치료 도우미가 동행해야만 해당 장비를 이용할 수 있습니다. 문제는 재활 치료는 장기간 병원에 내원해야 하면서 진행이 되어야 합니다. 따라서 치료 비용, 병원으로의 이동 시간 등이 환자에게 큰 부담이 될 수 있습니다. [3] 그리고 기존의 단순하고 반복적인 치료 방식은 환자의 동기 부여가 저하될 수 있습니다. 그래서 환자들이 일상생활에서도 지속적으로 재활 치료를 수행할 수 있도록 립모션 기반 게임을 개발하게 되었습니다.
                    </p>
                    <p className="leading-relaxed mt-4">
                    립모션은 손바닥보다 작은 크기로 20~30만 원을 지불하면 반영구적으로 사용할 수 있습니다. 그래서 병원 내원 치료보다 비용 부담이 적고 개인적으로 가정에서 기기를 지참하여 재활치료를 진행할 수 있습니다. 그리고 게임 참여와 과제 지향적 재활치료가 동시에 이루어져 치료에 흥미를 유발해 환자에게 동기 부여가 될 수 있도록 합니다. 결론적으로 치료 접근성을 높이고 자발적으로 치료를 받을 수 있도록 동기 부여를 함으로써 장기간 꾸준한 치료를 받는 데 도움이 되도록 설계되었습니다.
                    </p>
                </div>
            </div>
            <div className="flex justify-center gap-16">
                <div className="w-650 h-550 text-black mt-12 bg-black rounded-3xl" 
                    style={{ backgroundImage: `url('src/assets/image/wireframe1.jpg')`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}>
                </div>
                <div className="w-650 h-550 text-black mt-12 bg-black rounded-3xl" 
                    style={{ backgroundImage: `url('src/assets/image/wireframe2.jpg')`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}>
                </div>
            </div>
        </section>

        <section className="w-full h-screen bg-Intro-BG bg-no-repeat bg-cover flex items-center pl-10 relative">
            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 rotate-180">
            <img src="src/assets/image/arrow.png" alt="Upward Arrow" className="w-10 h-10"/>
            </div>
            <div className="pl-36">
            <h1 className="font-customFont text-white text-8xl font-black">LOGO</h1>
            <p className="font-customFont text-white text-2xl">효과적인 재활을 위한 창의적인 솔루션</p>
            </div>
        </section>



    </div>
  );
}

export default Introduction;
