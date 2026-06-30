let subs:number | string='1M'
// union means subs can be number or a string 

let apiRequeststatus:'pending'|'success'|"error"='pending'
// APIREQUESTSTATUS CAN have only these 3 type only 

apiRequeststatus='success'

const orders=['12','11','24','98']

let currentorder:string |undefined;
for(let order of orders ){
    if(order==='24'){
        currentorder=order
        break
    }
}
console.log(currentorder);


// ANY is a type