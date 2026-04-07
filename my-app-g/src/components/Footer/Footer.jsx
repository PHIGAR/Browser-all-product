import React from "react";

export default function Footer() {
  return (

    
    <footer className="w-full bg-yellow-400 text-black py-10 px-6 sm:px-10 ">

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        <div className="flex flex-col items-start gap-3 w-full md:w-auto">
          <span className="font-bold text-lg md:text-xl text-center md:text-left">
            Join Our Club, Get 15% Off Your Birthday
          </span>

          <div className="w-full sm:w-80 relative">
            <input
              type="email"
              placeholder="กรอกอีเมลของคุณ"
              className="w-full pr-10 px-3 py-2 border border-black-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm sm:text-base"
            />
            <button
              className="absolute right-2 top-1/2 -translate-y-1/2 text-black-900 hover:text-blue-600 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-10 md:gap-16 w-full md:w-auto justify-center md:justify-end">
          <ul className="flex flex-col gap-2 text-sm sm:text-base font-medium">
            <li className="font-bold">Help & Support</li>
            <li><a href="#" className="hover:text-yellow-900 transition">Orders & Shipping</a></li>
            <li><a href="#" className="hover:text-yellow-900 transition">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-yellow-900 transition">FAQs</a></li>
            <li><a href="#" className="hover:text-yellow-900 transition">Contact Us</a></li>
          </ul>

          <ul className="flex flex-col gap-2 text-sm sm:text-base font-medium">
            <li className="font-bold">Join Up</li>
            <li><a href="#" className="hover:text-yellow-900 transition">Modimai Club</a></li>
            <li><a href="#" className="hover:text-yellow-900 transition">Careers</a></li>
            <li><a href="#" className="hover:text-yellow-900 transition">Visit Us</a></li>
          </ul>
        </div>
      </div>


      <div className="border-t border-black/20 my-8"></div>


      <div className="flex justify-center md:justify-start gap-5 flex-wrap">
        <a href="#" className="hover:text-black transition transform hover:scale-110">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 50 50">
            <path d="M 16 3 C 8.83 3 3 8.83 3 16 L 3 34 C 3 41.17 8.83 47 16 47 L 34 47 C 41.17 47 47 41.17 47 34 L 47 16 C 47 8.83 41.17 3 34 3 L 16 3 z M 37 11 C 38.1 11 39 11.9 39 13 C 39 14.1 38.1 15 37 15 C 35.9 15 35 14.1 35 13 C 35 11.9 35.9 11 37 11 z M 25 14 C 31.07 14 36 18.93 36 25 C 36 31.07 31.07 36 25 36 C 18.93 36 14 31.07 14 25 C 14 18.93 18.93 14 25 14 z M 25 16 C 20.04 16 16 20.04 16 25 C 16 29.96 20.04 34 25 34 C 29.96 34 34 29.96 34 25 C 34 20.04 29.96 16 25 16 z" />
          </svg>
        </a>

        <a href="#" className="hover:text-black transition transform hover:scale-110">
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 60 60">
            <path d="M25,3C12.85,3,3,12.85,3,25c0,11.03,8.125,20.137,18.712,21.728V30.831h-5.443v-5.783h5.443v-3.848 c0-6.371,3.104-9.168,8.399-9.168c2.536,0,3.877,0.188,4.512,0.274v5.048h-3.612c-2.248,0-3.033,2.131-3.033,4.533v3.161h6.588 l-0.894,5.783h-5.694v15.944C38.716,45.318,47,36.137,47,25C47,12.85,37.15,3,25,3z" />
          </svg>
        </a>

        <a href="#" className="hover:text-black transition transform hover:scale-110">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 50 50">
            <path d="M25,2C12.3178711,2,2,12.3178711,2,25c0,9.8841553,6.2675781,18.3302612,15.036377,21.5769653	c-0.2525635-2.2515869-0.2129517-5.9390259,0.2037964-7.7243652c0.3902588-1.677002,2.5212402-10.6871338,2.5212402-10.6871338	s-0.6433105-1.2883301-0.6433105-3.1911011c0-2.9901733,1.7324219-5.2211914,3.8898315-5.2211914	c1.8349609,0,2.7197876,1.3776245,2.7197876,3.0281982c0,1.8457031-1.1734619,4.6026611-1.78125,7.1578369	c-0.506897,2.1409302,1.0733643,3.8865356,3.1836548,3.8865356c3.821228,0,6.7584839-4.0296021,6.7584839-9.8453369	c0-5.147583-3.697998-8.7471924-8.9795532-8.7471924c-6.1167603,0-9.7072754,4.588562-9.7072754,9.3309937	c0,1.8473511,0.7111816,3.8286743,1.6000977,4.9069824c0.175293,0.2133179,0.2009277,0.3994141,0.1488647,0.6160278	c-0.1629028,0.678894-0.5250854,2.1392822-0.5970459,2.4385986c-0.0934448,0.3944702-0.3117676,0.4763184-0.7186279,0.2869263	c-2.685791-1.2503052-4.364502-5.1756592-4.364502-8.3295898c0-6.7815552,4.9268188-13.0108032,14.206543-13.0108032	c7.4588623,0,13.2547607,5.3138428,13.2547607,12.4179077c0,7.4100342-4.6729126,13.3729858-11.1568604,13.3729858	c-2.178894,0-4.2263794-1.132019-4.9267578-2.4691772c0,0-1.0783081,4.1048584-1.3404541,5.1112061	c-0.4524536,1.7404175-2.3892822,5.3460083-3.3615723,6.9837036C20.1704712,47.6074829,22.5397949,48,25,48	c12.6826172,0,23-10.3173828,23-23C48,12.3178711,37.6826172,2,25,2z" />
          </svg>
        </a>

        <a href="#" className="hover:text-black transition transform hover:scale-110">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 50 50">
            <path d="M41,4H9C6.243,4,4,6.243,4,9v32c0,2.757,2.243,5,5,5h32c2.757,0,5-2.243,5-5V9C46,6.243,43.757,4,41,4z M37.006,22.323 c-0.227,0.021-0.457,0.035-0.69,0.035c-2.623,0-4.928-1.349-6.269-3.388c0,5.349,0,11.435,0,11.537c0,4.709-3.818,8.527-8.527,8.527 s-8.527-3.818-8.527-8.527s3.818-8.527,8.527-8.527c0.178,0,0.352,0.016,0.527,0.027v4.202c-0.175-0.021-0.347-0.053-0.527-0.053 c-2.404,0-4.352,1.948-4.352,4.352s1.948,4.352,4.352,4.352s4.527-1.894,4.527-4.298c0-0.095,0.042-19.594,0.042-19.594h4.016 c0.378,3.591,3.277,6.425,6.901,6.685V22.323z" />
          </svg>
        </a>
      </div>

      <div className="flex justify-center md:justify-start text-xs sm:text-sm text-black mt-6">
        &copy; {new Date().getFullYear()} YDP ALL Rights Reserved.
      </div>
    </footer>
  );
}


