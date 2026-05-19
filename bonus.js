/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
    const initNum = init;
    return {
        increment :() => {  return init += 1} ,
        decrement : () => { return init -= 1},
        reset : () => {init = initNum; return init},
     }
    
};
