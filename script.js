const qr = new QRCodeStyling({
  width: 300,
  height: 300,

  data: "https://example.com",

  dotsOptions: {
    color: "#000",
    type: "square",
  },

  backgroundOptions: {
    color: "#ffffff",
  },
});

qr.append(document.getElementById("qrCanvas"));

const generateBtn = document.getElementById("generateBtn");

generateBtn.addEventListener("click", generateQR);

function generateQR() {
  let data = document.getElementById("qrData").value;

  let color = document.getElementById("qrColor").value;

  let bg = document.getElementById("qrBg").value;

  let style = document.getElementById("qrStyle").value;

  let size = document.getElementById("qrSize").value;

  let logo = document.getElementById("logoUpload").files[0];

  let logoURL = "";

  if (logo) {
    logoURL = URL.createObjectURL(logo);
  }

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

document.getElementById("downloadBtn").onclick = function () {
  qr.download({
    name: "qr-code",

    extension: "png",
  });
};
