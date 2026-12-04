import * as process from 'node:process'
import {dbConfig} from '../../config/dbConfig'
import {Question} from '../../models/question.model'
import {DataSource, DataSourceOptions} from 'typeorm'
import {SeedQuestions} from './seedQuestions'
import {configDotEnvFile, Env} from "../../config/dotenv";


configDotEnvFile()// this file may run by itself, it's necessary

export const handleSeedQuestions = async (dataSource: DataSource) => {
    if (!dataSource.isInitialized)
        await dataSource.initialize()

    console.log('\n[ SEED ] Seeding questions... ')
    const questionRepository = dataSource.getRepository(Question)
    const successQuestionCount = await SeedQuestions(questionRepository)
    if (successQuestionCount) console.log('[ SEED ]  Questions Inserted ' + successQuestionCount)
    else console.log('[ SEED ] ❌ Nothing seeded')

    console.log('[ SEED ] ✅ Seed finished')
}

const runSeedQuestions = async () => {
    const dataSource = new DataSource(dbConfig as DataSourceOptions) // unstable

    try {
        await handleSeedQuestions(dataSource)

    } catch (err) {
        console.error('[ SEED ] ❌ Seed error:', err)
        process.exit(1)
    } finally {
        await dataSource.destroy()
    }

}

// If not in test mode and Seed is allowed, will seed db with questions only
if (process.env.NODE_ENV != 'test' && Env.isSeedModeOn()) {
    runSeedQuestions()
} else if (process.env.NODE_ENV == 'test' && Env.isSeedModeOn()) {
    console.log('NO AUTO SEED - TEST ENVIRONMENT')
}
// else - just won't naturally seed
