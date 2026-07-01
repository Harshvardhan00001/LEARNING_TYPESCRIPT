function greet():void{
    console.log("hello world")
}
// explicit describe that this function will return nothing
// -------------------------------------------------------------------------------

function greeting(content:string):string{
    return content;
}
greeting("hello")
// -----------------------------------------------------------------------------
function makechai(type?:string){
    // type is optional but if defined that would be string only
}
// -----------------------------------------------------------
function chai(type:string="new"){
    // we provide default value instead of ? this 
}
