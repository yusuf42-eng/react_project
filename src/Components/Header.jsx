import Logo from "../assets/images/school.jpeg"
import {Link} from 'react-router-dom'
function Header() {

    let navList=["Home","Product & Service","Contact","Service"];

    let lists=navList.map((value,index)=> <li><Link to="/" className={value == "Home" ?"text-amber-300" : "text-black"  }>{value}</Link></li>)


    return ( 
        <div class="bg-[#e4e7eb] text-white w-full h-24 flex items-center sticky top-0 right-0 left-0" >
        <a href="school.jpeg">
            <img src={Logo} class="w-35 h-20 ml-90"/>
            </a>
        <div class="ml-100 space-x-4 font-bold text-[13px]">
             <ol class="flex flex-row items-center  ml-3">
                {lists}
            </ol>
        </div>
    </div>
     );
}

export default Header;