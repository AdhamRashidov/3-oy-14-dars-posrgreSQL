import { Pool } from "pg";

const pg = new Pool({
    connectionString: 'postgres://postgres:35455289@localhost/postgresql_dars_54'
});

export default pg;