function missingNumber(arr) {
    let numbers = "123456789";
    let missing;
    for (let i = 0; i < arr.length; i++) {
        if (!numbers.includes(arr[i])) {
            missing(arr[i], "");
        }
    }
    return missing;
}

// console.log(missingNumber([1, 2, 3, 4, 5, 6, 8, 9]));

