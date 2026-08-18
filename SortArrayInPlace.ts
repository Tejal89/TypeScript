//Sort array in place

let inputArray = [2,5,1,2,3,2,1,6]

for(let i = 0; i < inputArray.length; i++)
{
    let current = inputArray[i];
    let processedArray = inputArray.slice(i);
    let minValue = processedArray.find(x => x === Math.min(...processedArray));
    let minIndex = processedArray.indexOf(minValue) + i;
    inputArray[i] = minValue;
    inputArray[minIndex] = current;
}

console.log(inputArray);
