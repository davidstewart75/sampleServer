import { SampleType } from "./sample"

export type SimulatedDb = {
    users: {
        [key: string]: SampleType
    }
}