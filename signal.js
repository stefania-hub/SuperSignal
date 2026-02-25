export function signal(value) {

    let followers = [];

    let signalValue = value;

    const signalFunction = () => signalValue;
   const notify = () => {
        for (const followerFunction of followers) {
            followerFunction();
        }
    }

    signalFunction.set = (newValue) => { signalValue = newValue; notify(); };

    signalFunction.update = (updateFunction) => { signalValue = updateFunction(signalValue); notify(); };

    signalFunction.addFollower = (followerFunction) => followers.push(followerFunction);


    return signalFunction;

}


export function effect(effectFunction, signals = []) {
    for (const signal of signals) {
        followers.push(effectFunction);
        effectFunction();
    }

}


export function computed(computeFunction, signals = []) {
    let computedValue = computedFunction();

    const notify = () => {
       for (const folloerFunction of followers) {
        followerFunction();
       }
    }
    
}
const computedFunction = () => computedValue;

signaldFunction.addFollower = (followerFunction) => followers.push(followerFunction);
for (const signal of signals) {
    signal.addFollower(() => {
        computedValue = computedFunction();
        notify();
    });
    return signalFunction;
}
                 


