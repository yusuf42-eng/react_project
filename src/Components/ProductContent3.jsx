import logo from "../assets/Images/school.jpeg"
function ProductContent3() {
    return ( 
        <div class="space-y-4 mt-15">
            <h1 class="font-bold text-[30] flex justify-center">ICT Equipment</h1>
            <img src={logo} class="w-full h-80"/>
            <ol class="flex flex-row justify-center space-x-4">
                <li>CISCO</li>
                <li>D-LINK</li>
                <li>TP-LINK</li>
                <li>DELL</li>
                <li>3CX</li>
                <li>MICROSOFT</li>
                <li>VM WARE</li>
            </ol>
        </div>
     );
}

export default ProductContent3;