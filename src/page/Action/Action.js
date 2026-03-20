







import axios from "axios";
import {
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  GET_USER_REQUEST,
  GET_USER_SUCCESS,
  GET_USER_FAILURE
} from "./ActionType";

const baseUrl = "http://localhost:8080";

// REGISTER
export const register = (userData) => async (dispatch) => {
  dispatch({ type: REGISTER_REQUEST });
  try {
    const response = await axios.post(`${baseUrl}/auth/signup`, userData);
    const user = response.data;
    if (user.jwt) {
      localStorage.setItem("jwt", user.jwt);
    }
    dispatch({ type: REGISTER_SUCCESS, payload: user.jwt });
    console.log("User registered:", user);
  } catch (error) {
    dispatch({ type: REGISTER_FAILURE, payload: error.message });
  }
};

// LOGIN
// export const login = (data) => async (dispatch) => {
//   dispatch({ type: LOGIN_REQUEST });
//   try {
//     // userData.formData এর বদলে সরাসরি data.formData ব্যবহার করা হয়েছে (আপনার UI অনুযায়ী)
//     const response = await axios.post(`${baseUrl}/auth/signin`, data.formData);
//     const user = response.data;
//     if (user.jwt) {
//       localStorage.setItem("jwt", user.jwt);
//     }
//     dispatch({ type: LOGIN_SUCCESS, payload: user.jwt });
//     data.navigate("/"); // Redirect to home
//     console.log("User login success:", user);
//   } catch (error) {
//     dispatch({ type: LOGIN_FAILURE, payload: error.message });
//   }
// };
export const login = (formData, navigate) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });

  try {
    const response = await axios.post(
      `${baseUrl}/auth/signin`,
       formData   // ✅ FIXED
          // 🔥 FIX
 
    );

    const user = response.data;
console.log("JWT:", user.jwt);
    if (user.jwt) {
      localStorage.setItem("jwt",user.jwt);
    }

    dispatch({
      type: LOGIN_SUCCESS,
      payload: user.jwt
    });

    navigate("/"); // ✅ FIXED

  } catch (error) {
    dispatch({
      type: LOGIN_FAILURE,
      payload: error.message
    });
  }
};
// GET USER PROFILE
export const getUser = (jwt) => async (dispatch) => {
  dispatch({ type: GET_USER_REQUEST });
  try {
    const response = await axios.get(`${baseUrl}/api/users/profile`, {
      headers: {
        Authorization: `Bearer ${jwt}`
      }
    });
    const user = response.data;
    dispatch({ type: GET_USER_SUCCESS, payload: user });
    console.log("User profile loaded:", user);
  } catch (error) {
    dispatch({ type: GET_USER_FAILURE, payload: error.message });
  }
};

// LOGOUT
export const logout = () => (dispatch) => {
  localStorage.clear();
  dispatch({ type: "LOGOUT" });
};