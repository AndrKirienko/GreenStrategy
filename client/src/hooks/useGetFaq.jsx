import { useQuery } from "@tanstack/react-query";
import {API} from "../Api.js";

const useGetFaq = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["faq"],
    queryFn: async () => {
      const response = await API.get("menu");
      return response.data;
    },
  });

  return { data, isLoading, isError };
};

export default useGetFaq;
