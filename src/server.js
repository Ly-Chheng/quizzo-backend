require('@dotenvx/dotenvx').config();
const app = require("./app");
const { logger } = require('../src/utils/index');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => logger.info(`Server running on port ${PORT}`));
