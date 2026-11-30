import logo from "../assets/Images/school.jpeg"
function SideContents() {
    return ( 
        <div class="bg-white text-black mt-[20px] flex flex-col pl-40 items-center text-[15px] space-y-8">
                <img src={logo} class="w-35 h-35"/>
     <h1 class="font-bold text-[35px]">VISION STATEMENT</h1>
     <p>nTech Solutions is taking the lead in Information Technologies currently
         serving the Saudi Arabian market, and soon to encompass the region. With a 
         wide range of information management, cloud interactiveity and storage, 
         as well as a full range of coporate identity skills nTech is at the 
         leading edge of a new technological frontier. We at nTech aid our 
         clients in their vision of achieving their business goals with the 
         help of our cutting edge, customized tech solutions.</p>
        </div>
     );
}

export default SideContents;