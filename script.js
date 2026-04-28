const qr = new QRCodeStyling({
  width: 300,
  height: 300,
  data: "https://example.com",
  image: "",
  dotsOptions: {
    color: "#000",
    type: "square",
  },
  backgroundOptions: {
    color: "#ffffff",
  },
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 5,
  },
});

qr.append(document.getElementById("qrCanvas"));

/* =========================
   GENERATE QR
========================= */
function generateQR() {
  const type = document.getElementById("qrType").value;
  const rawData = document.getElementById("qrData").value;

  if (!rawData) return;

  let data = "";

  switch (type) {
    case "url":
      data = rawData.startsWith("http") ? rawData : "https://" + rawData;
      break;

    case "text":
      data = rawData;
      break;

    case "email":
      data = `mailto:${rawData}`;
      break;

    case "phone":
      data = `tel:${rawData}`;
      break;

    case "sms":
      data = `sms:${rawData}`;
      break;

    case "wifi":
      let [ssid, password] = rawData.split(",");
      data = `WIFI:T:WPA;S:${ssid};P:${password};;`;
      break;

    case "vcard":
      data = `BEGIN:VCARD
VERSION:3.0
FN:${rawData}
END:VCARD`;
      break;
  }

  const color = document.getElementById("qrColor").value;
  const bg = document.getElementById("qrBg").value;
  const style = document.getElementById("qrStyle").value;
  const size = document.getElementById("qrSize").value;
  const logoFile = document.getElementById("logoUpload").files[0];

  const logoURL = logoFile ? URL.createObjectURL(logoFile) : "";

  qr.update({
    width: size,
    height: size,
    data: data,
    image: logoURL,
    dotsOptions: {
      color: color,
      type: style,
    },
    backgroundOptions: {
      color: bg,
    },
  });
}

/* =========================
   LIVE UPDATE
========================= */
document.querySelectorAll("input, select").forEach((el) => {
  el.addEventListener("input", generateQR);
});

/* =========================
   PLACEHOLDER SWITCH
========================= */
document.getElementById("qrType").addEventListener("change", function () {
  const input = document.getElementById("qrData");

  const placeholders = {
    url: "Enter website URL",
    text: "Enter text",
    wifi: "SSID,PASSWORD",
    email: "Enter email address",
    phone: "Enter phone number",
    sms: "Enter phone number",
    vcard: "Enter full name",
  };

  input.placeholder = placeholders[this.value];
});

/* =========================
   DOWNLOAD
========================= */
document.getElementById("downloadPng").onclick = () => {
  qr.download({
    name: "qr-code",
    extension: "png",
  });
};

document.getElementById("downloadSvg").onclick = () => {
  qr.download({
    name: "qr-code",
    extension: "svg",
  });
};
