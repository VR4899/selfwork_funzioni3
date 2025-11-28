function Numero(num) {
    if (num < 10) {
                return 'Il numero è composto da una cifra'
    } else if (num < 100){
        return 'Il numero è composto da due cifre'

    } else if(num < 1000) {
        return 'Il numero è composto da tre cifre'
   
    } else if (num < 10000){ 
        return 'Il numero è composto da quattro cifre'}
        else (num > 9999) 
            return 'Il numero è troppo grande'
   

        
}


console.log(Numero(9))