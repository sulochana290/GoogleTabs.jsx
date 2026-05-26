

/* 

create a function  getMonthName  to get the name of different months. 

   let name =  getMonthName(1)
   console.log(name)

    TODO:
    if i pass argument 1, it should give me January
    if i pass argument 2, it should give me February
    and so on....

    if i pass other than 1 to 12, it should give not a valid input

    
*/

/* 
    if else vs switch
*/
function getMonthName(num) {
if(num==1){
   console.log("january") 

}
else if(num==2){
    console.log("feburary") 

}
else if(num==3){
    console.log("march") 

}
else if(num==4){
    console.log("april") 
}
else if(num==5){
    console.log("may") 
}
else if(num==6){
    console.log("june") 
}
else if(num==7){
    console.log("july") 
}
else if(num==8){
    console.log("august") 
}
else if(num==9){
    console.log("september") 
}
else if(num==9){
    console.log("october") 
}
else if(num==10){
    console.log("november") 
}
else if(num==11){
    console.log("december") 
}
}
getMonthName(3)