var isPalindrome = function(x) {
    const divs = []
    
    for(let i=1;i <= x;i*=10){
        if(i <= x){
            divs.push(i)
        }
    }
    
    let resto = x
    let novo_numero = 0

    console.log(`resto = ${resto}`)
    console.log(`novo numero = ${novo_numero}`)

    for(let j = divs.length - 1, pos = 0; j >= 0; j--, pos++){
        const peso = divs[j]
        const digito = Math.trunc(resto/peso)
        resto %= peso
        novo_numero += digito*divs[pos]

        console.log(`resto = ${resto}`)
        console.log(`novo numero = ${novo_numero}`)         
    }
    return novo_numero === x
};

console.log(isPalindrome(150))
console.log(isPalindrome(121))