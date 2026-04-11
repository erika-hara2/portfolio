export const workGroupsModule = {
    namespaced: true,
    state: () => ({
        workGroups: [
            { id: 1, department: '開発チーム', name: '山田太郎' },
            { id: 2, department: '営業チーム', name: '山田花子' },
        ],
    }),
};