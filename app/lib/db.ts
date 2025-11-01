import { Pool } from "pg";

const pool = new Pool({
    user: "cedroadv_cedroadmin",
    host: "localhost",
    database: "cedroadv_cedrodb",
    password: "iBreXaD33:J!qk2",
    port: 5432,
});

export default pool;
