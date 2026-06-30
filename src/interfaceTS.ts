type order={
    type:string;
    sugar:number;
    strong:boolean;
};
// instead of writing same thing in every function we create a type of it and can use in every function

function make(Order:order){
    console.log(Order);
}

function serve(Order:order){
    console.log(Order)
}

// intersection 

type chai={tealeaves:number}
type extra={masala:number}

type mchai=chai&extra

const cup:mchai={
    tealeaves:2,
    masala:1
}


