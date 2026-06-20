function jsonpRequest(url) {
  return new Promise((resolve, reject) => {
    const callbackName = "callback_" + Date.now();

    window[callbackName] = function (response) {
      delete window[callbackName];
      script.remove();
      resolve(response);
    };

    const script = document.createElement("script");
    script.src = url + "?callback=" + callbackName;
    script.onerror = function () {
      delete window[callbackName];
      script.remove();
      reject(new Error("Gagal mengambil data"));
    };

    document.body.appendChild(script);
  });
}

async function ambilDataPermintaan() {
  const response = await jsonpRequest(CONFIG.API_URL);

  if (!response.success) {
    throw new Error("Data tidak berhasil dimuat");
  }

  return response.data;
}
