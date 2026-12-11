let message = "search";

let arr: number[] = [10, 20, 30, 50, 60, -70,15];

switch (message) {

    case "add":
        arr.push(80);
        console.log("Number Added:", arr);
        break;
    case "remove":
        arr.pop();
        console.log("Number Removed:", arr);
        break;

    case "All":
        console.log("All Numbers:", arr);
        break;

    case "even":
        console.log("Even Numbers:", arr.filter(num => num % 2 == 0));
        break;

    case "odd":
        console.log("Odd Numbers:", arr.filter(num => num % 2 !=0));
        break;

    case "cul":
        console.log("Square:", arr.map(num => num * num));
        break;

    case "positive":
        console.log("Positive Numbers:", arr.filter(num => num > 0));
        break;

    case "negative":
        console.log("Negative Numbers:", arr.filter(num => num < 0));
        break;

    case "search":
        console.log(arr.includes(30) ? "Number Is Found" : "Number Is Not Found");
        break;
    default:
        console.log("Invalid Choice");

}