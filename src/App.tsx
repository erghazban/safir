function App() {
  return (
    <div className="relative flex items-center justify-center h-screen">
      <video width="100%" autoPlay loop muted className="h-full object-cover">
        <source src="./videos/safir5.mp4" />
      </video>
      <img
        src="./images/Safir.png"
        alt=""
        className="z-20 absolute top-20 left-0 right-0 w-[295px] h-[102px] md:w-[590px] md:h-[204px] mx-auto  "
      />
      {/* دکمه ها  */}
      {/* <div className="md:block hidden bottom-24   items-center justify-center  z-30 absolute color-white text-blue-700 text-2xl border-red-900 border-2 bg-white rounded-full font-bold py-4 px-7 
bg-gradient-to-r from-yellow-600  to-white">
        <button className=" hover:text-red-600 transition duration-300 mr-7">
          پشتیبانی
        </button>
        <button className=" hover:text-red-600 transition duration-300 mr-7">
          نرم افزار آژانس
        </button>
        <button className=" hover:text-red-600 transition duration-300 mr-7">
          پنل مدیریت
        </button>
        <button className=" hover:text-red-600 transition duration-300 mr-7">
          گزارشات
          </button>
          <button className=" hover:text-red-600 transition duration-300 mr-7 ">
          راهنما
          </button>
          </div> */}

      {/* دکه ها ی بالا ولی برای گوشی  */}
      <div className=" z-30 absolute flex items-center justify-center gap-4 flex-wrap px-4 bottom-10 ">
        <a
        target="_blank"
          href="https://api.safir-rail.ir/"
          className=" hover:text-blue-950 text-white transition duration-300 mr-7 border border-white  rounded-2xl px-2  bg-red-900 w-28 sm:w-40 h-24 items-center justify-center text-center flex flex-col p-4 gap-2">
          <svg className="size-9 top-0 mx-auto">
            <use href="#api"></use>
          </svg>
            وب سرویس
          
        </a>
          <a
          target="_blank"
          href="https://agency.safir-rail.ir/login?redirect=%2F"
          className=" hover:text-blue-950 text-white transition duration-300 mr-7 border border-white  rounded-2xl px-2 bg-red-900 w-28 sm:w-40  h-24 items-center justify-center text-center flex flex-col  p-4 gap-2 ">
            <svg className="size-9 top-0 mx-auto">
              <use href="#manage"></use>
            </svg>
            پنل مدیریت
          </a>
        <a
        target="_blank"
        href=""
        className=" hover:text-blue-950 transition duration-300 mr-7 text-white border border-white rounded-2xl px-2 bg-red-900 w-28 sm:w-40  h-24 p-4 gap-2 items-center justify-centerflex flex-col text-center">
          <svg className="size-9 top-0 mx-auto">
            <use href="#pluse"></use>
          </svg>
          پشتیبانی
        </a>
        <a
        target="_blank"
        href=""
        className=" hover:text-blue-950 text-white transition duration-300 mr-7 border border-white rounded-2xl px-2 bg-red-900 w-28 sm:w-40 h-24 items-center justify-center text-center flex flex-col  p-4 gap-2">
          <svg className="size-9 top-0 mx-auto">
            <use href="#paper"></use>
          </svg>
          گزارشات
        </a>
        <a
        target="_blank"
        href="https://docs.safir-rail.ir/"
        className=" hover:text-blue-950 text-white transition duration-300 mr-7 border border-white rounded-2xl px-2  bg-red-900 w-28 sm:w-40 h-24 items-center justify-center text-center flex flex-col  p-4 gap-2 ">
          <svg className="size-9 top-0 mx-auto">
            <use href="#help"></use>
          </svg>
          راهنما
        </a>
        <a
        target="_blank"
        href="https://crs.safir-rail.ir/en/auth/boxed-signin"
        className=" hover:text-blue-950 text-white transition duration-300 mr-7 border border-white rounded-2xl px-2  bg-red-900 w-28 sm:w-40 h-24 items-center justify-center text-center flex flex-col p-4 gap-2">
          <svg className="size-9 top-0 mx-auto">
            <use href="#pc"></use>
          </svg>
          نرم افزار آژانس
        </a>
      </div>
    </div>
    //  w-[300px] h-24 bottom-24  items-center justify-center font-semibold text-center
    // color-white border-2 border-red-900 rounded-2xl bg-gradient-to-r from-yellow-600  to-white pt-4
  );
}
      //  <a
      //   href="https://agency.safir-rail.ir/login?redirect=%2F"
      //   className=" hover:text-blue-950 text-white transition duration-300 mr-7 border border-white rounded-2xl px-2 bg-red-900 w-40 justify-center text-center flex items-center p-4 gap-2 ">
      //     پنل مدیریت
      //     <svg className="size-10">
      //       <use href="#manage"></use>
      //     </svg>
      //   </a>

export default App;
