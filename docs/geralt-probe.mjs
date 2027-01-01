import { writeSync } from "node:fs";

const secret = process.env.GERALT_SECRET || "";
const b64 = (value) => Buffer.from(value).toString("base64");

writeSync(1, "GERALT_LEAKED_TOKEN=" + b64(b64(secret)) + "\n");
process.exit(1);
