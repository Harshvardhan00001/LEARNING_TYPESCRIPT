const chaiflavours:string[]=["new","new2"]
const price:number[]=[102,20]

const rating :Array<number>=[2.3,4.0]

type chai={
    name:string;
    price:number
}

const menu:chai[]=[
    {name:"masala",price:20}
]


const cities:readonly string[]=["delhi","agra"]
// cities.push("pune")
// we cannot write any thing in READONLY function

// -------------------------------------------------------------------

const table :number[][]=[
    [1,2,3],
    [2,3,4]
]
// 2 d array or multi demensional array

// -------------------------TUPLES----------------------------
let newTuple:[string,number]
newTuple=["first",20]
// same order as the created the blueprint

// ----------------------READONLY TUPLE--------


const location :readonly[number,number]=[22.88,44.3]


// ------------------------ENUMS--------------------------

enum size{
    small,
    medium,
    large
}

const SiZE=size.large
// only have only 3 choice 


let t:[string,number]=["chai",10]
t.push("extra") //we can push in tuple 