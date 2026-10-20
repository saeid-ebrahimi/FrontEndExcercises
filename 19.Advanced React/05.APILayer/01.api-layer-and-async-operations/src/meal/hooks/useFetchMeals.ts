import { useRef, useState } from "react";
import { searchMeals } from "../api/mealApis";
import { didAbort } from "../../api/apiV2";
import { toast } from "react-toastify";

export const useFetchMeals = () => {
  const [meals, setMeals] = useState([]);
  const abortRef = useRef({});

  const handleQuoteError = (error) => {
    if (didAbort(error)) {
      // Request Aborted!
      toast.error("Request Aborted!");
    } else {
      // oh no, error!
      toast.error("Oh no, error!");
    }
  };
  const fetchMeals = async (query: string) => {
    try {
      abortRef.current.abort?.();
      const newMeals = await searchMeals(query, {
        abort: (abort) =>
          (abortRef.current.abort = abort),
      });
      setMeals(newMeals);
    } catch (error) {
      handleQuoteError(error);
    }
  };

  return {
    meals,
    fetchMeals,
  };
};
