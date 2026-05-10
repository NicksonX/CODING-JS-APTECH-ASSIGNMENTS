// let day = parseInt(prompt("Enter a number (1-7) to get the corresponding day of the week:"));
// let dayName;

// switch (day) {
//     case 1:
//         dayName = "Sunday";
//         break;
//     case 2:
//         dayName = "Monday"; 
//         break;
//     case 3:
//         dayName = "Tuesday";
//         break;
//     case 4:
//         dayName = "Wednesday";
//         break;
//     case 5:
//         dayName = "Thursday";
//         break;  
//     case 6:
//         dayName = "Friday";
//         break;
//     default:
//         dayName = "Invalid day";
// }

// alert("The day is: " + dayName);


let year = 2026;
let month = 2;
let daycoumt;

switch (month) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        daycoumt = 31;
        break;
    case 4:
    case 6:
    case 9:
    case 11:
        daycoumt = 30;
        break;
    case 2:
        if ((year % 4 === 0 && !( year % 100 == 0)) || (year % 400 === 0)) {
            daycoumt = 29; // Leap year
        } else {
            daycoumt = 28; // Non-leap year
        }

        break;
    default:
        daycoumt = -1;

        console.log("daycoumt");
}