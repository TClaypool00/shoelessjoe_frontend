import api from "@/helpers/axiosHelper";

export const getFileByUrl = (url: string) => {
  return api.get(url, {
    responseType: "blob",
  });
};
