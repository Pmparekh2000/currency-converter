import { useEffect, useRef, useState } from "react";

const useFetchData = (API_LINK, ...args) => {
  const [data, setData] = useState(null);
  const timerRef = useRef(null);

  const getData = async (API_LINK) => {
    console.log("Fetching data for ", args);

    try {
      const readableStream = await fetch(API_LINK);
      const data = await readableStream.json();
      setData(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      getData(API_LINK);
    }, 2000);

    return () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [...args]);

  return data;
};

export default useFetchData;
