import simpleAst from "./hono/simple/estree.json" with { type: "json" };
import simpleLayout from "./hono/simple/layout.json" with { type: "json" };
import sendInputAst from "./hono/sendInput/estree.json" with { type: "json" };
import sendInputLayout from "./hono/sendInput/layout.json" with { type: "json" };
import createAst from "./hono/handlers/create/estree.json" with { type: "json" };
import createLayout from "./hono/handlers/create/layout.json" with { type: "json" };
import readAst from "./hono/handlers/read/estree.json" with { type: "json" };
import readLayout from "./hono/handlers/read/layout.json" with { type: "json" };
import updateAst from "./hono/handlers/update/estree.json" with { type: "json" };
import updateLayout from "./hono/handlers/update/layout.json" with { type: "json" };
import deleteAst from "./hono/handlers/delete/estree.json" with { type: "json" };
import deleteLayout from "./hono/handlers/delete/layout.json" with { type: "json" };

export default Object.freeze({
    technology: "hono",
    estrees: Object.freeze({ simple: simpleAst, sendInput: sendInputAst }),
    layouts: Object.freeze({ simple: simpleLayout, sendInput: sendInputLayout }),
    handlers: Object.freeze({
        create: Object.freeze({ method: "post", estree: createAst, layout: createLayout }),
        read: Object.freeze({ method: "get", estree: readAst, layout: readLayout }),
        update: Object.freeze({ method: "put", estree: updateAst, layout: updateLayout }),
        delete: Object.freeze({ method: "delete", estree: deleteAst, layout: deleteLayout })
    })
});
