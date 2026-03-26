import axios from "axios";
import { useEffect, useState } from "react";
import Card from "./components/Card";

function App() {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=15`,
    );

    setUserData(response.data);

    console.log(userData);
  };

  useEffect(
    function () {
      getData();
    },
    [index],
  );

  let printUserData = (
    <h3 className="text-green-400 text-xl font-extrabold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading .......
    </h3>
  );
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <Card elem={elem} />
        </div>
      );
    });
  }

  return (
    <div className="h-screen p-6 text-white  from-black via-gray-900 to-black overflow-auto">
      <h1 className="text-3xl md:text-4xl font-extrabold text-center text-red-200 drop-shadow-lg tracking-wide p-6 gap-4 mt-2">
        User Gallery
      </h1>

      <div className="flex flex-wrap justify-center gap-6">{printUserData}</div>

      <div className="flex justify-center items-center p-6 gap-4">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
            console.log("Prev Button click");
          }}
          className="bg-amber-400 px-5 py-2 rounded-lg text-black font-semibold hover:bg-amber-300 active:scale-95 transition duration-200 shadow-md"
        >
          PREV
        </button>

        <button className="px-4 py-2 bg-gray-800 text-white rounded-lg shadow-inner cursor-default">
          Page {index}
        </button>

        <button
          onClick={() => {
            setIndex(index + 1);
            console.log("Next Button click");
          }}
          className="bg-amber-500 px-5 py-2 rounded-lg text-black font-semibold hover:bg-amber-400 active:scale-95 transition duration-200 shadow-md"
        >
          NEXT
        </button>
      </div>
    </div>
  );
}

export default App;
