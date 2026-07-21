import api from "@/helpers/axiosHelper";

export function getFileByUrl(url: string) {
  return api.get(url, {
    responseType: "blob",
  });
}
