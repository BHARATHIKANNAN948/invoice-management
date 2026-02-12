// export const baseURL = "http://192.168.0.101/greenDart/api/";
// export const baseURL = "http://192.168.0.125/invoice_management/api/";
export const baseURL = "http://inventoryops.hermonsolutions.com/api/";

const API = async (requestURL, requestAPIData) => {
  let APIENDPOINT = baseURL + requestURL.url;

  const headersData = {};



  if (requestURL.authorization) {
    headersData["Authorization"] = "Bearer " + localStorage.getItem("userToken");
  }

  const requestAPIHeader = {
    method: requestURL.method,
    headers: headersData,
  };

  if (requestURL.method !== "GET" && requestURL.method !== "DELETE") {
    if (requestAPIData.bodyData instanceof FormData) {
      requestAPIHeader.body = requestAPIData.bodyData;
    } else {
      headersData["Content-Type"] = "application/json";
      requestAPIHeader.body = JSON.stringify(requestAPIData.bodyData);
    }
  }

 try {
    const response = await fetch(APIENDPOINT, requestAPIHeader);
    const contentType = response.headers.get("Content-Type");
    if (contentType && contentType.includes("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")) {
      return await response.blob();
    }  else {
      return await response.json();
    }
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

export default API;
  