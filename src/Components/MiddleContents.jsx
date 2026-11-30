function MiddleContents({text,heading,style,banner}) {

   if(banner){
    console.log("it's product");
   }else if(banner == false){
    console.log("it's home.html");
   }

   let lists=["banner","flower","table"]
   
   for (let index = 0;index < lists.length;index++) {
    console.log(index,lists[index]);
    
   }




    return ( 
        <div className={style}>
            <h1 class="font-bold text-center text-[35px]">{heading}</h1>
            
            {!banner && <p>{text}</p>}
          </div>
     );
}

export default MiddleContents;