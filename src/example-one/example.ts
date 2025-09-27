
interface Fetcher {
    getObject(done: (data: string, elapsedTime: number) => void): void;
}

export class FetcherImpl implements Fetcher {
    getObject(done: (data: string, elapsedTime: number) => void): void {
        const startTime = Date.now();
        console.log('StartTime', startTime); 
    }

    // it’s always legal to provide a callback that accepts fewer arguments.
    getObject2(done: (data: string) => void): void {
        const startTime = Date.now();
        console.log('StartTime', startTime); 
    }
}

/* Does not compile
export class FetcherImpl2 implements Fetcher {
    getObject(done: (data: string) => void): void {
        const startTime = Date.now();
        console.log('StartTime', startTime); 
    }
}
*/

interface Fetcher2 {
    getObject(done: (data: string, elapsedTime: number | undefined) => void): void;
}

export class FetcherImpl2 implements Fetcher2 {
    getObject(done: (data: string, elapsedTime: number) => void): void {
        const startTime = Date.now();
        console.log('StartTime', startTime); 
    }
}

export class Person {
    constructor(public firstName: string, public lastName: string) {} 

    getFullName(): string {
        return `${this.firstName} ${this.lastName}`;
    }

    fetchData(fetcher: Fetcher): void {
        fetcher.getObject((data, elapsedTime) => {
            console.log('Data fetched:', data, elapsedTime);
        });
        fetcher.getObject((data) => {
            console.log('Data fetched:', data);
        });        
    }
}



