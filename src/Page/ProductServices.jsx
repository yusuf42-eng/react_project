import FoosterImg from "../Components/FoosterImg";
import FoosterProductContent from "../Components/FoosterProductContent";
import Header from "../Components/Header";
import MainProductContent from "../Components/MainProductContent";
import MiddleContents from "../Components/MiddleContents";
import ProductContent3 from "../Components/ProductContent3";
import ProductContent4 from "../Components/ProductContent4";

function ProductServices() {
    return (  <>

    
    <MiddleContents text="" heading="Products & Sevices" 
    style="bg-[#245a78] text-white p-25 text-[25px]" banner={true} />
    <MainProductContent />
    <ProductContent3 />
    <ProductContent4 />
    <FoosterImg />
    {/* <FoosterProductContent /> */}
    </>);
}

export default ProductServices;