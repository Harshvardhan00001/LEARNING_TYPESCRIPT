let response:any="42";
let numbericLength:number=(response as string).length
type Book={
    name:string;
}
let bookString='{"name":"who moved my cheese"}';
let bookObject=JSON.parse(bookString) as Book;
console.log(bookObject);

let value:any
value="chai",
value=10,
value=[12,23,89]
value.toUpperCase()
// showing no errors in ANY datatype


let newvalue:unknown
newvalue="chai",
newvalue=10,
newvalue=[12,23,89]
// newvalue.toUpperCase() //now it shows error in this line
// SO IN UNKNOWN DATATYPE WE CANNOT DO THE THING SPECIFY CONSIDTION IF IT IS STRING THAN DO THAT

if(typeof newvalue=== 'string'){
    newvalue.toUpperCase();
}
// now there is no error 
// when to use UNKNOWN we need to specify the datatype



// -----------------------TRY AND CATCH-------------------------------------

try{

}

catch(error){//instead of define type of error we have to do the below steps
    if(error instanceof Error){
        console.log(error.message);
    }
    console.log("error",error)

}
