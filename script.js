let qr;
function generateQR(){
    const text = document.getElementById("text").value;
    const qrContainer = document.getElementById("qr_code");

    if(!text){
        alert("Please enter text or URL to generate the QR code");
        return;
    }
    if(!qrContainer){
        console.error("QR not found");
        return;
    }
    qrContainer.innerHTML = "";
    qr = new QRCode(qrContainer,{
        text : text,
        width : 200,
        height : 200
    });
}

function downloadQR(){
    const img = document.querySelector("#qr_code img");
    if (!img){
        alert("Generate QR code first");
        return;
    }

    const link = document.createElement("a");
    link.href = img.src;
    link.download = "qrcode.png";
    link.click();
}