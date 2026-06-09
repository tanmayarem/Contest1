//Q1
let input = [[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]];
let sum = 0;
let output = input.map((arr) => {
    sum = arr.reduce((acc, curr) => acc + curr, 0);
    return sum < 0 ? 0 : sum;
});
console.log(output);

//Q2
let array = [10,25,8,99,67];
let largest=0;
let secondLargest=0;
for (let i=0; i<array.length; i++){
    if (array[i] > largest){
        secondLargest = largest;
        largest = array[i];
    }
    else if (array[i] > secondLargest && array[i] != largest){
        secondLargest = array[i];
    }
}
console.log(secondLargest);
