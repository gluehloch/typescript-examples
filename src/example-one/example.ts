
interface Fetcher {
    getObject(done: (data: string, elapsedTime: number) => void): void;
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



