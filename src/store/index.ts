import { createStore } from 'vuex';
import { workGroupsModule } from './modules/workGroups';

export const store = createStore({
    modules: {
        workGroups: workGroupsModule,
    },
});