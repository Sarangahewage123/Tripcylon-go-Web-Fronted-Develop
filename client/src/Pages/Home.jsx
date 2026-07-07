import { GiHiking, GiForestCamp, GiLion } from "react-icons/gi";
import { FaSwimmer } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-black text-blue">

      <div className="p-5">

        <h1
          className="
            text-center
            text-bisque
          "
        >
          EXPLORE BEYOND FEAR
        </h1>


        <div
          className="
            flex
            gap-5
            justify-center
            mt-[30px]
          "
        >

          {/* Card 1 */}
          <div
            className="
              border-2
              border-white
              rounded-xl
              p-5
              w-[200px]
              bg-white/10
              text-white
              transition-all
              duration-300
              ease-in-out
              hover:-translate-y-[5px]
              hover:border-[#00ffcc]
            "
          >
            <GiHiking size={40} />

            <h2>
              Mountain Adventure
            </h2>

            <p>
              Discover breathtaking mountain views.
            </p>

            <a
              href="#"
              className="text-brown"
            >
              Explore Paths
            </a>

          </div>



          {/* Card 2 */}
          <div
            className="
              border-2
              border-white
              rounded-xl
              p-5
              w-[200px]
              bg-white/10
              text-white
              transition-all
              duration-300
              ease-in-out
              hover:-translate-y-[5px]
              hover:border-[#00ffcc]
            "
          >
            <GiForestCamp size={40} />

            <h2>
              Forest Trails
            </h2>

            <p>
              Walk through deep and peaceful forests.
            </p>

            <a
              href="#"
              className="text-brown"
            >
              Explore Forests
            </a>

          </div>



          {/* Card 3 */}
          <div
            className="
              border-2
              border-white
              rounded-xl
              p-5
              w-[200px]
              bg-white/10
              text-white
              transition-all
              duration-300
              ease-in-out
              hover:-translate-y-[5px]
              hover:border-[#00ffcc]
            "
          >
            <FaSwimmer size={40} />

            <h2>
              Ocean Diving
            </h2>

            <p>
              Dive deep into the blue ocean and explore marine life.
            </p>

            <a
              href="#"
              className="text-brown"
            >
              Explore Ocean
            </a>

          </div>




          {/* Card 4 */}
          <div
            className="
              border-2
              border-white
              rounded-xl
              p-5
              w-[200px]
              bg-white/10
              text-white
              transition-all
              duration-300
              ease-in-out
              hover:-translate-y-[5px]
              hover:border-[#00ffcc]
            "
          >
            <GiLion size={40} />

            <h2>
              Safari Adventure
            </h2>

            <p>
              Explore wild animals and experience the jungle life.
            </p>

            <a
              href="#"
              className="text-brown"
            >
              Explore Safari
            </a>

          </div>


        </div>

      </div>

    </div>
  );
}