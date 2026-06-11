document.addEventListener("DOMContentLoaded", main);

//Matematica:
// 1. Parentesi
// 2. Esponenti e Radici
// 3. Molt. e divis.
// 4. Somme e differenze



function main() {
    let input_str = "1+(10+(1-1))/0";

    let t = math_resolve(input_str);

    console.log(t);
    

}

function math_resolve(str){
    // parentesi
    str = valutoParentesi(str)
    // esponenti
    // valutoEsponenti()
    // moltiplic.
    str = valutoMoltiplicazioni(str)
    // addizioni
    console.log(str);
    
    return valutoAddizioni(str)
}

function valutoParentesi(str) {
    //solo le top levl poi ricorsione
    if (!str.includes("(")) return str
    
    // prendo il contenuto delle parentesi
    let inside  = [""]
    let outside = [""]

    let indexIn  = 0;
    let indexOut = 0;

    let pDepth = 0;
    
    for (let j = 0; j < str.length; j++) {
        let char = str[j];
        
        if (char == ")") pDepth--;
        
        if (pDepth > 0) {
            inside[indexIn] += char
        } else {
            outside[indexIn] += char
        }
        
        if (char == "(") pDepth++;
        // cambio stato
        if (pDepth == 0 && inside[indexIn] != "") {
            let primaParentesi = math_resolve(inside[0]);
            // console.log("valuto la parentesi: " + inside[0] + " è stata valutata in " + primaParentesi);
            // console.log("procedo a computare: " + primaParentesi+str.substr(j+1));
            let beforeChars = str.indexOf(inside[0])-1;
            let pt1 = str.substr(0,beforeChars);
            let pt2 = str.substr(j+1)
            // console.log("perderei "+beforeChars+" caratteri, quindi li appendo all'inizio "+pt1+primaParentesi+pt2 );
            
            return valutoParentesi( pt1+primaParentesi+pt2 )
            //indexIn++;
            //inside[indexIn] = ""
        }
    }    
}

function valutoAddizioni(str) {
    // accetto solo str del tipo a1+a2+...+an
    let addendi = str.split("+")
    
    //sottraggo
    addendi.forEach((addendo,i) => {
        if(addendo.includes("-")){
            let list = addendo.split("-")
            // il 1° è positivo tutti gli altri negativi
            let firstEl = list[0];
            list.splice(0,1)
            
            addendo=(firstEl != "")?parseInt(firstEl):0
            list.forEach(el=>{
                el = parseInt(el)
                addendo-=el
            })
        }
        addendi[i] = addendo
    } )

    let somma = 0
    addendi.forEach(addendo => somma+=parseInt(addendo) )

    return somma+"";

}

function valutoMoltiplicazioni(str) {
    console.log(str);
    
    //[0-9]*{[\*/][0-9]*}+
    let result = str.match(/[0-9]+([\*/][0-9]*)+/)
    if (result === null) return str

    let fattori = result[0].split("*")
    
    //divido
    fattori.forEach((fattore,i) => {
        if(fattore.includes("/")){
            let list = fattore.split("/")
            let firstEl = list[0];
            list.splice(0,1)
            
            fattore=parseInt(firstEl)
            list.forEach(el=>{
                el = parseInt(el)
                fattore/=el
            })
        }
        fattori[i] = fattore
    } )

    let prodotto = 1
    fattori.forEach(fattore => prodotto*=parseInt(fattore) )

    let partialyParsed = str.replace(/[0-9]+([\*/][0-9]*)+/, prodotto);
    return valutoMoltiplicazioni(partialyParsed)

}