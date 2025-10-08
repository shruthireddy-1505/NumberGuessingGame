const minNum=1;
const maxNum=100;
const res=Math.floor(Math.random() * (maxNum-minNum+1))+minNum;
let attempt=0;
let guess;
let temp=true;
while(temp)
{
    guess=window.prompt(`guess the number between ${minNum} - ${maxNum}`);
    guess=Number(guess)

    if(isNaN(guess)){
        window.alert("please enter valid number");
    }
    else if(guess<minNum || guess>maxNum){
        window.alert("please enter valid number");
    }
    else{
        attempt++;
        if(guess<res){
            window.alert("number is too Low! try again");
        }
        else if(guess>res){
            window.alert("number is too High! try again");
        }
        else{
            window.alert(`${guess} is Correct and you took ${attempt} attempts`);
            temp=false;
        }
    }
}
