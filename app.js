let arr = [1,9,2,8,3,7,4,6,5,0,12,2,27];
let newArray = [];
for ( i = 0; i < arr.length; i = i + 1){
    if ( arr[i] <= 5){
        newArray.push(arr[i])

    }else{
        newArray.unshift(arr[i])
    }
}
console.log(newArray)