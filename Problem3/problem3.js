/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here

for (var day = 1; day < lastDay; day++){
    if (day == 3 || day == 6 || day == 9){
        console.log(day + " - medicine");
    } else{
        console.log( day + " - rest");
    }
} 
