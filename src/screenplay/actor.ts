import { Page } from '@playwright/test';

export class Actor {
    constructor(public name: string, private page: Page) { }

    ability<T>(ability: T): T {
        return ability;
    }

    attemptsTo = async (...tasks: Array<Promise<void>>) => {
        for (const task of tasks) await task;
    };
}
