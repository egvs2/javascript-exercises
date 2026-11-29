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
        console.log(`Esses caracteres não representam númeos ${erros.join(', ')}`)
    }

    if(valida_p.length > 15){
        console.log('Numero muito grande, tamano máximo permitido é de 15 caracteres!')
    }

    return erros.length === 0
}

var romanToInt = function(s) {
    
    const numero = {
        I:1, V:5, X:10, L:50, C:100, D:500, M:1000
    }
    
    let valida = validacao(s, numero)

    return valida
};

console.log(`${romanToInt('Emerson Gomes Vanderlei da Silva')}`)