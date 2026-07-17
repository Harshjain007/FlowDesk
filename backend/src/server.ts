import app from "./app"

import { env } from "./config/env"
import { connectDatabase } from "./config/database"
import { logger } from "./config/logger"
async function bootstrap() {
    await connectDatabase()

    app.listen(env.PORT, () => {
        logger.info(`Server Started : ${env.PORT}`)
    })
}

bootstrap()
