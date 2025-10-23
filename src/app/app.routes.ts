import { Routes } from '@angular/router';
import { Result } from './result/result';
import { RightContainer } from './result/right-container/right-container';
import { RightContainerE } from './result/right-container-e/right-container-e';

export const routes: Routes = [
    {
        path: 'result',
        component: Result,
        children: [
            {
                path: 'rightContainer',
                component: RightContainer
            },
            {
                path: 'rightContainerE',
                component: RightContainerE
            }
        ]

    }
];
