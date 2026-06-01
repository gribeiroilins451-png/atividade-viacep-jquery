$(document).ready(function(){

    $("#btnPesquisar").click(function(){

        let cep = $("#cep").val().replace(/\D/g,'');

        if(cep.length !== 8){
            $("#resultado").html("<p>Digite um CEP válido.</p>");
            return;
        }

        $.ajax({
            url: `https://viacep.com.br/ws/${cep}/json/`,
            method: "GET",
            dataType: "json",

            success: function(dados){

                if(dados.erro){
                    $("#resultado").html("<p>CEP não encontrado.</p>");
                    return;
                }

                $("#resultado").html(`
                    <div class="card">
                        <p><strong>CEP:</strong> ${dados.cep}</p>
                        <p><strong>Logradouro:</strong> ${dados.logradouro}</p>
                        <p><strong>Bairro:</strong> ${dados.bairro}</p>
                        <p><strong>Cidade:</strong> ${dados.localidade}</p>
                        <p><strong>UF:</strong> ${dados.uf}</p>
                    </div>
                `);
            },

            error: function(){
                $("#resultado").html("<p>Erro ao consultar o CEP.</p>");
            }
        });

    });

});
