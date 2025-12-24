let num1=""
let num2=""
let operator="";
let press=false;
function p(x){                    //num1 + num2 =
    if(typeof x==="number"){         
        if(!press){        
            num1+=x;
        }
        else{
            num2+=x;
        }
           return document.getElementById("display").value=num1+operator+num2;
    }
    operator=x;
    
    press=true;
    document.getElementById("display").value=num1+operator;
}


function cal(){
    let a=Number(num1)
    let b=Number(num2)
    let result
    if(operator=="+"){
        result = a + b;
        
    }
    else if(operator == "-"){
        result = a - b;
        
    }
    else if(operator == "*"){
        result = a * b;
        
    }
    else if(operator == "/"){
        result = a / b;
    }
    else{
        result = "Invalid operator";
    }
    document.getElementById("display").value=result
    num1=result.toString();
    num2="";
    operator="";
    press=false;
}
function clr(){
    num1="";
    num2="";
    operator="";
    press=false;
    document.getElementById("display").value="";
}
