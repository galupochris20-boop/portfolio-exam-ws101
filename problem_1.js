function findTwoSum(nums, target) {
    // Outer loop: first number index
    for (let i = 0; i < nums.length; i++) {
        let num1 = nums[i];       // Store value
        let index1 = i;           // Store index

        // Inner loop: second number index (starts after i)
        for (let j = i + 1; j < nums.length; j++) {
            let num2 = nums[j];   // Store value
            let index2 = j;       // Store index

            // Check sum condition
            if (num1 + num2 === target) {
                return [index1, index2]; // Return indices array
            }
        }
    }
}


console.log('Test 1: [2,7,11,15], target=9 →', findTwoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log('Test 2: [3,2,4], target=6 →', findTwoSum([3, 2, 4], 6));         // [1, 2]
console.log('Test 3: [3,3], target=6 →', findTwoSum([3, 3], 6));             // [0, 1]