import logo from "../assets/Images/school.jpeg"
function MainContents() {
    return ( 
        <div class="bg-white text-black mt-[20px] flex flex-col items-center pr-40 text-[15px] space-y-8">
                <img src={logo} class="w-35 h-35"/>
        <h1 class="font-bold text-[35px]">WHO WE ARE</h1>
        <p>Inspired by technology, a growing technological landscape 
            and emerging technological knowledge, we are a subsidiary 
            of a group of companies with over 65 years of business 
            investment & development qualifications. nTech Solutions 
            is comprised of a group of IT professionals seeking to 
            improve our clients knowledge base to the possibilities our 
            services have to offer.</p>
        </div>
     );
}

export default MainContents;