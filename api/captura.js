const videos = document.getElementById("cameraFeed");
const canvas = document.getElementById("canva");
const botao = document.getElementById("captureButton");
const contexto = canvas.getContext("2d");

//solicitar acesso à câmera 
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        videos.srcObject = stream;
        videos.play();
    })
    .catch(erro =>{
         console.error("Erro ao acessar a câmera: ", erro);
    });

//capturar a imagem da câmera

botao.addEventListener("click", () => {
    contexto.drawImage(videos, 0, 0, canvas.width, canvas.height);
    const imageDataURL = canvas.toDataURL("image/png");
    enviarImagemParaServidor(imageDataURL);
}); 

function enviarImagemParaServidor(imageDataURL) {
    console.log("Enviando imagem para o servidor...");

    const base64String = imageDataURL.split(',')[1];

    fetch("http://DOP3080-1247456:8000/images", {
        method: "POST",
        body: JSON.stringify({ image: base64String, mime_type: 'image/png' }),
        headers: { 
            "Content-Type": "application/json"
        }
    })

        .then( resposta => resposta.json())
        .then( dados => {
            console.log("Resposta do servidor: ", dados);
        })
        .catch( erro => {
            console.error("Erro ao enviar a imagem: ", erro);
        })

}