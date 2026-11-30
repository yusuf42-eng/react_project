import FoosterImg from "../Components/FoosterImg";
import MainContents from "../Components/MainContents";
import MiddleContents from "../Components/MiddleContents";
import SideContents from "../Components/SideContents";

function Home() {
 let features=[
  {missionText:"nTech Solutions is soon to become the lead provider of ERP \
              Enterprise Resource Planning, cloud technologies and \
              professional consulting services in Saudi Arabia, and \
              the surrounding market",
    missionClass:"bg-[#2b2e36] text-white justify-center p-30 text-[25px]",
    missionHeading:"Mission"
  },
  {whatText:"Wears are the ethereal and ever expanding information and \
                communications technologies. We provide products and services that aid in the management and operations of successful business. Our services provide technological \
                innovations that aid with product planning, cost and development Manufacturing or service delivery, Marketing and sales, Inventory management, Shipping and payment.",
    whatClass:"bg-[#2b2e36] text-white justify-center p-40",
    whatHeading:"WHAT WE SELL"
  }
 ]

    return ( 
      
      <>
       <div class="grid grid-flow-col grid-cols-2 gap-2">
       <SideContents />
       <MainContents/>
       </div>
       <MiddleContents text={features[0].missionText} heading={features[0].missionHeading} style={features[0].missionClass} banner={false} />
       <FoosterImg />
       <MiddleContents text={features[1].whatText} heading={features[1].whatHeading} style={features[1].whatClass} banner={false} />
      </> 
       
     );
}

export default Home;
