import { BrowseTheWeb } from '../abilities/browseTheWeb.js';

export const Login = {
    withCredentials: (username: string, password: string) =>
        async (ability: BrowseTheWeb) => {
            await ability.visit('/login');
            await ability.click('#username');
            await ability.click('#password');
            await ability.click('#submit');
        },
};
