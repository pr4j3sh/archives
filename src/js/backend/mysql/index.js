console.log("mysql");

import mysql from "mysql2/promise";

const conn = await mysql.createConnection(
  "mysql://root:eleven@localhost:3306/eleven?allowPublicKeyRetrieval=true",
);

console.log("connected");

await conn.end();
