/**
 * Developed by Bharat Jograna
 */
import axios from "axios";

// Function to define redirct to login status code array
const LoginErrCodeList = [401, 498];

// Function to define status code array
const StatusErrCodeList = [404, 405, 500, 502, 503];

/**
 * Function to static response
 */
function staticResponseObj(statusCode = 500) {
  var response = {
    statusCode: statusCode, //200, 201, 204 ... 500, 400, 401 ...
    ReturnCode: 1, //9=success, 1=fail, 0=partial like don't get data...,
    ReturnMsg: "Please try after sometime.",
    ErrorCode: statusCode, //1001, 1002, 1003...,
  };
  return response;
}

/**
 * Function to 401 Error Token Expire
 */
export function redirectToLogin() {
  localStorage.removeItem('gen_access_token');
  localStorage.removeItem('gen_id_token');
  localStorage.removeItem('gen_refresh_token');
  localStorage.removeItem('user_id');
  localStorage.removeItem('timestamp');
  sessionStorage.removeItem("simgUrl");
  window.location.href = '/';
}

/**
 * Function to Convert Check Internet Connection
 */
function checkInternet() {
  if (window.location.hostname === "localhost") {
    return true
  } else {
    return navigator.onLine ? true : false;
  }
}

function clearIntervalForInternet(closeInterval, method, url, data, headers) {
  clearInterval(closeInterval);
  callRestAPI(method, url, data, headers);
}

/**
 * Function to Swagger Post API
 */
var isCheckInternet = true;
export const callRestAPI = async (method = "get", url = "", data = {}, headers = {}, params = {}) => {

  const token = localStorage.getItem('gen_access_token');

  // Apply to every request
  // headers.Authorization = 'Bearer_' + localStorage.getItem('gen_access_token');
  if (token) {
    axios.defaults.headers.common['Authorization'] = 'Bearer_' + token;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }

  if(!headers.accept){
    axios.defaults.headers.common["Content-Type"] = 'application/json';
    axios.defaults.headers.common['Accept'] = 'application/json';
  }

  let ReturnResponse = {};

  //Check internet connection.
  if (!checkInternet() && isCheckInternet) {

    isCheckInternet = false;

    var closeInterval = setInterval(() => {
      if (checkInternet())
        clearIntervalForInternet(closeInterval, method, url, data, headers);
    }, 1000);

  } else if (!isCheckInternet) {

    return false;

  } else {

    if (method === 'get' || method === 'delete') {
      params = {
        ...data
      }
    }

    axios.defaults.timeout = 30 * 1000;
    const responseData = await axios({ method, url, params, data, headers })
      .then(response => JSON.parse(JSON.stringify(response)))
      .catch(error => JSON.parse(JSON.stringify(error)));

    ReturnResponse.statusCode = responseData.status;

    try {

      if (LoginErrCodeList.includes(responseData.status)) {
        redirectToLogin();
      } else if (StatusErrCodeList.includes(responseData.status)) {
        ReturnResponse = staticResponseObj(responseData.status);
      } else {
        ReturnResponse = { ...ReturnResponse, ...responseData.data };
      }
    } catch (error) {

      ReturnResponse = staticResponseObj(responseData.status);
    }

    return ReturnResponse;
  }
}
