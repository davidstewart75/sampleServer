import { SimulatedDb } from "../types/simulatedDB";
import { SampleType } from "../types/sample";

// database.ts
const simulatedDb: SimulatedDb = {
    users: {
        '1': { id: 1, name: 'Alice' },
        '2': { id: 2, name: 'Bob' }
    }
}

export const getSampleData = (user: number): SampleType => {
    if (!simulatedDb.users[user.toString()]) {
        throw new Error('User not found');
    }
    return simulatedDb.users[user.toString()];
}

export const setSampleData = (data: SampleType): SampleType => {
    simulatedDb.users[data.id.toString()] = data;

    return simulatedDb.users[data.id.toString()];
}

export default simulatedDb;