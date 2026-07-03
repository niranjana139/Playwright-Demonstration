for(let i=1;i<=10;i=i+2){
    if(i===5){
        break;
    }
    console.log(i);
}
console.log("==================================")
for(let i=1;i<=10;i=i+2){
    if(i===5){
        continue
    }
    console.log(i);
}

console.log("==================================")
let j=1
while(j<=10){
    if(j===5){
        break;
    }
    console.log(j);
    j=j+2;
}

console.log("==================================")
let k=1
while(k<=10){
    if(k===5){
        k=k+2;
        continue;
        
    }
    console.log(k);
    k=k+2;
}
