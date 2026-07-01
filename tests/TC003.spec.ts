import {test} from '@playwright/test';
import { General } from '../lib/General';

test('TC003 : Search by EmpID', async({page}) => {
    let obj = new General(page);
    await obj.openApplication();
    await obj.login();
    await obj.searchEmployee();
    await obj.logout();
}

)