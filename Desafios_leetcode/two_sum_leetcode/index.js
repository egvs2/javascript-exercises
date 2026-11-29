var twoSum = function(nums, target) {
    for(let i = 0; i < nums.length;i++){
        for(let j=i+1;j < nums.length;j++){
            let sum = nums[i]+nums[j]
            if(sum === target){
                let resposta = [i, j]
                return resposta
            }
        }
    }
};

console.log(twoSum([2,7,11,15], 9))