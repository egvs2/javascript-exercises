/**
 * @param {string}
 * @return {number}
 */
var validacao = function(palavra_romana, romanos){
    let valida_p = palavra_romana.toUpperCase()
    let erros = []

    console.log(valida_p)

    for(let i = 0; i < valida_p.length; i++){
        if(!Object.hasOwn(romanos, valida_p[i])){
            if(!erros.includes(valida_p[i])){
                erros.push(valida_p[i])
            }
            
        }
    }

    if(erros.length > 0){
        erros.push('Esses caracteres não representam númeos')
    }

    if(valida_p.length > 15){
        erros.push('Numero muito grande, tamano máximo permitido é de 15 caracteres!')
    }

    let cont_quatro = []

    for(let j=0; j < valida_p.length; j++){
        cont_quatro.push(valida_p[j])
        if(cont_quatro.length > 3){
            let teste01 = valida_p[j] === cont_quatro[j-1]
            let teste02 = valida_p[j] === cont_quatro[j-2]
            let teste03 = valida_p[j] === cont_quatro[j-3]
            if(teste01 && teste02 && teste03){
                erros.push('Não pode existir mais de três números do mesmo tipo juntos')
            }
        }
    }

    let resultado = erros.length === 0

    return {valido: resultado, mensagem: valida_p}
}

var romanToInt = function(s) {
    
    const numero = {
        I:1, V:5, X:10, L:50, C:100, D:500, M:1000
    }
    
    const {valido, mensagem} = validacao(s, numero)

    let digt_atual = 0
    let digt_anterior = 0
    let soma = 0

    if(valido){
        for(let i = 0; i < mensagem.length; i++){
        digt_atual = numero[mensagem[i]]
        if(i > 0){
            digt_anterior = numero[mensagem[i-1]]
        }
        if(digt_anterior<digt_atual && digt_anterior !== 0){
            digt_atual = digt_atual - 2*digt_anterior
        }
        soma += digt_atual
        }
    }

    return `numero adequado: ${valido}, numero: ${mensagem} e soma: ${soma}`
}

console.log(`${romanToInt('mmcm')}`)