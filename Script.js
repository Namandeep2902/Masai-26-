console.log("Q20 (Part 1):");
function createCounter() 
    {
        let count = 0;
        return {
            increment: function()
            {
                count++;
                console.log("Current Count: ",count);
            },
            decrement: function()
            {
                count--;
                console.log("Current Count: ",count);
            },
            getCount: function()
            {
               console.log("Current Count: ",count);
            }
        };
    }
    const counter = createCounter();
    counter.increment(); 
    counter.increment();
    counter.decrement();
    counter.getCount();