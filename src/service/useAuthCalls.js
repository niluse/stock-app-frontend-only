import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchStart,
  loginSuccess,
  logoutSuccess,
  fetchFail,
} from "../features/authSlice";
import { toastSuccessNotify, toastErrorNotify } from "../helper/ToastNotify";

const useAuthCalls = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const login = async (userInfo) => {
    dispatch(fetchStart());
    try {
      // Mock login - check credentials
      if (
        userInfo.email === "example@example.com" &&
        userInfo.password === "TestPass123!"
      ) {
        const mockUser = {
          username: "Demo User",
          email: "example@example.com",
        };
        dispatch(loginSuccess(mockUser));
        toastSuccessNotify("Login successful!");
        navigate("/stock");
      } else {
        dispatch(fetchFail());
        toastErrorNotify(
          "Invalid credentials! Use: example@example.com / TestPass123!"
        );
      }
    } catch (error) {
      dispatch(fetchFail());
      toastErrorNotify("Login failed!");
    }
  };

  const logout = async () => {
    dispatch(fetchStart());
    try {
      dispatch(logoutSuccess());
      toastSuccessNotify("Logout successful!");
      navigate("/");
    } catch (error) {
      dispatch(fetchFail());
      toastErrorNotify("Logout failed!");
    }
  };

  return { login, logout };
};

export default useAuthCalls;
