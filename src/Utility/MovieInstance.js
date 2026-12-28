import axios from "axios";

const MovieInstance = axios.create({
  baseURL: "/api"
});

export { MovieInstance };