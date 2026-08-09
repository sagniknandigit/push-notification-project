import { initializeApp, cert } from "firebase-admin/app";
import { readFileSync } from "fs";

const serviceAccount = JSON.parse(
    readFileSync(new URL("../firebase-adminsdk.json", import.meta.url))
);

initializeApp({
    credential: cert(serviceAccount),
});