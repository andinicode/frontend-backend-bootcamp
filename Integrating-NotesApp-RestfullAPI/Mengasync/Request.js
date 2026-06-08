const BASE_URL = "https://notes-api.dicoding.dev/v2/notes"; // Update BASE_URL to include the endpoint

const fetchNotesFromAPI = () => {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.onload = function () {
      const response = JSON.parse(this.responseText);
      if (response.status === "success") {
        resolve(response);
      } else {
        reject(new Error("Error: " + response.message));
      }
    };

    xhr.onerror = function () {
      reject(new Error("Ups, something went wrong."));
    };

    xhr.open("GET", BASE_URL);
    xhr.send();
  });
};

// export { BASE_URL, fetchNotesFromAPI };
