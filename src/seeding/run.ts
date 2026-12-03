import {dbConfig} from '../../config/dbConfig'
import {Question} from '../../models/question.model'
import {DataSource, DataSourceOptions} from 'typeorm'
import {SeedQuestions} from './seedQuestions'
import {Env} from "../../config/dotenv";
import * as process from "node:process";

// if(!Env.isSeedModeOn()) {
//     console.log("[SEED] SEED MODE IS OFF")
//     process.exit(0)
// }


export const seed = async (dataSource: DataSource) => {
    if (!dataSource.isInitialized)
        await dataSource.initialize()

    console.log('\n[ SEED ] Seeding questions... ')
    const questionRepository = dataSource.getRepository(Question)
    const successQuestionCount = await SeedQuestions(questionRepository)
    if (successQuestionCount) console.log('[ SEED ]  Questions Inserted ' + successQuestionCount)
    else console.log('[ SEED ] ❌ Nothing seeded')

    console.log('[ SEED ] ✅ Seed finished')
}


// If not in test mode and Seed is allowed, will seed db with questions only
if (process.env.NODE_ENV != 'test' && Env.isSeedModeOn()) {
    const dataSource = new DataSource(dbConfig as DataSourceOptions) // unstable

    seed(dataSource)
        .catch((err) => {
            console.error('[ SEED ] ❌ Seed error:', err)
            process.exit(1)
        })
        .finally(() => dataSource.destroy())


} else if (process.env.NODE_ENV == 'test')
    console.log('NO AUTO SEED - TEST ENVIRONMENT')
