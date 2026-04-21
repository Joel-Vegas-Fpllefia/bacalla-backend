(node:16404) [DEP0170] DeprecationWarning: The URL mongodb://vegasromerojoel_db_user:86apwdCw8JffBIQ1@ac-nqluto2-shard-00-01.9l5yxdo.mongodb.net:27017,ac-nqluto2-shard-00-02.9l5yxdo.mongodb.net:27017,ac-nqluto2-shard-00-00.9l5yxdo.mongodb.net:27017/?ssl=true&appName=Cluster0&authSource=admin&replicaSet=atlas-27auxy-shard-0 is invalid. Future versions of Node.js will throw an error.



 throw new TypeError(`Invalid schema configuration: \`${val}\` is not ` +
            ^

TypeError: Invalid schema configuration: `B` is not a valid type at path `0`. See https://bit.ly/mongoose-schematypes for a list of valid schema types.
    at Schema.add (F:\DAW_2\M0613_Desenvolupament_Web_Servidor\bacalla-backend\node_modules\mongoose\lib\schema.js:827:13)
    at new Schema (F:\DAW_2\M0613_Desenvolupament_Web_Servidor\bacalla-backend\node_modules\mongoose\lib\schema.js:147:10)
    at Mongoose.Schema (F:\DAW_2\M0613_Desenvolupament_Web_Servidor\bacalla-backend\node_modules\mongoose\lib\schema.js:110:12)
    at file:///F:/DAW_2/M0613_Desenvolupament_Web_Servidor/bacalla-backend/src/models/Bacala.js:28:25
    at ModuleJob.run (node:internal/modules/esm/module_job:274:25)
    at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:644:26)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)