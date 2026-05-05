async function buscarDados(){
    try{
        const resposta =
        await fetch("https://jsonplaceholder.typicode.com/users");

        if(!resposta.ok){
            throw new Error("Erro na rede ao buscar os dados" + resposta.status);
        }
        const dados = await resposta.json();// Converte a resposta para JSON
        console.log(dados);
    }catch(erro){
        console.error("Ocorreu um erro:", erro);
    }
}
buscarDados();