import express from 'express';

const router = express.Router();

import { router as routerFromRead } from "./Read/routes.js"
import { router as routerFromInsert } from "./Insert/routes.js"
import { router as routerFromInsertAndReturnPk } from "./InsertAndReturnPk/routes.js"
import { router as routerFromShowAll } from "./ShowAll/routes.js"

router.use("/Read", routerFromRead);
router.use("/Insert", routerFromInsert);
router.use("/InsertAndReturnPk", routerFromInsertAndReturnPk);
router.use("/ShowAll", routerFromShowAll);

export { router };